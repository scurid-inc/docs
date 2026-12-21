# Message format

!!! warning "Beta"
    Available in v26.1.3 beta builds. Details can change before general availability.

Each MQTT message carries one data record. A subscriber receives records as binary Protobuf or as JSON. The administrator chooses the format when the subscriber is created.

## Topic

```
scurid/v1/data/<organization>/<agent DID>/<schema alias>/<schema version>
```

See [MQTT topics](../../reference/mqtt-topics.md) for the segments and the wildcards you can use.

## Fields

A record is a `scurid.common.v1.DataRecord` message. The same record travels unchanged from the agent to your client.

| # | Protobuf field | JSON name | Type | Description |
|---|---|---|---|---|
| 1 | `envelope_version` | `envelopeVersion` | `uint32` | Version of the record format. Currently `1`. |
| 2 | `agent` | `agent` | `Did` | DID of the agent that produced the record. |
| 3 | `stream` | `stream` | `DataStreamRef` | The data structure the payload follows: `schema_alias` and `schema_version`. |
| 4 | `seq` | `seq` | `uint64` | Position of the record in its stream. Starts at 1, increases by 1 and does not restart when the agent restarts. |
| 5 | `capture_time_unix_nano` | `captureTimeUnixNano` | `int64` | When the agent accepted the data, in nanoseconds since the Unix epoch (UTC). |
| 6 | `config_version` | `configVersion` | `uint64` | Version of the agent's data configuration the record was produced under. Starts at 1. |
| 7 | `content_type` | `contentType` | `string` | Media type of `payload`, for example `application/json`. |
| 8 | `payload` | `payload` | `bytes` | The data exactly as the device sent it. |
| 9 | `payload_sha256` | `payloadSha256` | `Sha256Digest` | SHA-256 of `payload`: 32 raw bytes in `value`. |
| 10 | `signature_algorithm` | `signatureAlgorithm` | enum | `SIGNATURE_ALGORITHM_SECP256K1_ETH_PERSONAL` (2) for a signed record, `SIGNATURE_ALGORITHM_NONE` (1) for an unsigned one. |
| 11 | `key_id` | `keyId` | `Did` | Optional. The key that signed the record, as a DID URL of the agent's DID. Not set when the agent's own key signed it. |
| 12 | `signature` | `signature` | `bytes` | The signature, 65 bytes. Empty when unsigned. |

A stream is one agent's records for one data structure version. The agent, the stream and `seq` together identify a record.

### Nested types

| Type | Fields |
|---|---|
| `Did` | `method` (1, string), `identifier` (2, string), `fragment` (3, string), `path` (4, string). The text form is `did:<method>:<identifier>`, followed by `/<path>` and `#<fragment>` when they are set. |
| `DataStreamRef` | `schema_alias` (1, string), `schema_version` (2, uint64). |
| `Sha256Digest` | `value` (1, bytes). |

## JSON format

A subscriber with the **JSON** format receives the record in the Protobuf JSON mapping:

- Field names are in lowerCamelCase.
- 64-bit integers (`seq`, `captureTimeUnixNano`, `configVersion`, `schemaVersion`) are strings.
- `payload`, `payloadSha256.value` and `signature` are Base64.
- The enum is its name.
- Fields that are not set, such as `keyId`, are left out.

With MQTT 5, the message's content type is `application/json`.

## Protobuf format

A subscriber with the **Protobuf** format receives the record in binary Protobuf encoding. With MQTT 5, the message's content type is `application/x-protobuf`.

To decode it, generate code from this definition:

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

## Example

This is a signed record in the JSON format. The values are test data: the agent DID belongs to a published test key, and the signature verifies against it.

Topic:

```
scurid/v1/data/acme/did:scurid:0x2c7536E3605D9C16a7a3D7b1898e529396a65c23/ur_demo_jan_2025/1
```

Payload:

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

The server sends the JSON on one line. It is formatted here for reading.

Decoding `payload` from Base64 gives the row the device sent:

```json
{"robot_mode":7,"safety_mode":1,"timestamp":1731234567.123}
```

## MQTT 5 user properties

MQTT 5 clients also receive these user properties with every message, so you can route or filter a message without decoding its payload. MQTT 3.1.1 has no properties; use the topic and the record instead.

| Property | Value |
|---|---|
| `agent` | The agent's DID as text. |
| `schema` | The schema alias. |
| `schemaVersion` | The schema version. |
| `seq` | The record's sequence number. |
| `signed` | `true` when the record carries a signature, otherwise `false`. |

## See also

- [Verify record signatures](verify-signatures.md)
- [Delivery and retention](delivery-and-retention.md)
