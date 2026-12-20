# 이벤트 카탈로그 { #event-catalogue }

!!! warning "베타"
    v26.1.3 베타 빌드에서 사용할 수 있습니다. 정식 출시 전에 세부 사항이 변경될 수 있습니다.

Scurid Server, Edge Agent, Scurid App이 MQTT를 통해 주고받는 이벤트입니다.

!!! warning "내부 인터페이스"
    이 이벤트는 Scurid 구성 요소 내부용입니다. 네트워크 트래픽이나 로그 항목을 이해하는 등의 참고 목적으로 나열되어 있습니다. 연동을 위한 인터페이스가 아닙니다. 사용자의 시스템은 이 브로커에 연결할 수 없으며, 토픽과 페이로드는 릴리스 간에 변경될 수 있습니다. 자체 시스템에서 디바이스 데이터를 수신하려면 [고객 데이터 전달](../data/mqtt/index.md)을 사용하세요.

## 두 가지 MQTT 인터페이스 { #two-mqtt-interfaces }

Scurid Server에는 서로 분리된 두 가지 MQTT 인터페이스가 있습니다.

| | 고객 데이터 전달 | 내부 이벤트 |
|---|---|---|
| 사용 주체 | 사용자의 시스템 | Edge Agent 및 Scurid App |
| 전달 내용 | 디바이스 데이터 레코드 | 제어 및 상태 이벤트 |
| 프로토콜 | TLS 기반 MQTT 3.1.1 또는 5 | TLS 기반 MQTT 5 |
| 포트 | 서버의 기본 포트. 일반적으로 443 | 기본값 8883(`-mqtt-listen`), 그리고 서버의 기본 포트 |
| 인증 | 구독자별로 발급된 클라이언트 인증서 | 로그인 시 에이전트 또는 App 사용자에게 발급된 자격 증명 |
| 토픽 | `scurid/v1/data/…` | `scurid/<tenant>/<domain>/v<N>/…` |
| 문서 | [MQTT로 디바이스 데이터 수신](../data/mqtt/index.md) | 이 페이지 |

## 엔벌로프 { #envelope }

모든 이벤트는 동일한 토픽 구조를 갖습니다.

```
scurid/<tenant>/<domain>/v<N>/<entity>/<event>
```

| 세그먼트 | 값 |
|---|---|
| `<tenant>` | 게시자의 테넌트: 최대 16자의 짧은 소문자 이름. |
| `<domain>`, `v<N>` | 이벤트의 주제와 해당 도메인의 버전. |
| `<entity>` | 이벤트와 관련된 DID. 여기에 포함된 `%`, `/`, `+`, `#`는 퍼센트 인코딩됩니다. |
| `<event>` | 하나 이상의 세그먼트로 된 이벤트 이름. |

MQTT 페이로드는 Protobuf 메시지 형태의 이벤트입니다. 이벤트는 MQTT 5용 CloudEvents 바이너리 모드를 사용하며, 속성은 MQTT 5 속성으로 전달됩니다.

| MQTT 5 속성 | 값 |
|---|---|
| Content Type | `application/protobuf` |
| 사용자 속성 `specversion` | `1.0` |
| 사용자 속성 `id` | 이벤트를 식별하는 ULID. |
| 사용자 속성 `source` | `/s/<tenant>` |
| 사용자 속성 `type` | `com.` 뒤에 전체 Protobuf 메시지 이름이 붙습니다. 예: `com.scurid.events.ssh.v1.SshState`. |

각 이벤트에는 정확히 하나의 게시 역할이 있습니다. 누가 게시하고 구독할 수 있는지는 브로커가 강제합니다.

| 역할 | 접근 가능 범위 |
|---|---|
| 서버 | 모든 테넌트의 모든 이벤트. |
| 에이전트 | 자신의 테넌트에서 자신의 DID에 관한 이벤트만. |
| App | 자신의 테넌트의 이벤트. 서버 이벤트는 관리자에게만 전달됩니다. |

아래 표에서 **보존**은 브로커가 최신 메시지를 보관한다는 의미이며, 따라서 새 구독자는 현재 상태를 즉시 수신합니다.

## 에이전트 이벤트 { #agent-events }

| 이벤트 | 토픽 | 게시자 | 구독자 | QoS | 보존 | 설명 |
|---|---|---|---|---|---|---|
| `agent.v1.RuntimeFlags` | `scurid/{tenant_id}/agent/v1/{agent_did}/runtime-flags` | 에이전트 | 서버 | 1 | 아니요 | 에이전트의 런타임 플래그 스냅샷. 플래그가 변경된 후, 그리고 재연결 시 확인 응답을 받을 때까지 전송됩니다. |
| `agent.v1.RuntimeFlagsAck` | `scurid/{tenant_id}/agent/v1/{agent_did}/runtime-flags/ack` | 서버 | 에이전트 | 1 | 아니요 | 서버가 런타임 플래그 스냅샷을 저장했음을 확인합니다. |
| `agent.v1.RuntimeFlagsState` | `scurid/{tenant_id}/agent/v1/{agent_did}/runtime-flags/state` | 서버 | App | 1 | 예 | 에이전트의 가장 최근에 저장된 런타임 플래그. |

## ID 이벤트 { #identity-events }

