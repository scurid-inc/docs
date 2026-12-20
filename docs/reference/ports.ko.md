# 포트 { #ports }

Scurid Server와 Edge Agent가 사용하는 네트워크 포트입니다.

모든 연결은 Scurid Server 방향으로 열립니다. 서버는 에이전트나 Scurid App으로 연결을 열지 않으므로 디바이스에는 인바운드 포트가 필요하지 않습니다.

## 서버 { #server }

### 인바운드 { #inbound }

| 포트 | 프로토콜 | 출발지 | 용도 | 설정 방법 |
|---|---|---|---|---|
| 443 | TCP, TLS | Edge Agent, Scurid App, API 클라이언트, MQTT 구독자 | gRPC API, 그리고 같은 포트의 MQTT. [포트 443](#port-443) 참조 | 고정 |
| 8883 | TCP, MQTT over TLS | Edge Agent, Scurid App | SSH 세션 상태, ID 상태 등의 실시간 이벤트 | `-mqtt-listen` |
| 2200 | TCP, SSH | Edge Agent | [디바이스에 SSH 연결](../app/ssh.md)을 위한 에이전트의 리버스 SSH 연결 | `-sshport` |
| 2201 | TCP, SSH | Scurid App | App에서 디바이스로의 SSH 세션 | `-multiplexport` |
| 8888 | TCP, TLS | MicroScurid 디바이스 | 마이크로컨트롤러용 ID 등록 및 검증 | `-tcp` |
| 8081 | TCP, HTTP | Prometheus | `/metrics`의 [서버 메트릭](../monitoring.md). 기본적으로 `localhost`에서 수신 대기 | [구성 파일](server-config.md)의 `Monitoring` |
| 직접 선택. 예: 8322 | TCP, RTSPS | Scurid App, 비디오 클라이언트 | TLS를 통한 비디오 재생. 기본적으로 꺼져 있음 | `-video-rtsps-listen` |
| 직접 선택. 예: 8554 | TCP, RTSP | 비디오 클라이언트 | 암호화 없는 비디오 재생. 기본적으로 꺼져 있음 | `-video-rtsp-listen` |

플래그는 [서버 플래그](../server/flags.md)에 설명되어 있습니다.

서버는 다음 포트에서도 수신 대기합니다. 서버 호스트 외부에서는 이 포트가 필요하지 않습니다. 방화벽에서 차단하세요.

| 포트 | 프로토콜 | 참고 |
|---|---|---|
| 8080 | TCP, HTTP | 내부 진단. 인증 없음 |
| 8443 | TCP, HTTPS | 내부 진단 |
| 운영 체제가 할당 | TCP, SSH | SSH 연결이 있는 에이전트마다 포트 하나. App은 대신 포트 2201을 통해 에이전트에 접근합니다 |

### 포트 443 { #port-443 }

포트 443은 TLS 연결을 받아 클라이언트가 제시하는 ALPN 프로토콜에 따라 각 연결을 라우팅합니다.

| ALPN | 라우팅 대상 | 클라이언트 |
|---|---|---|
| `h2` | gRPC API | Scurid App, Edge Agent, 사용자의 API 클라이언트 |
| `mqtt` | 디바이스 데이터용 MQTT 브로커. 클라이언트 인증서가 필요합니다 | 사용자의 MQTT 구독자. [MQTT 클라이언트 연결](../data/mqtt/connect-client.md) 참조 |
| `scurid-events` | 실시간 이벤트용 MQTT 브로커 | Scurid 구성 요소 |

ALPN을 제시하지 않는 클라이언트는 처음 전송하는 바이트에 따라 라우팅됩니다. HTTP/2 연결은 gRPC로, MQTT `CONNECT` 패킷은 디바이스 데이터 브로커로 전달됩니다. 최소 버전은 TLS 1.2입니다.

### 아웃바운드 { #outbound }

| 목적지 | 포트 | 용도 |
|---|---|---|
| Scurid SSI 서비스(`-scuridservice`) | 443 | ID 등록 및 서버의 TLS 인증서 |
| 직접 구성한 시스템 | 구성에 따름 | [hawkBit](../integrate/hawkbit.md) 및 [ThingWorx](../integration/integration-thingworx.md) 등의 연동, 데이터베이스, 비디오를 게시하는 RTSP 대상 |

## Edge Agent { #edge-agent }

### 아웃바운드 { #outbound_1 }

| 목적지 | 포트 | 프로토콜 | 용도 |
|---|---|---|---|
| Scurid Server | 443 | TCP, TLS (gRPC) | 등록, 로그인, 구성 동기화, 디바이스 데이터, 파일 및 로그. `-spaaddr`로 설정 |
| Scurid Server | 8883 | TCP, MQTT over TLS | 서버의 실시간 이벤트 |
| Scurid Server | 2200 | TCP, SSH | SSH 세션이 요청될 때 열리는 리버스 SSH 연결. `-sshport`로 설정 |
| IP 카메라 | 구성에 따름 | TCP, RTSP 또는 RTSPS | [카메라가 연결된](../video/camera-setup.md) 경우의 비디오 캡처 |

### 로컬 { #local }

| 주소 | 프로토콜 | 용도 |
|---|---|---|
| `localhost:4040` | gRPC, TLS 없음 | 디바이스의 소프트웨어를 위한 에이전트의 로컬 API. `-address` 및 `-port`로 설정 |
| `localhost:22` | SSH | 디바이스 자체의 SSH 서버. 에이전트가 SSH 세션을 이곳으로 전달합니다. `-localssh`로 설정 |

로컬 API에는 인증이 없습니다. 포트에 접근할 수 있는 모든 호스트를 신뢰할 수 있는 경우가 아니라면 `-address`를 `localhost`로 유지하세요.

에이전트는 네트워크로부터의 인바운드 포트가 필요하지 않습니다.

플래그는 [에이전트 플래그](../agent/flags.md)에 설명되어 있습니다.

## 방화벽 체크리스트 { #firewall-checklist }

**Scurid Server 앞단**

- 에이전트, App 사용자, API 클라이언트, MQTT 구독자로부터의 인바운드 TCP 443을 허용합니다.
- 에이전트와 App 사용자로부터의 인바운드 TCP 8883을 허용합니다.
- 디바이스에 SSH를 사용하는 경우 에이전트로부터의 인바운드 TCP 2200을 허용합니다.
- 디바이스에 SSH를 사용하는 경우 App 사용자로부터의 인바운드 TCP 2201을 허용합니다.
- MicroScurid 디바이스를 사용하는 경우 해당 디바이스로부터의 인바운드 TCP 8888을 허용합니다.
- 비디오 재생을 활성화한 경우 App 사용자와 비디오 클라이언트로부터 RTSPS 포트로의 인바운드 트래픽을 허용합니다.
- 메트릭 포트는 Prometheus 서버에서만 허용합니다.
- 인바운드 TCP 8080 및 8443을 차단합니다.
- 그 밖의 모든 인바운드 포트를 차단합니다.
- Scurid SSI 서비스로의 아웃바운드 TCP 443을 허용합니다.

**디바이스 네트워크**

- Scurid Server로의 아웃바운드 TCP 443 및 8883을 허용합니다.
- 디바이스에 SSH를 사용하는 경우 Scurid Server로의 아웃바운드 TCP 2200을 허용합니다.
- 인바운드 규칙은 필요하지 않습니다.

**App 사용자의 네트워크**

- Scurid Server로의 아웃바운드 TCP 443 및 8883을 허용합니다.
- 디바이스에 SSH를 사용하는 경우 Scurid Server로의 아웃바운드 TCP 2201을 허용합니다.
- 비디오 재생을 활성화한 경우 RTSPS 포트로의 아웃바운드 트래픽을 허용합니다.

서버가 컨테이너에서 실행되는 경우 같은 포트를 게시하세요. 예: `-p 443:443 -p 8883:8883 -p 2200:2200 -p 2201:2201`.
