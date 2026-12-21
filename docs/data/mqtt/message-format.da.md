# Meddelelsesformat { #message-format }

!!! warning "Beta"
    Tilgængelig i betabuilds af v26.1.3. Detaljer kan ændre sig inden den generelle udgivelse.

Hver MQTT-meddelelse indeholder én datapost. En abonnent modtager poster som binær Protobuf eller som JSON. Administratoren vælger formatet, når abonnenten oprettes.

## Topic { #topic }

```
scurid/v1/data/<organization>/<agent DID>/<schema alias>/<schema version>
```

Se [MQTT-topics](../../reference/mqtt-topics.md) for segmenterne og de wildcards, du kan bruge.

## Felter { #fields }

En post er en `scurid.common.v1.DataRecord`-meddelelse. Den samme post sendes uændret fra agenten til din klient.

| # | Protobuf-felt | JSON-navn | Type | Beskrivelse |
|---|---|---|---|---|
| 1 | `envelope_version` | `envelopeVersion` | `uint32` | Version af postformatet. I øjeblikket `1`. |
| 2 | `agent` | `agent` | `Did` | DID for den agent, der producerede posten. |
| 3 | `stream` | `stream` | `DataStreamRef` | Den datastruktur, payloaden følger: `schema_alias` og `schema_version`. |
| 4 | `seq` | `seq` | `uint64` | Postens position i sin strøm. Starter ved 1, stiger med 1 og starter ikke forfra, når agenten genstarter. |
| 5 | `capture_time_unix_nano` | `captureTimeUnixNano` | `int64` | Hvornår agenten accepterede dataene, i nanosekunder siden Unix-epoken (UTC). |
| 6 | `config_version` | `configVersion` | `uint64` | Version af den datakonfiguration for agenten, som posten blev produceret under. Starter ved 1. |
| 7 | `content_type` | `contentType` | `string` | Medietypen for `payload`, for eksempel `application/json`. |
| 8 | `payload` | `payload` | `bytes` | Dataene, præcis som enheden sendte dem. |
| 9 | `payload_sha256` | `payloadSha256` | `Sha256Digest` | SHA-256 af `payload`: 32 rå bytes i `value`. |
| 10 | `signature_algorithm` | `signatureAlgorithm` | enum | `SIGNATURE_ALGORITHM_SECP256K1_ETH_PERSONAL` (2) for en signeret post, `SIGNATURE_ALGORITHM_NONE` (1) for en usigneret. |
| 11 | `key_id` | `keyId` | `Did` | Valgfrit. Den nøgle, der signerede posten, som en DID-URL for agentens DID. Ikke sat, når agentens egen nøgle signerede den. |
| 12 | `signature` | `signature` | `bytes` | Signaturen, 65 bytes. Tom, når posten er usigneret. |

En strøm er én agents poster for én version af en datastruktur. Agenten, strømmen og `seq` identificerer tilsammen en post.

### Indlejrede typer { #nested-types }

| Type | Felter |
|---|---|
| `Did` | `method` (1, string), `identifier` (2, string), `fragment` (3, string), `path` (4, string). Tekstformen er `did:<method>:<identifier>`, efterfulgt af `/<path>` og `#<fragment>`, når de er sat. |
| `DataStreamRef` | `schema_alias` (1, string), `schema_version` (2, uint64). |
| `Sha256Digest` | `value` (1, bytes). |

## JSON-format { #json-format }

En abonnent med formatet **JSON** modtager posten i Protobufs JSON-mapping:

- Feltnavne står i lowerCamelCase.
- 64-bit-heltal (`seq`, `captureTimeUnixNano`, `configVersion`, `schemaVersion`) er strenge.
- `payload`, `payloadSha256.value` og `signature` er Base64.
- Enum-værdien er dens navn.
- Felter, der ikke er sat, såsom `keyId`, udelades.

Med MQTT 5 er meddelelsens indholdstype `application/json`.

## Protobuf-format { #protobuf-format }

En abonnent med formatet **Protobuf** modtager posten i binær Protobuf-kodning. Med MQTT 5 er meddelelsens indholdstype `application/x-protobuf`.

For at afkode den skal du generere kode ud fra denne definition:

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

## Eksempel { #example }

Dette er en signeret post i JSON-formatet. Værdierne er testdata: Agentens DID tilhører en offentliggjort testnøgle, og signaturen kan verificeres mod den.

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

Serveren sender JSON'en på én linje. Den er formateret her af hensyn til læsbarheden.

Når `payload` afkodes fra Base64, får du den række, enheden sendte:

```json
{"robot_mode":7,"safety_mode":1,"timestamp":1731234567.123}
```

## MQTT 5-brugeregenskaber { #mqtt-5-user-properties }

MQTT 5-klienter modtager også disse brugeregenskaber (user properties) med hver meddelelse, så du kan route eller filtrere en meddelelse uden at afkode dens payload. MQTT 3.1.1 har ingen egenskaber; brug topic'et og posten i stedet.

| Egenskab | Værdi |
|---|---|
| `agent` | Agentens DID som tekst. |
| `schema` | Skemaaliaset. |
| `schemaVersion` | Skemaversionen. |
| `seq` | Postens sekvensnummer. |
| `signed` | `true`, når posten har en signatur, ellers `false`. |

## Se også { #see-also }

- [Verificér postsignaturer](verify-signatures.md)
- [Levering og opbevaring](delivery-and-retention.md)