| 이벤트 | 토픽 | 게시자 | 구독자 | QoS | 보존 | 설명 |
|---|---|---|---|---|---|---|
| `identity.v1.IdentityPending` | `scurid/{tenant_id}/identity/v1/{did}/pending` | 서버 | App | 1 | 아니요 | 디바이스 또는 에이전트 ID가 승인을 기다리고 있습니다. |
| `identity.v1.IdentityStatus` | `scurid/{tenant_id}/identity/v1/{did}/status` | 서버 | App | 1 | 아니요 | 디바이스 또는 에이전트 ID의 상태가 변경되었거나 해당 레코드가 삭제되었습니다. |

## 교체 이벤트 { #rotation-events }

| 이벤트 | 토픽 | 게시자 | 구독자 | QoS | 보존 | 설명 |
|---|---|---|---|---|---|---|
| `did.v1.RotationPolicy` | `scurid/{tenant_id}/did/v1/{did}/rotation-policy` | 서버 | 에이전트, App | 1 | 예 | 에이전트 ID의 ID 교체 정책. |
| `did.v1.RotationReported` | `scurid/{tenant_id}/did/v1/{did}/rotation-reported` | 에이전트 | 서버 | 1 | 아니요 | 에이전트가 새 ID로의 전환을 완료했습니다. |
| `did.v1.IdentityRotated` | `scurid/{tenant_id}/did/v1/{did}/rotated` | 서버 | App | 1 | 아니요 | 에이전트가 이제 새 ID를 사용합니다. |

## SSH 이벤트 { #ssh-events }

| 이벤트 | 토픽 | 게시자 | 구독자 | QoS | 보존 | 설명 |
|---|---|---|---|---|---|---|
| `ssh.v1.SshState` | `scurid/{tenant_id}/ssh/v1/{agent_did}/state` | 서버 | 에이전트, App | 1 | 예 | 서버가 에이전트에 대해 저장하는 SSH 세션 상태. 에이전트는 이를 기준으로 터널을 시작하거나 중지합니다. |
| `ssh.v1.SshReported` | `scurid/{tenant_id}/ssh/v1/{agent_did}/reported` | 에이전트 | 서버 | 1 | 아니요 | 에이전트가 자신의 SSH 터널 상태를 보고한 내용. |

## 카메라 이벤트 { #camera-events }

| 이벤트 | 토픽 | 게시자 | 구독자 | QoS | 보존 | 설명 |
|---|---|---|---|---|---|---|
| `camera.v1.StreamStarted` | `scurid/{tenant_id}/camera/v1/{agent_did}/stream/started` | 에이전트 | 서버 | 1 | 아니요 | 에이전트가 카메라 중 하나의 스트리밍을 시작했습니다. |
| `camera.v1.StreamEnded` | `scurid/{tenant_id}/camera/v1/{agent_did}/stream/ended` | 에이전트 | 서버 | 1 | 아니요 | 에이전트가 카메라 중 하나의 스트리밍을 중지했으며, 이유가 함께 전달됩니다. |

## 데이터 이벤트 { #data-events }

| 이벤트 | 토픽 | 게시자 | 구독자 | QoS | 보존 | 설명 |
|---|---|---|---|---|---|---|
| `data.v1.FlowAlert` | `scurid/{tenant_id}/data/v1/{agent}/flow-alert` | 서버 | App | 1 | 아니요 | 에이전트의 디바이스 데이터 스트림에 조치가 필요하거나 더 이상 필요하지 않습니다. [데이터 흐름 모니터링](../data/monitor-data-flow.md#alerts)을 참조하세요. |

이 이벤트는 데이터 전달에 관해 보고합니다. 디바이스 데이터 레코드 자체는 이벤트로 전달되지 않으며 [고객 데이터 전달](../data/mqtt/index.md)을 사용합니다.

## 로그 이벤트 { #log-events }

| 이벤트 | 토픽 | 게시자 | 구독자 | QoS | 보존 | 설명 |
|---|---|---|---|---|---|---|
| `logs.v1.AgentlogRequest` | `scurid/{tenant_id}/logs/v1/{did}/agentlog-request` | 서버 | 에이전트 | 1 | 아니요 | 에이전트에 실행 중인 프로세스의 로그 항목을 전송하도록 요청합니다. |

## 서버 이벤트 { #server-events }

서버 이벤트는 관리자만 수신합니다.

| 이벤트 | 토픽 | 게시자 | 구독자 | QoS | 보존 | 설명 |
|---|---|---|---|---|---|---|
| `server.v1.ServerInfo` | `scurid/{tenant_id}/server/v1/{platform}/info` | 서버 | App | 1 | 예 | 서버가 실행되는 컴퓨팅 환경과 서버 버전. |
| `server.v1.ServerTelemetry` | `scurid/{tenant_id}/server/v1/{platform}/telemetry` | 서버 | App | 0 | 예 | 서버의 동작 상태. 10초마다 전송됩니다. |
| `server.v1.ServerAlert` | `scurid/{tenant_id}/server/v1/{platform}/alert` | 서버 | App | 1 | 아니요 | 서버의 임계값을 넘었거나 더 이상 넘지 않습니다. |

## 참고 항목 { #see-also }

- [MQTT 토픽](mqtt-topics.md): 고객 데이터 전달용
- [포트](ports.md)
