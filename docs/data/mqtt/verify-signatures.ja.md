# 署名を検証する { #verify-record-signatures }

!!! warning "ベータ"
    v26.1.3 ベータビルドで利用できます。詳細は一般提供までに変更される可能性があります。

レコードが、そこに記載されたエージェントによって署名され、その後変更されていないことを確認します。検証は、Scurid のライブラリを使わずに、任意の言語で実行できます。

## 署名の対象 { #what-is-signed }

署名を検証できた場合、レコードに記載されたエージェントが次の内容を生成したことになります。

- ペイロード (SHA-256 ダイジェストを通じて)
- このデータ構造 (スキーマエイリアスとバージョン) と構成バージョンのもとで
- ストリームのレコード番号 `seq` として
- `capture_time_unix_nano` の時刻に取得

これらのいずれかを変更したり、別のシーケンス番号でレコードをリプレイしたりすると、検証は失敗します。

署名は、レコードの Protobuf または JSON エンコーディングを対象としていません。対象となるのは、レコードのフィールドから組み立てるバイト列、すなわち**署名入力**です。

### 署名入力 { #signing-input }

署名入力は、12 個の項目を並べたものです。各項目は、バイト単位の長さを 4 バイトの符号なしビッグエンディアン整数で表し、その後にそのバイト列を続けたものです。テキストは UTF-8 です。数値は、先頭にゼロを付けない 10 進数の ASCII で記述します。

| # | 項目 | 例 |
|---|---|---|
| 1 | テキスト `scurid.data.record.v1` | `scurid.data.record.v1` |
| 2 | `envelope_version` | `1` |
| 3 | DID テキストとしての `agent`: `did:<method>:<identifier>[/<path>][#<fragment>]` | `did:scurid:0x2c75…5c23` |
| 4 | `stream.schema_alias` | `ur_demo_jan_2025` |
| 5 | `stream.schema_version` | `1` |
| 6 | `seq` | `42` |
| 7 | `capture_time_unix_nano` | `1795348800123456789` |
| 8 | `config_version` | `3` |
| 9 | `content_type` | `application/json` |
| 10 | `payload_sha256`: 16 進数や Base64 ではなく、32 バイトの生データ | |
| 11 | enum 名としての `signature_algorithm` | `SIGNATURE_ALGORITHM_SECP256K1_ETH_PERSONAL` |
| 12 | DID URL テキストとしての `key_id`。設定されていない場合は空の項目 (長さ 0) | `did:scurid:0x2c75…5c23#key-1` |

ペイロードは項目 10 のダイジェストを通じて署名の対象になるため、`payload` の SHA-256 が `payload_sha256` と等しいこともチェックする必要があります。

## 署名アルゴリズム { #signature-algorithm }

`SIGNATURE_ALGORITHM_SECP256K1_ETH_PERSONAL` は、エージェントのアイデンティティキーで作成された secp256k1 ECDSA 署名で、Ethereum の署名付きメッセージ (`personal_sign`、EIP-191 バージョン `0x45`) の形式です。

1. `hash = keccak256("\x19Ethereum Signed Message:\n" + decimal length of the signing input + signing input)`。keccak256 はオリジナルの Keccak であり、NIST SHA3-256 ではありません。
2. 署名は 65 バイトです: `r` (32)、`s` (32)、`v` (1)。`v` は 27 または 28 です。
3. `hash` と署名から復元したアドレスが `agent` の `identifier` と等しい場合、レコードは検証されます。identifier は `0x` アドレスです。大文字と小文字を区別せずに比較してください。

`key_id` は省略可能です。設定されている場合は、エージェント自身の DID の DID URL です。その場合も、復元したアドレスはエージェントの identifier と等しくなければなりません。

## レコードを検証する { #verify-a-record }

