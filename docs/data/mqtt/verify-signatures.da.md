# Verificér postsignaturer { #verify-record-signatures }

!!! warning "Beta"
    Tilgængelig i betabuilds af v26.1.3. Detaljer kan ændre sig inden den generelle udgivelse.

Kontrollér, at en post er signeret af den agent, der er angivet i den, og ikke er blevet ændret siden. Det kan du gøre i et hvilket som helst sprog uden Scurid-biblioteker.

## Hvad der signeres { #what-is-signed }

Når signaturen kan verificeres, har den agent, der er angivet i posten, produceret:

- payloaden, via dens SHA-256-digest,
- under denne datastruktur (skemaalias og -version) og konfigurationsversion,
- som post nummer `seq` i sin strøm,
- registreret på tidspunktet `capture_time_unix_nano`.

Hvis noget af dette ændres, eller posten genafspilles under et andet sekvensnummer, mislykkes verificeringen.

Signaturen dækker ikke postens Protobuf- eller JSON-kodning. Den dækker en bytestreng, **signeringsinputtet**, som du opbygger ud fra postens felter.

### Signeringsinput { #signing-input }

Signeringsinputtet er en sekvens af 12 elementer. Hvert element er sin længde i bytes som et 4-byte usigneret big-endian-heltal, efterfulgt af disse bytes. Tekst er UTF-8. Tal skrives i decimal ASCII uden foranstillede nuller.

| # | Element | Eksempel |
|---|---|---|
| 1 | Teksten `scurid.data.record.v1` | `scurid.data.record.v1` |
| 2 | `envelope_version` | `1` |
| 3 | `agent` som DID-tekst: `did:<method>:<identifier>[/<path>][#<fragment>]` | `did:scurid:0x2c75…5c23` |
| 4 | `stream.schema_alias` | `ur_demo_jan_2025` |
| 5 | `stream.schema_version` | `1` |
| 6 | `seq` | `42` |
| 7 | `capture_time_unix_nano` | `1795348800123456789` |
| 8 | `config_version` | `3` |
| 9 | `content_type` | `application/json` |
| 10 | `payload_sha256`: de 32 rå bytes, ikke hex eller Base64 | |
| 11 | `signature_algorithm` som sit enum-navn | `SIGNATURE_ALGORITHM_SECP256K1_ETH_PERSONAL` |
| 12 | `key_id` som DID-URL-tekst. Et tomt element (længde 0), når det ikke er sat | `did:scurid:0x2c75…5c23#key-1` |

Payloaden er dækket via sit digest i element 10, så du skal også kontrollere, at SHA-256 af `payload` er lig med `payload_sha256`.

## Signaturalgoritme { #signature-algorithm }

`SIGNATURE_ALGORITHM_SECP256K1_ETH_PERSONAL` er en secp256k1 ECDSA-signatur lavet med agentens identitetsnøgle i form af en signeret Ethereum-meddelelse (`personal_sign`, EIP-191 version `0x45`):

1. `hash = keccak256("\x19Ethereum Signed Message:\n" + decimal length of the signing input + signing input)`. keccak256 er den oprindelige Keccak, ikke NIST SHA3-256.
2. Signaturen er 65 bytes: `r` (32), `s` (32), `v` (1), hvor `v` er 27 eller 28.
3. Posten er verificeret, når den adresse, der gendannes fra `hash` og signaturen, er lig med `identifier` for `agent`. Identifikatoren er en `0x`-adresse. Sammenlign uden hensyn til store og små bogstaver.

`key_id` er valgfrit. Når det er sat, er det en DID-URL for agentens eget DID. Den gendannede adresse skal stadig være lig med agentens identifikator.

## Verificér en post { #verify-a-record }

1. Kontrollér, at `envelope_version` er 1.
2. Kontrollér, at SHA-256 af `payload` er lig med `payload_sha256`.
3. Hvis `signature_algorithm` er `SIGNATURE_ALGORITHM_NONE`, er posten usigneret. Acceptér eller afvis den efter din egen politik, men behandl den ikke som verificeret.
4. Ellers skal du opbygge signeringsinputtet, gendanne adressen fra signaturen og sammenligne den med agentens identifikator.

Eksemplerne tager én MQTT-meddelelse i JSON-formatet. For Protobuf-formatet skal du først afkode meddelelsen og bruge de samme felter.

=== "Python"

    Med [eth-account](https://pypi.org/project/eth-account/) (`pip install eth-account`):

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

    Med [ethers](https://www.npmjs.com/package/ethers) v6 (`npm install ethers`):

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

I JSON-formatet er 64-bit-tal som `seq` og `captureTimeUnixNano` strenge. Brug dem, som de er. Hvis du afkoder Protobuf i JavaScript, skal du læse 64-bit-felter som `bigint` eller strenge, ikke som tal, så ingen cifre går tabt.

## Testvektorer { #test-vectors }

Brug denne post til at teste din implementering. Den er signeret med en offentliggjort testnøgle. [Eksemplet på siden Meddelelsesformat](message-format.md#example) er den samme post i JSON-formatet.

| Felt | Værdi |
|---|---|
| `agent` | `did:scurid:0x2c7536E3605D9C16a7a3D7b1898e529396a65c23` |
| `stream.schema_alias` | `ur_demo_jan_2025` |
| `stream.schema_version` | `1` |
| `seq` | `42` |
| `capture_time_unix_nano` | `1795348800123456789` |
| `config_version` | `3` |
| `content_type` | `application/json` |
| `payload` | `{"robot_mode":7,"safety_mode":1,"timestamp":1731234567.123}` |
| `key_id` | Ikke sat |

Din kode skal producere disse værdier:

SHA-256 af payloaden i hex:

```
d79f9e3f7e9b47968163836480c5034512b7c737bfe14deeef13ffe097802309
```

Signeringsinput i hex (252 bytes):

```
000000157363757269642e646174612e7265636f72642e76310000000131000000356469643a7363757269643a3078326337353336453336303544394331366137613344376231383938653532393339366136356332330000001075725f64656d6f5f6a616e5f32303235000000013100000002343200000013313739353334383830303132333435363738390000000133000000106170706c69636174696f6e2f6a736f6e00000020d79f9e3f7e9b47968163836480c5034512b7c737bfe14deeef13ffe0978023090000002a5349474e41545552455f414c474f524954484d5f534543503235364b315f4554485f504552534f4e414c00000000
```

Signatur i hex. Den adresse, der gendannes fra den, er `0x2c7536E3605D9C16a7a3D7b1898e529396a65c23`:

```
5ea691dfadc52cdafe5e0efe93890d6e70e3154d7f30208c8073e9310da5a3205403fe603c878d4bbdd197e8daf4ab32f272080ceaf6f0b99b17b48eb9841b751b
```

## Usignerede poster { #unsigned-records }

En administrator kan slå signering fra for en agent. Dens poster har da `signature_algorithm` sat til `SIGNATURE_ALGORITHM_NONE`, ingen `signature`, og MQTT 5-brugeregenskaben `signed` sat til `false`.

En usigneret post indeholder stadig digestet af sin payload, sit sekvensnummer og sit registreringstidspunkt, men den beviser intet om, hvilken enhed der producerede den. Beslut i dit system, om usignerede poster skal accepteres, og rapportér dem aldrig som verificerede.

I Scurid App markerer listen **Recent data** under **Data > Device Data > MQTT delivery** hver post som **Verified**, **Unsigned** eller **Signature invalid**.
