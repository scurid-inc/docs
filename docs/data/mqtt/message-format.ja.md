# メッセージ形式 { #message-format }

!!! warning "ベータ"
    v26.1.3 ベータビルドで利用できます。詳細は一般提供までに変更される可能性があります。

各 MQTT メッセージには、データレコードが 1 つ含まれます。サブスクライバーは、レコードをバイナリの Protobuf または JSON として受信します。形式は、サブスクライバーの作成時に管理者が選択します。

## トピック { #topic }

```
scurid/v1/data/<organization>/<agent DID>/<schema alias>/<schema version>
```

セグメントと使用できるワイルドカードについては、[MQTT トピック](../../reference/mqtt-topics.md)を参照してください。

## フィールド { #fields }

レコードは `scurid.common.v1.DataRecord` メッセージです。同じレコードが、変更されることなくエージェントからクライアントまで届きます。

| # | Protobuf フィールド | JSON 名 | 型 | 説明 |
|---|---|---|---|---|
| 1 | `envelope_version` | `envelopeVersion` | `uint32` | レコード形式のバージョン。現在は `1` です。 |
| 2 | `agent` | `agent` | `Did` | レコードを生成したエージェントの DID。 |
| 3 | `stream` | `stream` | `DataStreamRef` | ペイロードが従うデータ構造: `schema_alias` と `schema_version`。 |
| 4 | `seq` | `seq` | `uint64` | ストリーム内でのレコードの位置。1 から始まり、1 ずつ増加します。エージェントが再起動しても最初には戻りません。 |
| 5 | `capture_time_unix_nano` | `captureTimeUnixNano` | `int64` | エージェントがデータを受け付けた時刻。Unix エポック (UTC) からのナノ秒で表します。 |
| 6 | `config_version` | `configVersion` | `uint64` | レコードが生成されたときの、エージェントのデータ構成のバージョン。1 から始まります。 |
| 7 | `content_type` | `contentType` | `string` | `payload` のメディアタイプ。例: `application/json`。 |
| 8 | `payload` | `payload` | `bytes` | デバイスが送信したままのデータ。 |
| 9 | `payload_sha256` | `payloadSha256` | `Sha256Digest` | `payload` の SHA-256: `value` に格納された 32 バイトの生データ。 |
| 10 | `signature_algorithm` | `signatureAlgorithm` | enum | 署名付きレコードの場合は `SIGNATURE_ALGORITHM_SECP256K1_ETH_PERSONAL` (2)、署名なしレコードの場合は `SIGNATURE_ALGORITHM_NONE` (1)。 |
| 11 | `key_id` | `keyId` | `Did` | 省略可能。レコードに署名したキー。エージェントの DID の DID URL として表します。エージェント自身のキーで署名した場合は設定されません。 |
| 12 | `signature` | `signature` | `bytes` | 署名 (65 バイト)。署名なしの場合は空です。 |

ストリームとは、1 つのエージェントが、データ構造の 1 つのバージョンについて送信するレコードのことです。エージェント、ストリーム、`seq` の組み合わせで、レコードが一意に識別されます。

### ネストされた型 { #nested-types }

| 型 | フィールド |
|---|---|
| `Did` | `method` (1, string)、`identifier` (2, string)、`fragment` (3, string)、`path` (4, string)。テキスト形式は `did:<method>:<identifier>` で、設定されている場合は `/<path>` と `#<fragment>` が続きます。 |
| `DataStreamRef` | `schema_alias` (1, string)、`schema_version` (2, uint64)。 |
| `Sha256Digest` | `value` (1, bytes)。 |

## JSON 形式 { #json-format }

**JSON** 形式のサブスクライバーは、Protobuf の JSON マッピングでレコードを受信します。

- フィールド名は lowerCamelCase です。
- 64 ビット整数 (`seq`、`captureTimeUnixNano`、`configVersion`、`schemaVersion`) は文字列です。
- `payload`、`payloadSha256.value`、`signature` は Base64 です。
- enum は名前で表されます。
- `keyId` など、設定されていないフィールドは省略されます。

