# 메시지 형식 { #message-format }

!!! warning "베타"
    v26.1.3 베타 빌드에서 사용할 수 있습니다. 정식 출시 전에 세부 사항이 변경될 수 있습니다.

각 MQTT 메시지는 하나의 데이터 레코드를 담고 있습니다. 구독자는 레코드를 바이너리 Protobuf 또는 JSON으로 수신합니다. 형식은 관리자가 구독자를 생성할 때 선택합니다.

## 토픽 { #topic }

```
scurid/v1/data/<organization>/<agent DID>/<schema alias>/<schema version>
```

세그먼트와 사용할 수 있는 와일드카드는 [MQTT 토픽](../../reference/mqtt-topics.md)을 참조하세요.

## 필드 { #fields }

레코드는 `scurid.common.v1.DataRecord` 메시지입니다. 동일한 레코드가 에이전트에서 클라이언트까지 변경 없이 전달됩니다.

| # | Protobuf 필드 | JSON 이름 | 타입 | 설명 |
|---|---|---|---|---|
| 1 | `envelope_version` | `envelopeVersion` | `uint32` | 레코드 형식의 버전. 현재 `1`입니다. |
| 2 | `agent` | `agent` | `Did` | 레코드를 생성한 에이전트의 DID. |
| 3 | `stream` | `stream` | `DataStreamRef` | 페이로드가 따르는 데이터 구조: `schema_alias`와 `schema_version`. |
| 4 | `seq` | `seq` | `uint64` | 스트림 내 레코드의 위치. 1부터 시작하여 1씩 증가하며, 에이전트가 재시작되어도 다시 시작되지 않습니다. |
| 5 | `capture_time_unix_nano` | `captureTimeUnixNano` | `int64` | 에이전트가 데이터를 받은 시점. Unix epoch(UTC) 이후의 나노초 단위입니다. |
| 6 | `config_version` | `configVersion` | `uint64` | 레코드가 생성될 때 적용된 에이전트 데이터 구성의 버전. 1부터 시작합니다. |
| 7 | `content_type` | `contentType` | `string` | `payload`의 미디어 타입. 예: `application/json`. |
| 8 | `payload` | `payload` | `bytes` | 디바이스가 전송한 그대로의 데이터. |
| 9 | `payload_sha256` | `payloadSha256` | `Sha256Digest` | `payload`의 SHA-256: `value`에 담긴 32개의 원시 바이트. |
| 10 | `signature_algorithm` | `signatureAlgorithm` | enum | 서명된 레코드는 `SIGNATURE_ALGORITHM_SECP256K1_ETH_PERSONAL` (2), 서명되지 않은 레코드는 `SIGNATURE_ALGORITHM_NONE` (1). |
| 11 | `key_id` | `keyId` | `Did` | 선택 사항. 레코드에 서명한 키로, 에이전트 DID의 DID URL입니다. 에이전트 자체의 키로 서명한 경우에는 설정되지 않습니다. |
| 12 | `signature` | `signature` | `bytes` | 서명. 65바이트입니다. 서명되지 않은 경우 비어 있습니다. |

스트림은 한 에이전트가 데이터 구조의 한 버전으로 보내는 레코드의 모음입니다. 에이전트, 스트림, `seq`가 함께 하나의 레코드를 식별합니다.

### 중첩 타입 { #nested-types }

| 타입 | 필드 |
|---|---|
| `Did` | `method` (1, string), `identifier` (2, string), `fragment` (3, string), `path` (4, string). 텍스트 형식은 `did:<method>:<identifier>`이며, 설정된 경우 그 뒤에 `/<path>`와 `#<fragment>`가 붙습니다. |
| `DataStreamRef` | `schema_alias` (1, string), `schema_version` (2, uint64). |
| `Sha256Digest` | `value` (1, bytes). |

## JSON 형식 { #json-format }

**JSON** 형식의 구독자는 Protobuf JSON 매핑으로 레코드를 수신합니다.

- 필드 이름은 lowerCamelCase입니다.
- 64비트 정수(`seq`, `captureTimeUnixNano`, `configVersion`, `schemaVersion`)는 문자열입니다.
- `payload`, `payloadSha256.value`, `signature`는 Base64입니다.
- enum은 이름으로 표시됩니다.
- `keyId`처럼 설정되지 않은 필드는 생략됩니다.

MQTT 5에서는 메시지의 콘텐츠 타입이 `application/json`입니다.

## Protobuf 형식 { #protobuf-format }

**Protobuf** 형식의 구독자는 바이너리 Protobuf 인코딩으로 레코드를 수신합니다. MQTT 5에서는 메시지의 콘텐츠 타입이 `application/x-protobuf`입니다.

디코딩하려면 다음 정의에서 코드를 생성하세요.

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

## 예제 { #example }

다음은 JSON 형식의 서명된 레코드입니다. 값은 테스트 데이터입니다. 에이전트 DID는 공개된 테스트 키에 속하며, 서명은 이 키로 검증됩니다.

토픽:

```
scurid/v1/data/acme/did:scurid:0x2c7536E3605D9C16a7a3D7b1898e529396a65c23/ur_demo_jan_2025/1
```

페이로드:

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

서버는 JSON을 한 줄로 전송합니다. 여기서는 읽기 쉽도록 서식을 지정했습니다.

`payload`를 Base64에서 디코딩하면 디바이스가 전송한 행이 나옵니다.

```json
{"robot_mode":7,"safety_mode":1,"timestamp":1731234567.123}
```

## MQTT 5 사용자 속성 { #mqtt-5-user-properties }

MQTT 5 클라이언트는 모든 메시지와 함께 다음 사용자 속성도 수신하므로, 페이로드를 디코딩하지 않고도 메시지를 라우팅하거나 필터링할 수 있습니다. MQTT 3.1.1에는 속성이 없으므로 토픽과 레코드를 대신 사용하세요.

| 속성 | 값 |
|---|---|
| `agent` | 텍스트 형식의 에이전트 DID. |
| `schema` | 스키마 별칭. |
| `schemaVersion` | 스키마 버전. |
| `seq` | 레코드의 시퀀스 번호. |
| `signed` | 레코드에 서명이 있으면 `true`, 그렇지 않으면 `false`. |

## 참고 항목 { #see-also }

- [레코드 서명 검증](verify-signatures.md)
- [전달 및 보존](delivery-and-retention.md)
