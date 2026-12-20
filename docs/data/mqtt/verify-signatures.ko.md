# 레코드 서명 검증 { #verify-record-signatures }

!!! warning "베타"
    v26.1.3 베타 빌드에서 사용할 수 있습니다. 정식 출시 전에 세부 사항이 변경될 수 있습니다.

레코드가 그 안에 명시된 에이전트에 의해 서명되었고 이후 변경되지 않았는지 확인합니다. Scurid 라이브러리 없이 어떤 언어로든 수행할 수 있습니다.

## 서명 대상 { #what-is-signed }

서명이 검증되면 레코드에 명시된 에이전트가 다음을 생성했다는 의미입니다.

- 페이로드(SHA-256 다이제스트를 통해),
- 이 데이터 구조(스키마 별칭 및 버전)와 구성 버전에 따라,
- 해당 스트림의 레코드 번호 `seq`로,
- `capture_time_unix_nano`에 캡처됨.

이 중 어느 하나를 변경하거나 레코드를 다른 시퀀스 번호로 재전송하면 검증에 실패합니다.

서명은 레코드의 Protobuf 또는 JSON 인코딩을 대상으로 하지 않습니다. 레코드의 필드로 직접 구성하는 바이트 문자열인 **서명 입력**을 대상으로 합니다.

### 서명 입력 { #signing-input }

서명 입력은 12개 항목의 시퀀스입니다. 각 항목은 4바이트 부호 없는 빅 엔디언 정수로 나타낸 바이트 단위 길이와 그 뒤에 오는 해당 바이트로 구성됩니다. 텍스트는 UTF-8입니다. 숫자는 앞에 0을 붙이지 않은 십진 ASCII로 기록합니다.

| # | 항목 | 예 |
|---|---|---|
| 1 | 텍스트 `scurid.data.record.v1` | `scurid.data.record.v1` |
| 2 | `envelope_version` | `1` |
| 3 | DID 텍스트 형식의 `agent`: `did:<method>:<identifier>[/<path>][#<fragment>]` | `did:scurid:0x2c75…5c23` |
| 4 | `stream.schema_alias` | `ur_demo_jan_2025` |
| 5 | `stream.schema_version` | `1` |
| 6 | `seq` | `42` |
| 7 | `capture_time_unix_nano` | `1795348800123456789` |
| 8 | `config_version` | `3` |
| 9 | `content_type` | `application/json` |
| 10 | `payload_sha256`: 16진수나 Base64가 아닌 32개의 원시 바이트 | |
| 11 | enum 이름 형식의 `signature_algorithm` | `SIGNATURE_ALGORITHM_SECP256K1_ETH_PERSONAL` |
| 12 | DID URL 텍스트 형식의 `key_id`. 설정되지 않은 경우 빈 항목(길이 0) | `did:scurid:0x2c75…5c23#key-1` |

페이로드는 항목 10의 다이제스트를 통해 서명 대상에 포함되므로, `payload`의 SHA-256이 `payload_sha256`과 같은지도 확인해야 합니다.

## 서명 알고리즘 { #signature-algorithm }

`SIGNATURE_ALGORITHM_SECP256K1_ETH_PERSONAL`은 에이전트의 ID 키로 만든 secp256k1 ECDSA 서명이며, Ethereum 서명 메시지 형식(`personal_sign`, EIP-191 버전 `0x45`)을 따릅니다.

1. `hash = keccak256("\x19Ethereum Signed Message:\n" + decimal length of the signing input + signing input)`. keccak256은 NIST SHA3-256이 아닌 원래의 Keccak입니다.
2. 서명은 65바이트입니다: `r` (32), `s` (32), `v` (1). `v`는 27 또는 28입니다.
3. `hash`와 서명에서 복구한 주소가 `agent`의 `identifier`와 같으면 레코드가 검증됩니다. identifier는 `0x` 주소입니다. 대소문자를 구분하지 않고 비교하세요.

`key_id`는 선택 사항입니다. 설정된 경우 에이전트 자체 DID의 DID URL입니다. 이 경우에도 복구한 주소는 에이전트의 identifier와 같아야 합니다.

## 레코드 검증 { #verify-a-record }

