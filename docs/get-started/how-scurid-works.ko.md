# Scurid 작동 방식 { #how-scurid-works }

Scurid는 모든 디바이스에 탈중앙화 식별자(DID)를 부여하고, 이 ID를 사용하여 디바이스를 승인하고 데이터에 서명하며 디바이스에 대한 액세스를 제어합니다. 이 페이지에서는 구성 요소와 구성 요소 간의 통신 방식을 소개합니다.

## 구성 요소 { #components }

| 구성 요소 | 실행 위치 | 역할 |
|---|---|---|
| Scurid Edge Agent | 각 디바이스 | 디바이스의 ID를 생성하고 저장하며, 디바이스 소프트웨어에 로컬 API를 제공하고, 디바이스를 서버와 동기화된 상태로 유지합니다. |
| Scurid Server | 자체 인프라 또는 Scurid가 호스팅하는 환경 | ID와 그 상태를 기록하고, 디바이스 데이터를 수신하며, App과 에이전트에 서비스를 제공합니다. |
| Scurid App | 컴퓨터(macOS, Linux, Windows) 또는 iPhone 및 iPad | 디바이스를 승인 및 폐기하고, 사용자와 조직을 관리하며, 디바이스 데이터가 전달될 위치를 구성합니다. |

Edge Agent를 실행할 수 없는 마이크로컨트롤러의 경우 [MicroScurid-C SDK](../microscurid/gettingStartedMicroscurid.md)가 ID 기능을 C 라이브러리로 제공합니다.

## Scurid Edge Agent { #scurid-edge-agent }

Edge Agent는 디바이스에서 실행되는 단일 바이너리입니다. 처음 시작하면 자체 ID를 생성하여 스토어 디렉터리에 저장하고 서버에 등록을 요청합니다. 이후 시작할 때는 저장된 ID를 다시 사용합니다.

디바이스 소프트웨어는 로컬 gRPC API를 통해 에이전트와 통신하며, 기본 주소는 `localhost:4040`입니다. 이 API를 통해 디바이스 ID를 생성하고, 서버에 등록하고, 데이터를 전송할 수 있습니다. [Edge Agent API](../api/grpc/edgeAgent.md)를 참조하세요.

설치 방법은 [Edge Agent 설치](../devices/install-edge-agent.md)를 참조하세요.

## Scurid Server { #scurid-server }

Scurid Server는 에이전트와 ID의 중앙 기록입니다. 각 ID의 상태를 유지하고, 승인 결정을 적용하며, 에이전트로부터 데이터와 로그를 수신하고, 구성한 대상으로 데이터를 전달합니다.

각 서버 인스턴스는 단일 테넌트입니다. 직접 실행하거나 Scurid가 호스팅하도록 할 수 있습니다. [배포 옵션](../deployment-options.md)을 참조하세요.

## Scurid App { #scurid-app }

Scurid App은 디바이스에 대한 결정을 내리는 곳입니다. App에서 다음 작업을 수행합니다.

- 대기 중인 에이전트와 ID를 검토하고 승인, 거부 또는 폐기
- 에이전트를 조직으로 그룹화하고 어떤 사용자가 어떤 디바이스에 접근할 수 있는지 제어
- 각 에이전트의 데이터가 저장될 위치 선택
- SSH 세션 열기, 파일 전송 및 로그 확인

App은 한 번에 하나의 서버에 연결됩니다. [App을 서버에 연결](../app/update_app_startup_config.md)을 참조하세요. App은 iPhone 및 iPad용 베타 버전으로도 제공됩니다. [iPhone 및 iPad에서 App 사용](mobile-app.md)을 참조하세요.

## 디바이스가 신뢰를 얻는 과정 { #how-a-device-becomes-trusted }

디바이스는 두 단계에 걸쳐 신뢰를 얻습니다. 먼저 에이전트가, 그다음 에이전트가 생성하는 각 ID가 신뢰를 얻습니다.

1. 디바이스에서 Edge Agent를 시작하고 `-spaaddr`로 서버를 지정합니다.
2. 에이전트가 `did:scurid:0xe8051e21cBaD5E4BdcaA86D20d06DF2667E098b0`와 같은 DID인 자체 ID를 생성하고, 디바이스에 대한 세부 정보와 함께 서버로 등록 요청을 보냅니다.
3. 에이전트가 App의 **Agents** 아래 **Pending** 목록에 나타납니다.
4. 에이전트를 검토하고 **Approve**를 클릭합니다. 에이전트는 다음번 체크인 시 승인 사실을 알게 됩니다. 체크인 주기는 `-syncrate` 플래그로 설정합니다.
5. 디바이스 소프트웨어가 에이전트에 디바이스 ID를 생성하고 등록하도록 요청합니다. ID가 **Identities** 아래 **Pending** 목록에 나타납니다.
6. ID를 직접 승인하거나, **Settings > Identity**에서 **Auto Approve**가 켜져 있으면 서버가 대신 승인합니다.

에이전트나 ID를 폐기하여 언제든지 신뢰를 철회할 수 있습니다. [디바이스 승인, 폐기 및 재검증](../devices/approve-devices.md) 및 [ID 수명 주기](../devices/identity-lifecycle.md)를 참조하세요.

## 데이터 이동 방식 { #how-data-moves }

1. 디바이스 소프트웨어가 로컬 API를 통해 Edge Agent로 데이터를 보냅니다.
2. 에이전트가 자체 ID로 데이터에 서명하여 서버로 보냅니다.
3. 서버가 서명을 확인하고 해당 에이전트에 대해 선택한 대상(데이터베이스 또는 MQTT 구독자)으로 데이터를 전달합니다.

각 단계에 대한 자세한 내용은 [데이터](../data/index.md)를 참조하세요.

## 포트 및 프로토콜 { #ports-and-protocols }

연결은 디바이스 또는 App에서 서버 방향으로 열립니다. 에이전트의 로컬 API는 `-address` 플래그를 변경하지 않는 한 `localhost`에서 수신 대기합니다.

| 기본 포트 | 프로토콜 | 연결을 여는 쪽 | 용도 |
|---|---|---|---|
| `443` | gRPC over TLS | Edge Agent, App | 등록, 동기화, 데이터 및 App 작업. |
| `8883` | MQTT over TLS | 승인된 이후의 Edge Agent | 에이전트와 서버 간에 교환되는 상태 및 이벤트. |
| `2200` | SSH | Edge Agent | App에서 시작하는 원격 액세스 세션. |
| `2201` | SSH | App | 원격 액세스 세션의 App 측 연결. |
| `4040` | gRPC | 디바이스에서 실행되는 디바이스 소프트웨어 | Edge Agent의 로컬 API. |

전체 목록은 [포트](../reference/ports.md)를 참조하세요.

에이전트는 서버의 TLS 인증서를 검증합니다. 인증서에는 `-spaaddr`에 전달한 호스트가 명시되어 있어야 합니다.

## 다음 단계 { #next-steps }

- [빠른 시작: 온프레미스](../quickstart/quickstart-on-premise.md) 또는 [빠른 시작: 관리형](../quickstart/quickstart-for-managed.md)
- [Edge Agent 설치](../devices/install-edge-agent.md)
- [디바이스 승인, 폐기 및 재검증](../devices/approve-devices.md)
