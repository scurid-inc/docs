# 데이터 흐름 모니터링 { #monitor-data-flow }

!!! warning "베타"
    v26.1.3 베타 빌드에서 사용할 수 있습니다. 정식 출시 전에 세부 사항이 변경될 수 있습니다.

각 에이전트의 데이터가 서버와 구독자에게 도달하고 있는지, 도달하지 않는다면 어디에서 지연되고 있는지 확인합니다.

데이터 흐름은 대상이 MQTT인 에이전트를 다룹니다. **스트림**은 한 에이전트가 데이터 구조의 한 버전으로 보내는 레코드의 모음입니다. 데이터를 데이터베이스에 저장하는 에이전트는 [저장된 디바이스 데이터 보기](view-device-data.md)를 참조하세요.

## Data flow 열기 { #open-data-flow }

관리자 권한이 필요합니다.

1. **Data > Device Data**를 엽니다.
2. **Data flow** 탭을 선택합니다.
3. 에이전트 하나만 표시하려면 **Agent**에서 해당 에이전트를 선택합니다. 기본값은 **All agents**입니다.

이 화면은 열려 있는 동안 자동으로 새로 고쳐집니다. 상단의 타일은 표시된 스트림을 요약합니다.

| 타일 | 의미 |
|---|---|
| **Streams** | 스트림 수와 그중 흐름 중, 버퍼링 중, 유휴 상태인 스트림 수입니다. |
| **Need attention** | 조치가 필요한 상태의 스트림입니다. 정체, 아웃박스 가득 참, 거부 중, 지연, 오프라인 또는 만료 임박 상태가 해당합니다. |
| **Stored · 24 h** | 최근 24시간 동안 서버가 저장한 레코드 수와 페이로드 바이트입니다. |
| **Waiting on agents** | 에이전트의 아웃박스에 있으며 서버가 아직 확인하지 않은 레코드입니다. |

## 스트림 상태 { #stream-states }

**Streams** 목록의 각 스트림에는 하나의 상태가 있습니다. 여러 상태가 해당하면 App은 이 표에서 가장 먼저 나오는 상태를 표시합니다.