1. `envelope_version` が 1 であることをチェックします。
2. `payload` の SHA-256 が `payload_sha256` と等しいことをチェックします。
3. `signature_algorithm` が `SIGNATURE_ALGORITHM_NONE` の場合、レコードは署名なしです。自社のポリシーに従って受け入れるか拒否しますが、検証済みとして扱わないでください。
4. それ以外の場合は、署名入力を組み立て、署名からアドレスを復元して、エージェントの identifier と比較します。

以下の例は、JSON 形式の MQTT メッセージを 1 つ受け取ります。Protobuf 形式の場合は、先にメッセージをデコードし、同じフィールドを使用してください。

=== "Python"

    [eth-account](https://pypi.org/project/eth-account/) を使用します (`pip install eth-account`)。

    ```python
    import base64
    import hashlib
    import json
    import struct

    from eth_account import Account
    from eth_account.messages import encode_defunct


    def item(b: bytes) -> bytes:
        return struct.pack(">I", len(b)) + b


    def text(x) -> bytes:
        return item(str(x).encode())


    def did_text(d) -> str:
        if not d:
            return ""
        s = f"did:{d['method']}:{d['identifier']}"
        if d.get("path"):
            s += "/" + d["path"]
        if d.get("fragment"):
            s += "#" + d["fragment"]
        return s


    def verify(message: bytes) -> bool:
        """Returns True for a verified record and False for an unsigned one."""
        r = json.loads(message)
        if r.get("envelopeVersion") != 1:
            raise ValueError("unknown envelope version")
        digest = base64.b64decode(r["payloadSha256"]["value"])
        if hashlib.sha256(base64.b64decode(r.get("payload", ""))).digest() != digest:
            raise ValueError("payload does not match its digest")
        algorithm = r["signatureAlgorithm"]
        if algorithm == "SIGNATURE_ALGORITHM_NONE":
            return False
        if algorithm != "SIGNATURE_ALGORITHM_SECP256K1_ETH_PERSONAL":
            raise ValueError("unknown signature algorithm")
        signing_input = b"".join([
            text("scurid.data.record.v1"),
            text(r["envelopeVersion"]),
            text(did_text(r["agent"])),
            text(r["stream"]["schemaAlias"]),
            text(r["stream"]["schemaVersion"]),
            text(r["seq"]),
            text(r["captureTimeUnixNano"]),
            text(r.get("configVersion", 0)),
            text(r.get("contentType", "")),
            item(digest),
            text(algorithm),
            text(did_text(r.get("keyId"))),
        ])
        signer = Account.recover_message(
            encode_defunct(primitive=signing_input),
            signature=base64.b64decode(r["signature"]),
        )
        if signer.lower() != r["agent"]["identifier"].lower():
            raise ValueError("signature does not verify")
        return True
    ```

=== "JavaScript"

    [ethers](https://www.npmjs.com/package/ethers) v6 を使用します (`npm install ethers`)。

    ```js
    import { createHash } from "node:crypto";
    import { verifyMessage } from "ethers";

    const item = (bytes) => {
      const len = Buffer.alloc(4);
      len.writeUInt32BE(bytes.length);
      return Buffer.concat([len, Buffer.from(bytes)]);
    };
    const text = (x) => item(Buffer.from(String(x), "utf8"));
    const didText = (d) =>
      !d ? "" : `did:${d.method}:${d.identifier}` + (d.path ? `/${d.path}` : "") + (d.fragment ? `#${d.fragment}` : "");

    // message: the MQTT payload of a JSON-format subscriber.
    // Returns true for a verified record and false for an unsigned one.
    export function verify(message) {
      const r = JSON.parse(message.toString());
      if (r.envelopeVersion !== 1) throw new Error("unknown envelope version");
      const digest = Buffer.from(r.payloadSha256.value, "base64");
      const payload = Buffer.from(r.payload ?? "", "base64");
      if (!createHash("sha256").update(payload).digest().equals(digest)) {
        throw new Error("payload does not match its digest");
      }
      if (r.signatureAlgorithm === "SIGNATURE_ALGORITHM_NONE") return false;
      if (r.signatureAlgorithm !== "SIGNATURE_ALGORITHM_SECP256K1_ETH_PERSONAL") {
        throw new Error("unknown signature algorithm");
      }
      const input = Buffer.concat([
        text("scurid.data.record.v1"), text(r.envelopeVersion), text(didText(r.agent)),
        text(r.stream.schemaAlias), text(r.stream.schemaVersion), text(r.seq),
        text(r.captureTimeUnixNano), text(r.configVersion ?? 0), text(r.contentType ?? ""),
        item(digest), text(r.signatureAlgorithm), text(didText(r.keyId)),
      ]);
      const signer = verifyMessage(input, "0x" + Buffer.from(r.signature, "base64").toString("hex"));
      if (signer.toLowerCase() !== r.agent.identifier.toLowerCase()) {
        throw new Error("signature does not verify");
      }
      return true;
    }
    ```

JSON 形式では、`seq` や `captureTimeUnixNano` などの 64 ビット数値は文字列です。そのまま使用してください。JavaScript で Protobuf をデコードする場合は、桁が失われないように、64 ビットフィールドを数値ではなく `bigint` または文字列として読み取ってください。

## テストベクター { #test-vectors }

実装のテストには、次のレコードを使用してください。このレコードは、公開されているテストキーで署名されています。[メッセージ形式ページの例](message-format.md#example)は、同じレコードを JSON 形式で示したものです。

| フィールド | 値 |
|---|---|
| `agent` | `did:scurid:0x2c7536E3605D9C16a7a3D7b1898e529396a65c23` |
| `stream.schema_alias` | `ur_demo_jan_2025` |
| `stream.schema_version` | `1` |
| `seq` | `42` |
| `capture_time_unix_nano` | `1795348800123456789` |
| `config_version` | `3` |
| `content_type` | `application/json` |
| `payload` | `{"robot_mode":7,"safety_mode":1,"timestamp":1731234567.123}` |
| `key_id` | 未設定 |

コードは、次の値を生成する必要があります。

ペイロードの SHA-256 (16 進数):

```
d79f9e3f7e9b47968163836480c5034512b7c737bfe14deeef13ffe097802309
```

署名入力 (16 進数、252 バイト):

```
000000157363757269642e646174612e7265636f72642e76310000000131000000356469643a7363757269643a3078326337353336453336303544394331366137613344376231383938653532393339366136356332330000001075725f64656d6f5f6a616e5f32303235000000013100000002343200000013313739353334383830303132333435363738390000000133000000106170706c69636174696f6e2f6a736f6e00000020d79f9e3f7e9b47968163836480c5034512b7c737bfe14deeef13ffe0978023090000002a5349474e41545552455f414c474f524954484d5f534543503235364b315f4554485f504552534f4e414c00000000
```

署名 (16 進数)。この署名から復元されるアドレスは `0x2c7536E3605D9C16a7a3D7b1898e529396a65c23` です。

```
5ea691dfadc52cdafe5e0efe93890d6e70e3154d7f30208c8073e9310da5a3205403fe603c878d4bbdd197e8daf4ab32f272080ceaf6f0b99b17b48eb9841b751b
```

## 署名なしレコード { #unsigned-records }

管理者は、エージェントの署名をオフにできます。その場合、そのエージェントのレコードは、`signature_algorithm` が `SIGNATURE_ALGORITHM_NONE` に設定され、`signature` がなく、MQTT 5 のユーザープロパティ `signed` が `false` に設定されます。

署名なしレコードにも、ペイロードのダイジェスト、シーケンス番号、取得時刻は含まれますが、どのデバイスが生成したかについては何も証明されません。署名なしレコードを受け入れるかどうかは自社のシステムで判断し、決して検証済みとして報告しないでください。

Scurid App では、**Data > Device Data > MQTT delivery** の **Recent data** リストで、各レコードに **Verified**、**Unsigned**、**Signature invalid** のいずれかが表示されます。
