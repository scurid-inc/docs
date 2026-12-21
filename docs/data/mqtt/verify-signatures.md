# Verify record signatures

!!! warning "Beta"
    Available in v26.1.3 beta builds. Details can change before general availability.

Check that a record was signed by the agent named in it and has not been changed since. You can do this in any language, without Scurid libraries.

## What is signed

When the signature verifies, the agent named in the record produced:

- the payload, through its SHA-256 digest,
- under this data structure (schema alias and version) and configuration version,
- as record number `seq` of its stream,
- captured at `capture_time_unix_nano`.

Changing any of these, or replaying the record under another sequence number, makes verification fail.

The signature does not cover the Protobuf or JSON encoding of the record. It covers a byte string, the **signing input**, that you build from the record's fields.

### Signing input

The signing input is a sequence of 12 items. Each item is its length in bytes as a 4-byte unsigned big-endian integer, followed by those bytes. Text is UTF-8. Numbers are written in decimal ASCII, without leading zeros.

| # | Item | Example |
|---|---|---|
| 1 | The text `scurid.data.record.v1` | `scurid.data.record.v1` |
| 2 | `envelope_version` | `1` |
| 3 | `agent` as DID text: `did:<method>:<identifier>[/<path>][#<fragment>]` | `did:scurid:0x2c75…5c23` |
| 4 | `stream.schema_alias` | `ur_demo_jan_2025` |
| 5 | `stream.schema_version` | `1` |
| 6 | `seq` | `42` |
| 7 | `capture_time_unix_nano` | `1795348800123456789` |
| 8 | `config_version` | `3` |
| 9 | `content_type` | `application/json` |
| 10 | `payload_sha256`: the 32 raw bytes, not hex or Base64 | |
| 11 | `signature_algorithm` as its enum name | `SIGNATURE_ALGORITHM_SECP256K1_ETH_PERSONAL` |
| 12 | `key_id` as DID URL text. An empty item (length 0) when not set | `did:scurid:0x2c75…5c23#key-1` |

The payload is covered through its digest in item 10, so you must also check that the SHA-256 of `payload` equals `payload_sha256`.

## Signature algorithm

`SIGNATURE_ALGORITHM_SECP256K1_ETH_PERSONAL` is a secp256k1 ECDSA signature made with the agent's identity key, in the form of an Ethereum signed message (`personal_sign`, EIP-191 version `0x45`):

1. `hash = keccak256("\x19Ethereum Signed Message:\n" + decimal length of the signing input + signing input)`. keccak256 is the original Keccak, not NIST SHA3-256.
2. The signature is 65 bytes: `r` (32), `s` (32), `v` (1), with `v` equal to 27 or 28.
3. The record verifies when the address recovered from `hash` and the signature equals the `identifier` of `agent`. The identifier is an `0x` address. Compare without regard to case.

`key_id` is optional. When it is not set, the recovered address must equal the agent's identifier. When it is set, see [After a key rotation](#after-a-key-rotation).

### After a key rotation

When an agent's identity has a [rotation policy](../../devices/identity-rotation.md), the agent signs with a new key after each rotation. Its DID stays the same. Records signed with a key other than the one the identifier names carry `key_id`: the agent's DID with the address of the signing key as fragment, for example `did:scurid:0x2c75…5c23#0x9703…89d5`.

For such a record:

1. Check that `key_id` names the same DID as `agent`.
2. Check that the address recovered from the signature equals the fragment of `key_id`. Compare without regard to case.
3. Check that this key belongs to the agent. The agent's keys are listed in its DID document. To copy it, open the agent in the App, select the **General info** tab and click **Copy JSON** in the **DID DOCUMENT** panel. See [DID document](../../devices/identity-rotation.md#did-document).

The Scurid Server checks every record against the agent's keys before it delivers it.

## Verify a record

1. Check that `envelope_version` is 1.
2. Check that the SHA-256 of `payload` equals `payload_sha256`.
3. If `signature_algorithm` is `SIGNATURE_ALGORITHM_NONE`, the record is unsigned. Accept or reject it by your own policy, but do not treat it as verified.
4. Otherwise build the signing input, recover the address from the signature and compare it with the agent's identifier, or with the key named in `key_id` when it is set.

The examples take one MQTT message in the JSON format. For the Protobuf format, decode the message first and use the same fields.

=== "Python"

    With [eth-account](https://pypi.org/project/eth-account/) (`pip install eth-account`):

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

    With [ethers](https://www.npmjs.com/package/ethers) v6 (`npm install ethers`):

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

In the JSON format, 64-bit numbers such as `seq` and `captureTimeUnixNano` are strings. Use them as they are. If you decode Protobuf in JavaScript, read 64-bit fields as `bigint` or strings, not as numbers, so that no digits are lost.

## Test vectors

Use this record to test your implementation. It was signed with a published test key. The [example on the Message format page](message-format.md#example) is the same record in the JSON format.

| Field | Value |
|---|---|
| `agent` | `did:scurid:0x2c7536E3605D9C16a7a3D7b1898e529396a65c23` |
| `stream.schema_alias` | `ur_demo_jan_2025` |
| `stream.schema_version` | `1` |
| `seq` | `42` |
| `capture_time_unix_nano` | `1795348800123456789` |
| `config_version` | `3` |
| `content_type` | `application/json` |
| `payload` | `{"robot_mode":7,"safety_mode":1,"timestamp":1731234567.123}` |
| `key_id` | Not set |

Your code must produce these values:

SHA-256 of the payload, in hex:

```
d79f9e3f7e9b47968163836480c5034512b7c737bfe14deeef13ffe097802309
```

Signing input, in hex (252 bytes):

```
000000157363757269642e646174612e7265636f72642e76310000000131000000356469643a7363757269643a3078326337353336453336303544394331366137613344376231383938653532393339366136356332330000001075725f64656d6f5f6a616e5f32303235000000013100000002343200000013313739353334383830303132333435363738390000000133000000106170706c69636174696f6e2f6a736f6e00000020d79f9e3f7e9b47968163836480c5034512b7c737bfe14deeef13ffe0978023090000002a5349474e41545552455f414c474f524954484d5f534543503235364b315f4554485f504552534f4e414c00000000
```

Signature, in hex. The address recovered from it is `0x2c7536E3605D9C16a7a3D7b1898e529396a65c23`:

```
5ea691dfadc52cdafe5e0efe93890d6e70e3154d7f30208c8073e9310da5a3205403fe603c878d4bbdd197e8daf4ab32f272080ceaf6f0b99b17b48eb9841b751b
```

## Unsigned records

An administrator can turn signing off for an agent. Its records then have `signature_algorithm` set to `SIGNATURE_ALGORITHM_NONE`, no `signature`, and the MQTT 5 user property `signed` set to `false`.

An unsigned record still carries the digest of its payload, its sequence number and its capture time, but it proves nothing about which device produced it. Decide in your system whether to accept unsigned records, and never report them as verified.

In the Scurid App, the **Recent data** list under **Data > Device Data > MQTT delivery** marks each record as **Verified**, **Unsigned** or **Signature invalid**.
