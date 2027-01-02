# Errors

Scurid APIs return standard gRPC status codes.

Every failed call returns a status code and a message. Use the code to decide what your client does next. The message is written for people and can change between releases, so do not parse it.

## Status codes

| Code | When the server returns it | What to do |
|---|---|---|
| `UNAUTHENTICATED` | The call has no token, or the token is expired, revoked, or was issued before the server restarted (servers older than v26.1.3.0). | [Log in](authentication.md#log-in) again, then repeat the call. |
| `PERMISSION_DENIED` | The token is valid but may not make this call: the user's role does not allow the operation, the method is for administrators only, or an agent's token was used for a call that is not an agent call. Also returned by `Login` for a wrong password or an identity that is not approved. | Do not retry. Use an account with the right [role](../app/user_group_mgmt.md), or correct the credentials. |
| `INVALID_ARGUMENT` | A required field is missing or a value is malformed. | Fix the request. Do not retry unchanged. |
| `NOT_FOUND` | The agent, identity, file or other resource does not exist. Also returned when the permissions of your role changed after your token was issued. | Check the identifier. If your role changed, log in again. |
| `ALREADY_EXISTS` | The thing you are creating exists already, for example an identity that is already registered or under review, or a passphrase that is already set. | Treat as done, or read the existing resource. |
| `FAILED_PRECONDITION` | The request is valid but the server or agent is not set up for it, for example no storage is configured for an agent's data, or a video listener is not enabled. | Change the configuration named in the message, then retry. |
| `RESOURCE_EXHAUSTED` | A rate limit or a capacity limit was reached, or a stream is larger than its size limit. See [Rate limits](#rate-limits). | Wait and retry with backoff. For a size limit, split the request. |
| `ABORTED` | The resource changed while the call was running, for example an SSH session that was replaced. | Read the current state, then decide whether to retry. |
| `UNAVAILABLE` | A dependency of the server could not be reached, for example a database write failed. Nothing was stored. | Retry with backoff. |
| `INTERNAL` | An unexpected error on the server. | Retry once. If it keeps failing, check the server log. |

**Authentication errors in detail**

| Situation | Code |
|---|---|
| No `authorization` metadata on a call that needs it | `UNAUTHENTICATED` |
| Token expired, revoked by `Logout`, or issued before a server restart (servers older than v26.1.3.0) | `UNAUTHENTICATED` |
| Role does not allow the method | `PERMISSION_DENIED` |
| Method is for administrators only | `PERMISSION_DENIED` |
| Agent token used for a call that is not an agent call | `PERMISSION_DENIED` |
| Agent token used for another agent's data | `PERMISSION_DENIED` |
| Agent older than v26.1.3.0 after the end of its notice period | `UNAUTHENTICATED` |
| Role permissions changed since the token was issued | `NOT_FOUND` |
| Wrong password or passphrase at `Login` | `PERMISSION_DENIED` |
| Agent login with an unknown, used or expired challenge | `UNAUTHENTICATED` |

## Rate limits

**Requests per token**

The server limits how fast each token can make calls. Short bursts are allowed; sustained high call rates are not.

| | |
|---|---|
| Counted | Each unary call and each stream that is opened. Messages inside an open stream are not counted |
| Scope | One limit for each token. Calls made without a token are limited separately for each caller |

When you exceed the limit, the call returns `RESOURCE_EXHAUSTED` with the message `too many requests from your session`. The limit is fixed and cannot be changed.

To stay under the limit, reuse one channel, prefer streaming and list methods over many single calls, and refresh a token instead of logging in for every call.

**Capacity limits**

An administrator can limit how many agents upload device data at the same time, in the Scurid App under **Settings > Server**. See [Server load and limits](../operations/server-performance.md).

When the server is at that limit, an agent's data upload returns `RESOURCE_EXHAUSTED`. The agent keeps its records and uploads them later. No data is lost and you do not need to do anything on the device.

**Other limits**

| Limit | Value |
|---|---|
| Outstanding login challenges for one agent | 4. A new request replaces the oldest challenge |
| Buffered data in one video upload stream | 64 MiB. Split larger batches into several streams |

## Retrying requests

| Code | Retry? |
|---|---|
| `UNAVAILABLE` | Yes, with exponential backoff |
| `RESOURCE_EXHAUSTED` | Yes, after waiting. Start at one second and back off |
| `UNAUTHENTICATED` | Log in again, then retry once |
| `ABORTED` | After reading the current state |
| `INTERNAL` | Once |
| `INVALID_ARGUMENT`, `PERMISSION_DENIED`, `NOT_FOUND`, `ALREADY_EXISTS`, `FAILED_PRECONDITION` | No. The same request fails again |

Add random jitter to your backoff so that many clients do not retry at the same moment.

**Connections**

- The server closes each gRPC connection after about 10 minutes and asks the client to open a new one. Calls that are running finish on the old connection for up to 5 minutes. gRPC client libraries reconnect on their own, so this needs no code.
- If you turn on client keepalive pings, send them no more often than once every 60 seconds. The server closes connections that ping more often.

**Calls that change data**

Before you retry a call that creates or changes something, consider that the first attempt may have succeeded even though your client saw an error. Creating an identity that is already registered returns `ALREADY_EXISTS`, which you can treat as success.