MQTT 5 では、メッセージのコンテンツタイプは `application/json` です。

## Protobuf 形式 { #protobuf-format }

**Protobuf** 形式のサブスクライバーは、バイナリの Protobuf エンコーディングでレコードを受信します。MQTT 5 では、メッセージのコンテンツタイプは `application/x-protobuf` です。

デコードするには、次の定義からコードを生成します。

```protobuf
syntax = "proto3";

package scurid.common.v1;

message Did {
  string method = 1;
  string identifier = 2;
  string fragment = 3;
  string path = 4;
}

message DataStreamRef {
  string schema_alias = 1;
  uint64 schema_version = 2;
}

message Sha256Digest {
  bytes value = 1;
}

message DataRecord {
  uint32 envelope_version = 1;
  Did agent = 2;
  DataStreamRef stream = 3;
  uint64 seq = 4;
  int64 capture_time_unix_nano = 5;
  uint64 config_version = 6;
  string content_type = 7;
  bytes payload = 8;
  Sha256Digest payload_sha256 = 9;
  SignatureAlgorithm signature_algorithm = 10;
  Did key_id = 11;
  bytes signature = 12;

  enum SignatureAlgorithm {
    SIGNATURE_ALGORITHM_UNSPECIFIED = 0;
    SIGNATURE_ALGORITHM_NONE = 1;
    SIGNATURE_ALGORITHM_SECP256K1_ETH_PERSONAL = 2;
  }
}
```

## 例 { #example }

次は、JSON 形式の署名付きレコードです。値はテストデータです。エージェントの DID は公開されているテストキーのもので、署名はそのキーで検証できます。

トピック:

```
scurid/v1/data/acme/did:scurid:0x2c7536E3605D9C16a7a3D7b1898e529396a65c23/ur_demo_jan_2025/1
```

ペイロード:

```json
{
  "envelopeVersion": 1,
  "agent": {
    "method": "scurid",
    "identifier": "0x2c7536E3605D9C16a7a3D7b1898e529396a65c23"
  },
  "stream": {
    "schemaAlias": "ur_demo_jan_2025",
    "schemaVersion": "1"
  },
  "seq": "42",
  "captureTimeUnixNano": "1795348800123456789",
  "configVersion": "3",
  "contentType": "application/json",
  "payload": "eyJyb2JvdF9tb2RlIjo3LCJzYWZldHlfbW9kZSI6MSwidGltZXN0YW1wIjoxNzMxMjM0NTY3LjEyM30=",
  "payloadSha256": {
    "value": "15+eP36bR5aBY4NkgMUDRRK3xze/4U3u7xP/4JeAIwk="
  },
  "signatureAlgorithm": "SIGNATURE_ALGORITHM_SECP256K1_ETH_PERSONAL",
  "signature": "XqaR363FLNr+Xg7+k4kNbnDjFU1/MCCMgHPpMQ2loyBUA/5gPIeNS73Rl+ja9Ksy8nIIDOr28LmbF7SOuYQbdRs="
}
```

サーバーは JSON を 1 行で送信します。ここでは読みやすいように整形しています。

`payload` を Base64 からデコードすると、デバイスが送信した行が得られます。

```json
{"robot_mode":7,"safety_mode":1,"timestamp":1731234567.123}
```

## MQTT 5 のユーザープロパティ { #mqtt-5-user-properties }

MQTT 5 クライアントは、すべてのメッセージで次のユーザープロパティも受信します。これにより、ペイロードをデコードせずにメッセージをルーティングまたはフィルタリングできます。MQTT 3.1.1 にはプロパティがないため、代わりにトピックとレコードを使用してください。

| プロパティ | 値 |
|---|---|
| `agent` | エージェントの DID (テキスト形式)。 |
| `schema` | スキーマエイリアス。 |
| `schemaVersion` | スキーマバージョン。 |
| `seq` | レコードのシーケンス番号。 |
| `signed` | レコードに署名がある場合は `true`、それ以外の場合は `false`。 |

## 関連項目 { #see-also }

- [署名を検証する](verify-signatures.md)
- [配信と保持期間](delivery-and-retention.md)