1. `envelope_version`이 1인지 확인합니다.
2. `payload`의 SHA-256이 `payload_sha256`과 같은지 확인합니다.
3. `signature_algorithm`이 `SIGNATURE_ALGORITHM_NONE`이면 서명되지 않은 레코드입니다. 자체 정책에 따라 수락하거나 거부하되, 검증된 것으로 취급하지 마세요.
4. 그렇지 않으면 서명 입력을 구성하고, 서명에서 주소를 복구하여 에이전트의 identifier와 비교합니다.

예제는 JSON 형식의 MQTT 메시지 하나를 입력으로 받습니다. Protobuf 형식의 경우 먼저 메시지를 디코딩한 다음 같은 필드를 사용하세요.

=== "Python"

    [eth-account](https://pypi.org/project/eth-account/) 사용(`pip install eth-account`):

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

    [ethers](https://www.npmjs.com/package/ethers) v6 사용(`npm install ethers`):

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

JSON 형식에서 `seq`, `captureTimeUnixNano`와 같은 64비트 숫자는 문자열입니다. 그대로 사용하세요. JavaScript에서 Protobuf를 디코딩하는 경우, 자릿수가 손실되지 않도록 64비트 필드를 숫자가 아닌 `bigint` 또는 문자열로 읽으세요.

## 테스트 벡터 { #test-vectors }

이 레코드를 사용하여 구현을 테스트하세요. 공개된 테스트 키로 서명되었습니다. [메시지 형식 페이지의 예제](message-format.md#example)는 같은 레코드를 JSON 형식으로 나타낸 것입니다.

| 필드 | 값 |
|---|---|
| `agent` | `did:scurid:0x2c7536E3605D9C16a7a3D7b1898e529396a65c23` |
| `stream.schema_alias` | `ur_demo_jan_2025` |
| `stream.schema_version` | `1` |
| `seq` | `42` |
| `capture_time_unix_nano` | `1795348800123456789` |
| `config_version` | `3` |
| `content_type` | `application/json` |
| `payload` | `{"robot_mode":7,"safety_mode":1,"timestamp":1731234567.123}` |
| `key_id` | 설정되지 않음 |

코드는 다음 값을 생성해야 합니다.

페이로드의 SHA-256(16진수):

```
d79f9e3f7e9b47968163836480c5034512b7c737bfe14deeef13ffe097802309
```

서명 입력(16진수, 252바이트):

```
000000157363757269642e646174612e7265636f72642e76310000000131000000356469643a7363757269643a3078326337353336453336303544394331366137613344376231383938653532393339366136356332330000001075725f64656d6f5f6a616e5f32303235000000013100000002343200000013313739353334383830303132333435363738390000000133000000106170706c69636174696f6e2f6a736f6e00000020d79f9e3f7e9b47968163836480c5034512b7c737bfe14deeef13ffe0978023090000002a5349474e41545552455f414c474f524954484d5f534543503235364b315f4554485f504552534f4e414c00000000
```

서명(16진수). 서명에서 복구되는 주소는 `0x2c7536E3605D9C16a7a3D7b1898e529396a65c23`입니다.

```
5ea691dfadc52cdafe5e0efe93890d6e70e3154d7f30208c8073e9310da5a3205403fe603c878d4bbdd197e8daf4ab32f272080ceaf6f0b99b17b48eb9841b751b
```

## 서명되지 않은 레코드 { #unsigned-records }

관리자는 에이전트의 서명을 끌 수 있습니다. 이 경우 해당 에이전트의 레코드는 `signature_algorithm`이 `SIGNATURE_ALGORITHM_NONE`으로 설정되고, `signature`가 없으며, MQTT 5 사용자 속성 `signed`가 `false`로 설정됩니다.

서명되지 않은 레코드에도 페이로드의 다이제스트, 시퀀스 번호, 캡처 시간이 담겨 있지만, 어느 디바이스가 생성했는지에 대해서는 아무것도 증명하지 못합니다. 서명되지 않은 레코드를 수락할지 여부를 시스템에서 결정하고, 절대로 검증된 것으로 보고하지 마세요.

Scurid App에서는 **Data > Device Data > MQTT delivery** 아래의 **Recent data** 목록이 각 레코드를 **Verified**, **Unsigned** 또는 **Signature invalid**로 표시합니다.