| 상태 | 의미 | 조치 |
|---|---|---|
| **Outbox full** | 에이전트의 아웃박스가 95% 이상 찼습니다. 에이전트가 디바이스의 새 데이터를 거부합니다. | 에이전트가 밀린 레코드를 업로드할 수 있도록 서버 연결을 복구합니다. |
| **Stalled at agent** | 레코드가 에이전트에서 대기 중인데 서버가 5분 동안 하나도 확인하지 않았거나, 레코드가 대기 중인 상태에서 에이전트가 보고를 중단했습니다. | 에이전트가 실행 중이고 서버에 연결할 수 있는지 확인합니다. |
| **Rejecting** | 최근 5분 동안 레코드가 거부되었습니다. 서버가 거부했거나(서명, 데이터 구조, 또는 서명이 필수인데 서명되지 않은 경우), 행이 데이터 구조에 맞지 않아 에이전트가 거부한 경우입니다. | 디바이스가 전송하는 내용을 에이전트의 [데이터 구조](schemas.md) 및 **Sign records** 설정과 비교합니다. |
| **Retention at risk** | 구독자의 가장 오래된 대기 레코드가 보존 기간의 80%를 사용했습니다. 구독자가 따라잡지 못하면 읽히지 않은 채 만료됩니다. | 구독자를 다시 온라인 상태로 만들거나, 새 레코드에 대해 [보존 기간을 연장](mqtt/delivery-and-retention.md#set-the-retention-period)합니다. |
| **Subscriber offline** | 구독자의 연결이 끊겼고 레코드가 구독자를 기다리고 있습니다. | 구독자의 MQTT 클라이언트를 다시 연결합니다. |
| **Subscriber lagging** | 연결된 구독자가 5분 넘게 뒤처져 있습니다. | 클라이언트가 메시지를 확인 응답하고 전송 속도를 따라가는지 확인합니다. |
| **Buffering on agent** | 레코드가 에이전트의 아웃박스에서 대기 중이며 업로드가 진행되고 있습니다. | 없습니다. 장애 이후에는 정상적인 상태입니다. |
| **Flowing** | 최근 5분 동안 레코드가 도착했고 위의 어느 상태에도 해당하지 않습니다. | 없습니다. |
| **Idle** | 대기 중인 레코드가 없고 5분 동안 도착한 레코드도 없습니다. | 데이터가 와야 하는 상황이 아니라면 없습니다. |

상태는 서버와 에이전트가 보고하는 내용을 바탕으로 판단됩니다. 에이전트는 약 30초마다 아웃박스 상태를 보고합니다.

## 스트림 상세 { #stream-detail }

스트림을 클릭하면 에이전트에서 각 구독자까지 레코드가 이동하는 과정을 따라갈 수 있습니다. 헤더에는 상태, 해당 상태가 시작된 시점, 그리고 이유가 표시됩니다.

| 타일 | 의미 |
|---|---|
| **Agent** | 에이전트의 아웃박스에서 대기 중인 레코드 수, 가장 오래된 레코드의 경과 시간, 아웃박스 사용률입니다. 아웃박스를 보고하지 않는 에이전트에는 *no report from this agent*가 표시됩니다. |
| **Server** | 최근 5분 동안의 초당 저장 레코드 수, 최근 24시간 동안 저장된 레코드 수, 거부된 레코드 수입니다. |
| **Data log** | 서버가 현재 구독자를 위해 보관 중인 레코드 수, 가장 오래된 레코드의 경과 시간, 보존 기간입니다. |
| **Subscribers** | 이 에이전트의 구독자 수와 그중 최신 상태인 구독자 수, 오프라인인 구독자 수입니다. |

**Subscribers** 카드에는 스트림의 각 구독자가 배지와 함께 나열됩니다.

| 배지 | 의미 |
|---|---|
| **Up to date** | 연결되어 있으며 저장된 모든 레코드를 확인 응답했습니다. |
| **Behind** | 연결되어 있지만 아직 확인 응답하지 않은 레코드가 있습니다. 해당 행에 레코드 수와 가장 오래된 레코드의 만료 시점이 표시됩니다. |
| **Offline** | 연결되어 있지 않습니다. |

각 행에는 구독자가 확인 응답한 가장 높은 `seq`, 전달 속도, 확인 응답이 없어 다시 전송된 레코드 수도 표시됩니다.

**Records stored** 차트는 최근 **2 days**, **7 days** 또는 **30 days** 동안 저장된 레코드를 보여 줍니다. 그 아래에는 최근 24시간의 합계, 즉 저장된 레코드, 거부된 레코드, 두 번 전송된 레코드 수가 표시됩니다. 두 번 전송된 레코드는 에이전트가 재연결 후 다시 업로드한 중복 레코드이며, 서버가 이를 버립니다.

## 구독자 전달 { #subscriber-delivery }

**MQTT delivery** 탭은 같은 데이터를 구독자의 관점에서 보여 줍니다.

1. **Data > Device Data**를 엽니다.
2. **MQTT delivery** 탭을 선택합니다.
3. **Subscriber**에서 구독자를 선택합니다.

헤더에는 구독자의 연결 여부와 인증서 상태가 표시되며, 연결된 구독자의 경우 주소와 MQTT 버전도 표시됩니다.

| 타일 | 의미 |
|---|---|
| **Last delivered** | 구독자가 마지막으로 레코드를 확인 응답한 시점입니다. |
| **Waiting** | 구독자를 위해 저장되었지만 구독자가 아직 확인 응답하지 않은 레코드입니다. |
| **Today** | UTC 자정 이후 확인 응답된 레코드 수와 페이로드 바이트입니다. |
| **Rate** | 최근 5분 동안의 초당 레코드 수입니다. |
| **Skipped** | 먼저 만료되었거나 업로드 시 거부되어 구독자가 받지 못한 레코드 수이며, 서버가 시작된 이후부터 집계됩니다. |

**Recent data**에는 구독자의 에이전트가 보낸 최신 레코드가 최신순으로 나열됩니다. 각 레코드에는 캡처 시간, 에이전트, 데이터 구조, `seq`, 페이로드가 두 개의 배지와 함께 표시됩니다.

| 배지 | 의미 |
|---|---|
| **Verified**, **Unsigned** 또는 **Signature invalid** | 레코드의 서명을 검사한 결과입니다. |
| **Delivered** 또는 **Waiting** | 구독자가 레코드를 확인 응답했는지 여부입니다. |

레코드를 클릭하면 전체 페이로드와 토픽을 볼 수 있습니다.

## 한 에이전트의 전달 { #one-agents-delivery }

데이터 대상이 MQTT인 에이전트의 경우, 에이전트의 **Overview** 탭에서 디바이스에서 각 구독자까지 레코드가 이동하는 과정을 볼 수 있습니다. 이 탭에서는 구독자를 **Customer systems**라고 부릅니다.

1. **Devices > Agents**를 열고 에이전트를 선택합니다.
2. **Overview** 탭을 선택합니다.

탭은 열려 있는 동안 10초마다 새로 고쳐집니다. 다음 세 가지 보기 중 하나를 표시합니다.

| 제목 | 표시되는 경우 | 표시 내용 |
|---|---|---|
| **Data is flowing.** 또는 **Online, no new data.** | 에이전트가 온라인입니다. 서버가 최근 1분 안에 해당 에이전트의 레코드를 저장했거나, 에이전트가 최근 90초 안에 아웃박스를 보고했습니다. | **Now**(초당 저장된 레코드 수), **Delivered today**, **Waiting**(에이전트와 서버에 있는 레코드의 합계). 그 아래에 에이전트에서 서버를 거쳐 각 구독자에 이르는 경로, **Streams** 목록, **Stored · last 24 hours**. |
| *N* **records not yet delivered.** | 에이전트가 오프라인이고 에이전트나 서버에 레코드가 대기 중입니다. | **On the device**와 **On the server**(각 위치에서 대기 중인 레코드), **Expires**(첫 번째 대기 레코드가 만료될 때까지 남은 시간). 그 아래에 에이전트와 각 구독자별로 레코드가 대기 중인 위치. |
| **All caught up.** | 에이전트가 오프라인이고 대기 중인 레코드가 없습니다. | **Stored · last 24 hours**, **Last record stored**, **Customer systems**, **Kept for customers**(보존 기간). |

두 오프라인 보기에는 유실된(**lost**) 레코드 수도 표시됩니다. 레코드는 서버가 확인하기 전에 에이전트가 버렸을 때, 아웃박스가 가득 차서 에이전트가 거부했을 때, 또는 먼저 만료되었거나 업로드 시 서버가 거부하여 구독자가 더 이상 받을 수 없을 때 유실됩니다.

## 경고 { #alerts }

서버는 스트림이 다음 조건 중 하나에 들어가면 경고를 발생시키고, 조건이 끝나면 경고를 해제합니다. 각 변경 사항은 Scurid App에 알림으로 한 번 표시되며, 출처는 **Device Data**입니다.

| 알림 | 발생 조건 | 해제 시 알림 |
|---|---|---|
| *Agent* stopped uploading | 레코드가 에이전트에서 대기 중인데 5분 동안 하나도 확인되지 않았습니다. | *Agent* is uploading again |
| *Agent* data refused | 레코드가 거부되고 있습니다. | *Agent* data accepted again |
| *Agent* outbox nearly full | 에이전트의 아웃박스가 80% 이상 찼습니다. | *Agent* outbox has room again |
| *Subscriber* is behind on *agent* | 연결된 구독자가 5분 넘게 뒤처져 있습니다. | *Subscriber* caught up on *agent* |
| *Agent* records expire unread | 구독자의 가장 오래된 대기 레코드가 보존 기간의 80%를 사용했습니다. | *Agent* records no longer at risk |

연결이 끊긴 구독자는 화면에 **Subscriber offline**으로 표시되지만 그 자체로는 알림을 발생시키지 않습니다. 구독자가 계속 돌아오지 않으면 데이터가 손실되기 전에 *records expire unread* 알림을 받게 됩니다.

[알림](../operations/notifications.md)을 참조하세요.

## Prometheus 메트릭 { #prometheus-metrics }

서버는 `/metrics` 엔드포인트에서 다음 메트릭을 노출합니다. 스크레이핑 방법은 [서버 메트릭](../monitoring.md)을 참조하세요.

| 메트릭 | 유형 | 레이블 | 설명 |
|---|---|---|---|
| `scurid_data_ingest_records_total` | Counter | `result` | 에이전트가 업로드한 레코드 수를 결과별로 집계합니다. `stored` 또는 거부된 이유(`invalid`, `signature`, `schema`, `unsigned`, `duplicate`)로 구분됩니다. |
| `scurid_data_ingest_bytes_total` | Counter | | 저장된 레코드의 페이로드 바이트입니다. |
| `scurid_data_delivered_records_total` | Counter | | MQTT 구독자가 확인 응답한 레코드 수입니다. |
| `scurid_data_delivered_bytes_total` | Counter | | MQTT 구독자가 확인 응답한 레코드의 페이로드 바이트입니다. |
| `scurid_data_streams` | Gauge | `state` | 흐름 상태별 스트림 수입니다. 예: `FLOW_STATE_FLOWING`. |
| `scurid_data_agent_outbox_pending_records` | Gauge | | 마지막으로 보고된, 에이전트의 아웃박스에서 대기 중인 레코드 수입니다. |
| `scurid_data_subscriber_lag_records` | Gauge | `subscriber` | 저장되었지만 아직 확인 응답되지 않은 레코드 수이며, 구독자 ID별로 집계됩니다. |
| `scurid_data_stage_seconds` | Histogram | `stage` | 서버에서 단계별로 소요된 시간입니다. 단계는 `signature`, `schema`, `commit`, `send`입니다. |

유용한 경고 조건:

- `scurid_data_streams{state="FLOW_STATE_STALLED_AT_AGENT"} > 0`
- `scurid_data_streams{state="FLOW_STATE_RETENTION_AT_RISK"} > 0`
- 특정 구독자의 `scurid_data_subscriber_lag_records`가 시간이 지남에 따라 증가
