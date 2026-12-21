# API 개요 { #api-overview }

Scurid의 API는 Protocol Buffers로 정의된 gRPC 서비스입니다. Edge Agent는 디바이스의 소프트웨어에 로컬 API를 제공하고, Scurid Server는 App과 에이전트가 사용하는 API를 제공합니다.

소프트웨어가 디바이스에서 실행되고 ID, 서명 또는 데이터 전송 수단이 필요할 때는 에이전트의 로컬 API를 사용합니다. 디바이스 외부에서 에이전트, ID 또는 데이터를 관리하는 도구를 만들 때는 서버 API를 사용합니다.

## 엔드포인트 { #endpoints }

| API | 주소 | 전송 방식 | 인증 |
|---|---|---|---|
| 에이전트 로컬 API | 디바이스의 `localhost:4040` | TLS 없는 gRPC | 없음 |
| 서버 API | `<server host>:443` | gRPC over TLS | `authorization` 메타데이터 키의 토큰. [인증](authentication.md) 참조 |

서버의 TLS 인증서는 Scurid CA가 발급합니다. 이를 검증하려면 클라이언트에 Scurid CA 인증서가 필요합니다. Scurid App의 **Settings > General**에 있는 **Scurid CA certificate** 행에서 다운로드하세요. 서버 인증서에 등록된 호스트 이름 또는 IP 주소로 연결해야 합니다. [서버 구성 파일](../reference/server-config.md)을 참조하세요.

두 API 모두 표준 gRPC 상태 코드를 반환합니다. [오류](errors.md)를 참조하세요.

## 에이전트 로컬 API { #agent-local-api }

Edge Agent는 `localhost:4040`에서 `edgeagentapis.v1.ScuridEdgeAgentAPI`를 제공합니다. 주소와 포트는 `-address` 및 `-port` [에이전트 플래그](../agent/flags.md)로 변경합니다.

| 그룹 | 메서드 |
|---|---|
| ID | `CreateDeviceIdentity`, `GetDeviceIdentity`, `RegisterDeviceIdentity`, `DeleteDeviceDID` |
| 서명 | `SignWithIdentity`, `VerifySignature`, `SignBytePayloadWithIdentity`, `VerifyBytePayloadWithIdentity` |
| 디바이스 데이터 | `SendDeviceData`, `SendDeviceDataWithCustomFields` |
| 파일 | `DownloadFiles`, `UploadFiles` |
| 에이전트 | `GetScuridEdgeAgentVersion`, `GetAgentInfo`, `GetDeviceUsers`, `GetToken` |

로컬 API는 gRPC 서버 리플렉션을 지원하므로 [grpcurl](https://github.com/fullstorydev/grpcurl)과 같은 도구로 살펴볼 수 있습니다.

```shell
# List the services
grpcurl -plaintext localhost:4040 list

# Get the agent version
grpcurl -plaintext localhost:4040 edgeagentapis.v1.ScuridEdgeAgentAPI/GetScuridEdgeAgentVersion
```

모든 메시지와 필드는 [Scurid Edge Agent 레퍼런스](grpc/edgeAgent.md)를 참조하세요. 마이크로컨트롤러는 로컬 API 대신 [MicroScurid-C SDK](grpc/microscurid.md)를 사용합니다.

!!! warning
    로컬 API에는 인증이 없습니다. 포트에 접근할 수 있는 모든 프로세스가 디바이스의 ID를 사용할 수 있습니다. `localhost`에서만 수신하도록 유지하세요.

## 서버 API { #server-api }

Scurid Server는 포트 443에서 gRPC 서비스를 제공합니다.

| 서비스 | 용도 | 레퍼런스 |
|---|---|---|
| `auth.v1.Auth` | 로그인, 토큰 갱신, 검증 및 폐기 | [Auth](grpc/auth.md) |
| `scuridplatformagentapi.v1.ScuridPlatformAgentAPI` | ID, 디바이스 등록 및 파일 전송 | [Platform API](grpc/platformapi.md) |
| `platform.v2.Platform` | 에이전트 및 에이전트 구성 | [Platform API v2](grpc/platformapiv2.md) |
| `platform.v2.Subsystems` | 사용자, 로그, 연동 및 기타 서버 설정 | [Platform API v2](grpc/platformapiv2.md) |
| `platformInternal.AgentManagement` 및 관련 서비스 | Edge Agent가 서버에 보내는 호출 | [Platform Internal](grpc/platform-internals.md) |

이 서비스들이 공유하는 메시지 유형은 [Device Context](grpc/deviceContext.md), [Device Data](grpc/deviceData.md), [Logs](grpc/logapi.md), [Certificate](grpc/certificate.md), [Integration](grpc/integration.md) 및 [Signature](grpc/signature.md)에 설명되어 있습니다.

로그인, 그리고 새 사용자나 디바이스가 토큰을 받기 전에 수행하는 호출을 제외한 모든 호출에는 토큰이 필요합니다. 토큰으로 할 수 있는 작업은 토큰이 속한 사용자의 [역할](../app/user_group_mgmt.md)에 따라 달라집니다.

디바이스 데이터는 같은 포트에서 MQTT로도 받을 수 있습니다. [MQTT로 데이터 수신](../data/mqtt/index.md)을 참조하세요.

## 클라이언트 라이브러리 { #client-libraries }

!!! note "초안"
    이 섹션은 작성 중입니다.

## 버전 관리 { #versioning }

API의 버전은 Protocol Buffers 패키지 이름의 일부입니다. 예: `auth.v1` 또는 `platform.v2`. 클라이언트가 호출하는 전체 메서드 이름에 버전이 포함됩니다: `/auth.v1.Auth/Login`.

Platform API의 두 버전인 `scuridplatformagentapi.v1`과 `platform.v2`는 동시에 제공됩니다.

v26.1.3.0 이상의 Edge Agent는 호출과 함께 자신의 버전을 서버에 보냅니다. 이전 에이전트는 세션 토큰을 보내지 않으며 제한된 유예 기간 동안에만 수락됩니다. `-agent-require-tokens` 및 `-agent-token-deadline` [서버 플래그](../server/flags.md)를 참조하세요.
