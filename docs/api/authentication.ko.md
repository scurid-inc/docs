# 인증 { #authentication }

Scurid Server에 로그인하고 인증된 요청을 보내는 방법입니다.

서버 API는 토큰을 사용합니다. `auth.v1.Auth` 서비스의 `Login`을 호출하여 토큰을 받고, 이후의 모든 호출에 해당 토큰을 gRPC 메타데이터로 보냅니다. 모든 호출은 포트 443에서 TLS를 사용합니다. 서버 인증서를 신뢰하는 방법은 [API 개요](index.md#endpoints)를 참조하세요.

## 로그인 { #log-in }

`LoginReq`로 `Login`을 호출합니다. 자신을 식별하는 방법은 두 가지입니다.

| 주체 | `user` 필드 | `password` 필드 |
|---|---|---|
| Scurid App 사용자 | `user.username`: 사용자의 이메일 주소 | 사용자의 비밀번호 |
| 플랫폼 ID | `user.userDID`: 서버의 플랫폼 DID | `SetInitialPassphrase`로 설정한 암호문 |

응답은 `LoginRes`입니다.

| 필드 | 설명 |
|---|---|
| `token` | 세션 토큰. 비밀번호처럼 취급하세요 |
| `mqtt` | 서버의 MQTT 이벤트 브로커용 자격 증명으로, 24시간 동안 유효합니다. Scurid App과 에이전트가 사용합니다. 클라이언트에서는 무시해도 됩니다 |
| `challenge` | 에이전트 로그인에서만 설정됩니다. [에이전트 인증](#agent-authentication)을 참조하세요 |

`Login`은 비밀번호나 암호문이 틀렸거나 ID가 승인되지 않은 경우 `PERMISSION_DENIED`를 반환합니다.

**플랫폼 ID**

플랫폼 DID는 Scurid Server와 그 관리자를 식별합니다. `scuridplatformagentapi.v1.ScuridPlatformAgentAPI`의 `GetPlatformDID`로 읽을 수 있으며, 이 호출에는 토큰이 필요하지 않습니다.

암호문은 온보딩 중에 `SetInitialPassphrase`로 한 번만 설정합니다. 14자 이상이어야 합니다. 두 번째로 호출하면 `ALREADY_EXISTS`가 반환됩니다.

**예제**

이 Python 예제는 사용자로 로그인하고 인증된 호출을 수행합니다. `grpcio` 패키지와 `auth.proto`에서 생성한 코드를 사용합니다.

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

## 토큰 전송 { #send-the-token }

토큰은 gRPC 메타데이터 키 `authorization`에 담아 보냅니다. 값은 `Bearer` 접두사 없이 토큰 자체입니다.

```python
metadata = (("authorization", token),)
response = stub.SomeMethod(request, metadata=metadata)
```

스트리밍 호출에도 동일하게 적용됩니다. 스트림을 열 때 메타데이터를 첨부하세요.

호출자가 아직 토큰을 가질 수 없기 때문에 토큰이 필요 없는 메서드가 몇 가지 있습니다. `auth.v1.Auth`의 `Login`과 `SetInitialPassphrase`, `scuridplatformagentapi.v1.ScuridPlatformAgentAPI`의 `GetPlatformDID`가 여기에 해당합니다. 이러한 메서드에 토큰을 보내면 토큰은 그대로 검사됩니다.

토큰으로 할 수 있는 작업은 해당 사용자의 역할에 따라 결정됩니다.

- 각 메서드는 서비스에 대한 읽기, 쓰기, 업데이트 또는 삭제 작업입니다. 역할이 해당 작업을 허용해야 합니다. 그렇지 않으면 호출이 `PERMISSION_DENIED`를 반환합니다. [역할](../app/user_group_mgmt.md)을 참조하세요.
- 연동, 스토리지 구성, 서버 용량과 같은 일부 설정은 관리자만 변경할 수 있습니다.

## 토큰 갱신 { #refresh-a-token }

토큰이 만료되기 전에 `RefreshToken`을 호출하면 다시 로그인하지 않고 새 토큰을 받을 수 있습니다.

1. 현재 토큰을 `RefreshTokenReq.oldToken`에 넣습니다.
2. 다른 호출과 마찬가지로 현재 토큰을 `authorization` 메타데이터로 보냅니다.
3. 이후 호출에는 `RefreshTokenRes.newToken`을 사용합니다.

```python
refreshed = auth.RefreshToken(
    auth_pb2.RefreshTokenReq(oldToken=token),
    metadata=(("authorization", token),),
)
token = refreshed.newToken
```

새 토큰은 갱신 시점부터 전체 수명 동안 유효합니다. 이전 토큰과 동일한 사용자, 역할 및 권한을 가집니다.

아직 유효한 토큰만 갱신할 수 있습니다. 토큰이 만료되었거나 폐기된 경우 `RefreshToken`은 `UNAUTHENTICATED`를 반환하며 다시 로그인해야 합니다. 갱신해도 이전 토큰은 폐기되지 않습니다. 만료되거나 로그아웃할 때까지 유효합니다.

## 로그아웃 { #log-out }

빈 `LogoutReq`와 `authorization` 메타데이터의 토큰으로 `Logout`을 호출합니다. 서버가 해당 토큰을 폐기합니다.

```python
auth.Logout(auth_pb2.LogoutReq(), metadata=(("authorization", token),))
```

폐기된 토큰으로 이후에 호출하면 `UNAUTHENTICATED`가 반환됩니다. `Logout`은 보낸 토큰만 폐기합니다. `RefreshToken`으로 받은 토큰을 포함하여 같은 사용자의 다른 토큰은 계속 유효합니다.

다른 호출을 하지 않고 토큰을 확인하려면 `VerifyToken`을 사용합니다. 유효한 토큰에는 `res: true`를, 만료되었거나 폐기되었거나 알 수 없는 토큰에는 `UNAUTHENTICATED`를 반환합니다.

## 에이전트 인증 { #agent-authentication }

Edge Agent는 비밀번호를 사용하지 않습니다. 에이전트는 자신의 DID의 개인 키로 챌린지에 서명하여 ID를 증명합니다. 이 과정은 에이전트가 대신 수행하므로 직접 구현할 필요가 없습니다.

1. 에이전트가 `user.userDID`에 자신의 DID를 넣고 `request_challenge`를 `true`로 설정하여 `Login`을 호출합니다.
2. 서버가 `challenge`로 응답합니다. 챌린지는 임의의 32바이트 논스, 서버의 플랫폼 DID 및 만료 시각으로 구성됩니다. 챌린지에는 1분 동안 응답할 수 있습니다.
3. 에이전트가 `challenge`에 논스를, `client_nonce`에 자신이 생성한 임의의 32바이트 논스를, `password`에 서명을 넣어 `Login`을 다시 호출합니다. 서명은 두 논스, 서버의 플랫폼 DID 및 에이전트의 DID를 대상으로 합니다.
4. 서버가 에이전트의 DID로 서명을 검증하고 토큰을 반환합니다.

각 챌린지는 한 번만, 그리고 발급받은 DID만 사용할 수 있습니다. 승인된 에이전트만 로그인할 수 있습니다.

에이전트의 토큰은 에이전트가 수행하는 호출에만 유효합니다. 다른 호출에 사용하면 `PERMISSION_DENIED`가 반환됩니다.

v26.1.3.0보다 오래된 에이전트는 이 방식으로 로그인하지 않습니다. 서버는 유예 기간 동안 이러한 에이전트를 수락합니다. [서버 플래그](../server/flags.md)의 **Agents** 섹션을 참조하세요.

**디바이스의 소프트웨어**

에이전트와 함께 실행되는 소프트웨어는 서버에 직접 로그인하지 않습니다. `username`에 디바이스의 DID를 넣어 [에이전트의 로컬 API](index.md#agent-local-api)에서 `GetToken`을 호출합니다. 에이전트가 로그인에 서명하고 토큰을 반환합니다.

## 토큰 만료 { #token-expiry }

| | |
|---|---|
| 수명 | `Login` 또는 `RefreshToken`이 토큰을 발급한 시점부터 8시간 |
| 구성 가능 여부 | 아니요. 수명은 서버에서 고정되어 있습니다 |
| 서버 재시작 후 | 토큰은 만료되거나 취소될 때까지 유효합니다. v26.1.3.0 이전 서버에서는 재시작 전에 발급된 모든 토큰이 무효가 됩니다. 다시 로그인하세요 |
| `Logout` 후 | 토큰이 즉시 폐기됩니다 |

만료되었거나 유효하지 않은 토큰으로 호출하면 `UNAUTHENTICATED`가 반환됩니다. 다시 로그인하여 처리하세요. [오류](errors.md)를 참조하세요.

!!! note
    Scurid App의 **Settings > General**에 있는 **Token Expiry** 필드는 읽기 전용입니다. 서버 토큰의 유효 기간을 변경하지 않습니다.

관리자가 역할의 권한을 변경하면 변경 전에 해당 역할로 발급된 토큰은 더 이상 동작하지 않으며 호출이 `NOT_FOUND`를 반환합니다. 다시 로그인하여 새 권한이 적용된 토큰을 받으세요. 갱신된 토큰은 이전 권한을 유지하므로 갱신으로는 해결되지 않습니다.
