# 디바이스에서 데이터 전송 { #send-data-from-a-device }

Edge Agent의 로컬 API를 호출하여 디바이스 데이터를 전송합니다. 에이전트는 데이터에 서명한 후 Scurid Server로 전달하고, 서버는 이를 데이터베이스에 저장하거나 MQTT 구독자에게 전달합니다.

## 시작하기 전에 { #before-you-begin }

- 디바이스에 [Edge Agent를 설치](../devices/install-edge-agent.md)하고 [승인](../devices/approve-devices.md)합니다.
- 디바이스가 전송하는 데이터에 대한 [데이터 구조를 정의](schemas.md)합니다.
- [에이전트의 데이터 대상을 선택](storage-destinations.md)합니다.
- Scurid App에서 해당 에이전트에 표시되는 에이전트의 DID를 준비합니다.

애플리케이션은 디바이스 자체에서 gRPC를 통해 에이전트와 통신합니다. 기본적으로 에이전트는 `localhost:4040`에서 수신 대기합니다. `-address` 및 `-port` [에이전트 플래그](../agent/flags.md)로 이를 변경할 수 있습니다.

## 레코드 전송 { #send-a-record }

`ScuridEdgeAgentAPI` 서비스의 `SendDeviceDataWithCustomFields`를 호출합니다. `data`의 각 항목은 하나의 행이며, 문자열로 전송되는 JSON 객체입니다.

| 필드 | 설명 |
|---|---|
| `agentDID` | 이 디바이스에 있는 에이전트의 DID. |
| `data` | 하나 이상의 행. 각 행은 문자열에 담긴 JSON 객체입니다. |
| `influxData` | InfluxDB 대상 전용: `data` 대신 `tags`와 `fields`를 사용합니다. |

다음 예제는 [grpcurl](https://github.com/fullstorydev/grpcurl)로 행 하나를 전송합니다.

```shell
grpcurl -plaintext -d '{
  "agentDID": "did:scurid:0x0000000000000000000000000000000000000000",
  "data": ["{\"temperature\": 21.5, \"status\": \"ok\"}"]
}' localhost:4040 edgeagentapis.v1.ScuridEdgeAgentAPI/SendDeviceDataWithCustomFields
```

호출이 성공하면 다음을 반환합니다.

```json
{
  "result": true
}
```

자체 코드에서 API를 호출하려면 [Edge Agent API](../api/grpc/edgeAgent.md) 정의에서 클라이언트를 생성하세요.

### 행 규칙 { #rules-for-a-row }

행은 에이전트의 [데이터 구조](schemas.md)에 맞아야 합니다.

- 하나의 JSON 객체여야 합니다.
- `agent_did`, `agent_timestamp`, `agent_signature`, `agent_raw_data`를 포함해서는 안 됩니다. 이 필드는 Scurid가 설정합니다.
- 타입 지정 구조의 경우 구조에 정의된 필드만 포함할 수 있으며, 각 값은 해당 필드의 타입에 맞아야 합니다. 필드는 생략할 수 있으며 `null`은 모든 타입에 맞습니다. 중첩된 객체와 배열은 지원되지 않습니다.
- 자유 형식 구조의 경우 네 개의 예약 필드를 포함하지 않는 모든 JSON 객체가 허용됩니다.

### InfluxDB로 전송 { #send-to-influxdb }

데이터를 InfluxDB에 저장하는 에이전트의 경우 `data` 대신 `influxData`를 전송합니다. 태그는 문자열입니다. 필드 값은 `intValue`, `doubleValue`, `stringValue`, `boolValue` 중 하나입니다.

```shell
grpcurl -plaintext -d '{
  "agentDID": "did:scurid:0x0000000000000000000000000000000000000000",
  "influxData": {
    "tags": {"line": "a1"},
    "fields": {"temperature": {"doubleValue": 21.5}}
  }
}' localhost:4040 edgeagentapis.v1.ScuridEdgeAgentAPI/SendDeviceDataWithCustomFields
```

## 에이전트의 데이터 처리 방식 { #what-the-agent-does-with-it }

이후의 동작은 에이전트의 대상에 따라 달라집니다.

| 대상 | 에이전트의 동작 | 호출이 반환되는 시점 |
|---|---|---|
| SQL 또는 NoSQL 데이터베이스 | 에이전트의 ID 키로 각 행에 서명하여 서버로 전송합니다. 서버가 이를 데이터베이스에 저장합니다. | 서버가 응답한 후. |
| MQTT | 각 행을 데이터 구조와 대조하여 검사하고, 시퀀스 번호와 캡처 시간이 포함된 [데이터 레코드](mqtt/message-format.md)를 만들어 서명한 다음 디바이스 디스크의 아웃박스에 기록합니다. 그런 다음 레코드를 업로드하고, 서버가 저장을 확인하면 각 레코드를 제거합니다. | 행이 디스크에 기록되는 즉시. |

MQTT의 경우 한 번의 호출은 모든 행을 저장하거나 하나도 저장하지 않습니다.

## 디바이스가 오프라인일 때 { #when-the-device-is-offline }

**MQTT 대상.** 에이전트는 계속 데이터를 받습니다. 레코드는 디스크의 아웃박스에서 대기하며 에이전트나 디바이스가 재시작되어도 유지됩니다. 연결이 복구되면 에이전트가 레코드를 순서대로 업로드하고, 서버는 이미 가지고 있는 레코드를 버립니다.

대상을 MQTT로 설정한 후 에이전트가 서버에 한 번은 연결했어야 합니다. 에이전트는 서버에서 데이터 구조를 받아 오프라인에서 사용할 수 있도록 보관합니다.

**데이터베이스 대상.** 아웃박스가 없습니다. 에이전트가 서버에 연결할 수 없으면 호출이 실패하며, 애플리케이션이 해당 행을 다시 전송해야 합니다.

## 아웃박스가 가득 찼을 때 { #when-the-outbox-is-full }

아웃박스는 데이터 구조 버전별로 최대 256 MiB를 보관합니다. 호출의 데이터가 들어갈 공간이 없으면 에이전트는 해당 호출의 데이터를 전혀 저장하지 않고 오류를 반환합니다.

| gRPC 상태 | 의미 | 조치 |
|---|---|---|
| `RESOURCE_EXHAUSTED` | 아웃박스가 가득 찼습니다. | 데이터를 보관해 두었다가 에이전트가 밀린 레코드를 업로드한 후 다시 시도합니다. |
| `INVALID_ARGUMENT` | 행이 데이터 구조에 맞지 않습니다. 메시지에 해당 행과 필드가 명시됩니다. | 행을 수정하거나, 구조의 [새 버전을 저장](schemas.md#edit-fields-and-save-a-new-version)하여 에이전트에 할당합니다. |

에이전트의 아웃박스가 얼마나 찼는지는 [데이터 흐름 모니터링](monitor-data-flow.md)에서 확인할 수 있습니다.

## 참고 항목 { #see-also }

- [데이터 구조 정의](schemas.md)
- [디바이스 데이터 대상 선택](storage-destinations.md)
- [MQTT로 디바이스 데이터 수신](mqtt/index.md)
- [Edge Agent API 레퍼런스](../api/grpc/edgeAgent.md)
