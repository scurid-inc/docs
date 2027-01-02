# Identity lifecycle

A Scurid identity is a W3C DID using the `did:scurid` method. This page describes the states an identity moves through and what each one means.

## The `did:scurid` method

Every agent and every device identity is a decentralized identifier (DID) as defined by [W3C DID Core](https://www.w3.org/TR/did-core/). A Scurid DID has three parts separated by colons:

```text
did:scurid:0xe8051e21cBaD5E4BdcaA86D20d06DF2667E098b0
```

| Part | Value | Meaning |
|---|---|---|
| Scheme | `did` | Marks the string as a DID. |
| Method | `scurid` | The Scurid DID method. |
| Identifier | `0xe8051e21…` | Identifies one key pair. |

The Edge Agent generates the key pair on the device and keeps the keys in its store directory.

A DID can be extended into a DID URL with a path and a fragment, in the form `did:scurid:<identifier>/<path>#<fragment>`.

## DID documents

A DID document describes how to verify signatures made by a DID. A Scurid DID document has these fields:

| Field | Content |
|---|---|
| `id` | The DID the document describes. |
| `context` | `https://www.w3.org/2019/did/v1` |
| `publickey` | The verification keys. Each entry has an `id`, a `type`, a `controller` and an `address`. |
| `authentication` | The keys that can authenticate as this DID. |
| `service` | Service endpoints, each with an `id` and a `serviceEndpoint`. |
| `revoked` | Keys that are no longer valid. |
| `controller` | The DID that controls this one. For a DID URL, this is the DID without its path and fragment. |
| `created`, `updated` | Unix timestamps. |

The key type is ECDSA on the secp256k1 curve (`EcdsaSecp256k1VerificationKey2018` or `EcdsaSecp256k1VerificationKey2019`).

## States

The server records one status for each identity.

| Status | Meaning | Shown in the App |
|---|---|---|
| Pending | Registered by a device and waiting for a decision. | **Pending** |
| Approved | Trusted. | **Approved** |
| Rejected | Refused while pending. | **Rejected** |
| Revoked | Trust withdrawn after approval. | **Revoked** for agents, **Rejected** for identities |
| Deactivated | Replaced by a new identity in a rotation. | **Deactivated** in the identity lineage of the agent |
| Compromised | Marked as compromised by an administrator. | Not shown |
| Inactive, Destroyed | Defined in the API. | Not shown |

An identity moves between states as follows:

| From | To | Caused by |
|---|---|---|
| New | Pending | The device registers the identity. |
| Pending | Approved | You approve it, or **Auto Approve** approves it. |
| Pending | Rejected | You reject it. |
| Approved | Revoked | You revoke it. |
| Approved | Deactivated | The agent rotates to a new identity. |
| Approved | Compromised | An administrator marks it as compromised. |
| Compromised | Revoked | The server revokes a compromised identity. |

## Pending to approved

An identity is pending from the moment the device registers it until someone decides. While it is pending you can review the device context that was sent with it.

You approve agents under **Agents** and device identities under **Identities**. With **Auto Approve** turned on under **Settings > Identity**, device identities from approved agents are approved without review. See [Approve, revoke and re-verify devices](approve-devices.md).

The Edge Agent checks its own status at the interval set by `-syncrate`, so the device learns about an approval shortly after you give it.

## Rejected and revoked

Rejecting applies to a pending identity. Revoking applies to an approved one. Both are final: the identity cannot be approved again.

The server does not accept signatures from a rejected identity.

In the App, a revoked agent is listed under **Revoked**. A revoked device identity is listed under **Rejected**.

## Deactivated and compromised

**Deactivated** is the end of an identity that an agent replaced with a new identity. A rotation from a policy changes the key of the agent's identity and keeps the identity, so it does not deactivate it. See [Rotate device identities](identity-rotation.md).

**Compromised** means the private key can no longer be trusted. It is set through the server API, not from the App.

The two states treat earlier signatures differently from a rejection. When the server verifies a signature made by a deactivated or compromised identity, the time of signing decides the result:

| Status of the signing identity | Signature is valid when |
|---|---|
| Deactivated | The data was signed before the identity was deactivated. |
| Compromised | The data was signed before the time of compromise. |

In both cases the verification request must include the time of signing. Without it the signature is not accepted.

## Where status is recorded

| Place | What it holds |
|---|---|
| Scurid Server | The current status of every agent and identity, and the time of each change. |
| Identity log | An entry for each approval and other identity events. See [App and identity logs](../app/logs.md). |
| Scurid SSI service | The registration and revocation of each identity, unless the identity is marked **Store locally**. |

The server API also returns the current state of a DID and its history through `GetDIDStateInfo` and `GetAgentStateTransitionLog`.
