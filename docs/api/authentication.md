# Authentication

How to log in to the Scurid Server and send an authenticated request.

The server API uses tokens. You call `Login` on the `auth.v1.Auth` service, receive a token, and send that token as gRPC metadata with every later call. All calls use TLS on port 443; see [API overview](index.md#endpoints) for how to trust the server certificate.

## Log in

Call `Login` with a `LoginReq`. There are two ways to identify yourself.

| Who | `user` field | `password` field |
|---|---|---|
| A user of the Scurid App | `user.username`: the user's email address | The user's password |
| The platform identity | `user.userDID`: the platform DID of the server | The passphrase that was set with `SetInitialPassphrase` |

The response is a `LoginRes`:

| Field | Description |
|---|---|
| `token` | The session token. Treat it like a password |
| `mqtt` | A credential for the server's MQTT event broker, valid for 24 hours. Used by the Scurid App and by agents. Your client can ignore it |
| `challenge` | Only set in agent logins. See [Agent authentication](#agent-authentication) |

`Login` returns `PERMISSION_DENIED` when the password or passphrase is wrong, or when the identity is not approved.

**Platform identity**

The platform DID identifies the Scurid Server and its administrator. Read it with `GetPlatformDID` on `scuridplatformagentapi.v1.ScuridPlatformAgentAPI`, which needs no token.

The passphrase is set once, during onboarding, with `SetInitialPassphrase`. It must be at least 14 characters long. A second call returns `ALREADY_EXISTS`.

**Example**

This Python example logs in as a user and makes an authenticated call. It uses the `grpcio` package and code generated from `auth.proto`.

```python
import os

import grpc

import auth_pb2
import auth_pb2_grpc

# The Scurid CA certificate, downloaded from the App under Settings > General.
with open("scurid-ca.pem", "rb") as f:
    credentials = grpc.ssl_channel_credentials(root_certificates=f.read())

with grpc.secure_channel("scurid.example.com:443", credentials) as channel:
    auth = auth_pb2_grpc.AuthStub(channel)

    # 1. Log in.
    login = auth.Login(
        auth_pb2.LoginReq(
            user=auth_pb2.UserStruct(username="operator@example.com"),
            password=os.environ["SCURID_PASSWORD"],
        )
    )

    # 2. Send the token with every later call.
    metadata = (("authorization", login.token),)
    result = auth.VerifyToken(
        auth_pb2.VerifyTokenReq(token=login.token),
        metadata=metadata,
    )
    print("token valid:", result.res)
```

## Send the token

Send the token in the gRPC metadata key `authorization`. The value is the token itself, with no `Bearer` prefix.

```python
metadata = (("authorization", token),)
response = stub.SomeMethod(request, metadata=metadata)
```

The same applies to streaming calls: attach the metadata when you open the stream.

A few methods need no token, because the caller cannot have one yet. They include `Login` and `SetInitialPassphrase` on `auth.v1.Auth` and `GetPlatformDID` on `scuridplatformagentapi.v1.ScuridPlatformAgentAPI`. If you do send a token to one of these methods, it is still checked.

What a token may do is decided by the role of its user:

- Each method is a read, write, update or delete operation on a service. The role must allow that operation. Otherwise the call returns `PERMISSION_DENIED`. See [Roles](../app/user_group_mgmt.md).
- Some settings can only be changed by an administrator, for example integrations, storage configuration and server capacity.

## Refresh a token

Call `RefreshToken` before the token expires to get a new one without logging in again.

1. Put the current token in `RefreshTokenReq.oldToken`.
2. Send the current token in the `authorization` metadata, as for any other call.
3. Use `RefreshTokenRes.newToken` for later calls.

```python
refreshed = auth.RefreshToken(
    auth_pb2.RefreshTokenReq(oldToken=token),
    metadata=(("authorization", token),),
)
token = refreshed.newToken
```

The new token is valid for a full lifetime, counted from the refresh. It carries the same user, role and permissions as the old token.

You can only refresh a token that is still valid. If it has expired or was revoked, `RefreshToken` returns `UNAUTHENTICATED` and you must log in again. The old token is not revoked by a refresh. It stays valid until it expires or you log it out.

## Log out

Call `Logout` with an empty `LogoutReq` and the token in the `authorization` metadata. The server revokes that token.

```python
auth.Logout(auth_pb2.LogoutReq(), metadata=(("authorization", token),))
```

Any later call with a revoked token returns `UNAUTHENTICATED`. `Logout` revokes only the token you send. Other tokens of the same user, including tokens you got from `RefreshToken`, stay valid.

To check a token without making another call, use `VerifyToken`. It returns `res: true` for a valid token and `UNAUTHENTICATED` for an expired, revoked or unknown one.

## Agent authentication

Edge Agents do not use passwords. An agent proves its identity by signing a challenge with the private key of its DID. The agent does this for you; you do not implement it.

1. The agent calls `Login` with its DID in `user.userDID` and `request_challenge` set to `true`.
2. The server answers with a `challenge`: a random 32-byte nonce, the server's platform DID, and an expiry time. A challenge can be answered for one minute.
3. The agent calls `Login` again with the nonce in `challenge`, its own random 32-byte nonce in `client_nonce`, and its signature in `password`. The signature covers both nonces, the server's platform DID and the agent's DID.
4. The server verifies the signature against the agent's DID and returns a token.

Each challenge can be used once, and only by the DID it was issued to. Only approved agents can log in.

An agent's token is valid only for the calls agents make. Using it for another call returns `PERMISSION_DENIED`.

Agents older than v26.1.3.0 do not log in this way. The server accepts them for a notice period; see the **Agents** section of [Server flags](../server/flags.md).

**Software on the device**

Software that runs next to the agent does not log in to the server itself. It calls `GetToken` on the [agent's local API](index.md#agent-local-api) with the device's DID in `username`. The agent signs the login and returns the token.

## Token expiry

| | |
|---|---|
| Lifetime | 8 hours from the time the token is issued by `Login` or `RefreshToken` |
| Configurable | No. The lifetime is fixed by the server |
| After a server restart | Tokens stay valid until they expire or are revoked. On a server older than v26.1.3.0, all tokens issued before the restart are invalid. Log in again |
| After `Logout` | The token is revoked immediately |

A call with an expired or invalid token returns `UNAUTHENTICATED`. Handle it by logging in again. See [Errors](errors.md).

!!! note
    The **Token Expiry** field in the Scurid App under **Settings > General** is read-only. It does not change how long the server's tokens are valid.

If an administrator changes the permissions of a role, tokens that were issued for that role before the change stop working and calls return `NOT_FOUND`. Log in again to get a token with the new permissions. Refreshing does not help, because a refreshed token keeps the old permissions.
