# MQTT 토픽 { #mqtt-topics }

!!! warning "베타"
    v26.1.3 베타 빌드에서 사용할 수 있습니다. 정식 출시 전에 세부 사항이 변경될 수 있습니다.

고객 데이터 전달을 위한 토픽 구조입니다. 연결 및 구독 방법은 [MQTT 클라이언트 연결](../data/mqtt/connect-client.md)을 참조하세요.

## 고객 데이터 토픽 { #customer-data-topics }

모든 레코드는 다음 구조의 토픽에 게시됩니다.

```
scurid/v1/data/<organization>/<agent DID>/<schema alias>/<schema version>
```

예:

```
scurid/v1/data/acme/did:scurid:0x2c7536E3605D9C16a7a3D7b1898e529396a65c23/ur_demo_jan_2025/1
```

하나의 토픽은 하나의 스트림, 즉 한 에이전트가 데이터 구조의 한 버전으로 보내는 레코드를 `seq` 순서대로 전달합니다.

## 토픽 세그먼트 { #topic-segments }

| 세그먼트 | 값 |
|---|---|
| `scurid/v1/data` | 고정 접두사. |
| `<organization>` | 구독자의 조직. 어느 조직에도 속하지 않는 에이전트의 경우 `_`. |
| `<agent DID>` | 레코드를 생성한 에이전트의 DID. 예: `did:scurid:0x…`. |
| `<schema alias>` | 레코드가 따르는 데이터 구조의 이름. |
| `<schema version>` | 해당 데이터 구조의 버전(숫자). |

DID 또는 스키마 별칭에 `/`, `+`, `#`가 포함되어 있으면 토픽에서는 각 문자가 `_`로 대체됩니다. 레코드 자체에는 변경되지 않은 값이 담깁니다.

## 와일드카드 { #wildcards }

구독자는 자신의 조직 안에서만 구독할 수 있습니다. 필터는 `scurid/v1/data/<organization>/`으로 시작하고 최소 한 수준을 더 지정해야 합니다.

| 필터 | 수신 대상 |
|---|---|
| `scurid/v1/data/<organization>/#` | 구독자가 수신하도록 허용된 모든 레코드. |
| `scurid/v1/data/<organization>/<agent DID>/#` | 한 에이전트의 모든 스트림. |
| `scurid/v1/data/<organization>/+/<schema alias>/#` | 모든 에이전트, 모든 버전의 한 데이터 구조. |
| `scurid/v1/data/<organization>/<agent DID>/<schema alias>/<schema version>` | 하나의 스트림. |

다음 필터는 거부됩니다.

| 필터 | 이유 |
|---|---|
| `#` | 조직 밖까지 포함합니다. |
| `scurid/v1/data/#` | 다른 조직까지 포함합니다. |
| `scurid/v1/data/<organization>` | 조직 아래의 수준을 지정하지 않습니다. |
| `scurid/v1/data/<another organization>/#` | 다른 조직에 속합니다. |
| `$share/<group>/…` | 공유 구독은 사용할 수 없습니다. |

필터는 구독자에게 할당된 에이전트 중에서만 선택합니다. 조직 아래에서 `#`를 구독해도 관리자가 할당하지 않은 에이전트의 데이터는 전달되지 않습니다.

구독하지 않은 토픽의 레코드는 [보존 기간](../data/mqtt/delivery-and-retention.md) 내에서 서버에 대기합니다.

기타 규칙:

| 규칙 | 값 |
|---|---|
| 게시 | 거부됩니다. 연결은 읽기 전용입니다. |
| 최대 QoS | 1 |
| 보존 메시지(retained) | 사용되지 않습니다. |

## 사용자 속성 { #user-properties }

MQTT 5에서는 각 메시지에 다음 사용자 속성과 콘텐츠 타입이 포함됩니다.

| 속성 | 값 |
|---|---|
| `agent` | 텍스트 형식의 에이전트 DID. |
| `schema` | 스키마 별칭. |
| `schemaVersion` | 스키마 버전. |
| `seq` | 레코드의 시퀀스 번호. |
| `signed` | 레코드에 서명이 있으면 `true`, 그렇지 않으면 `false`. |

| 구독자의 메시지 형식 | 콘텐츠 타입 |
|---|---|
| Protobuf | `application/x-protobuf` |
| JSON | `application/json` |

## 참고 항목 { #see-also }

- [메시지 형식](../data/mqtt/message-format.md)
- [전달 및 보존](../data/mqtt/delivery-and-retention.md)
- [이벤트 카탈로그](events.md): Scurid 구성 요소가 주고받는 내부 이벤트
