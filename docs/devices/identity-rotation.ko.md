# 디바이스 ID 교체 { #rotate-device-identities }

!!! warning "베타"
    v26.1.3 베타 빌드에서 사용할 수 있습니다. 정식 출시 전에 세부 사항이 변경될 수 있습니다.

교체 정책을 설정하여 에이전트가 일정에 따라 ID를 교체하도록 하고, 원래 ID부터 현재 ID까지의 계보를 추적합니다.

## 교체 작동 방식 { #how-rotation-works }

교체 정책은 하나의 에이전트에 속하며 에이전트 자체의 ID에 적용됩니다. 정책이 없는 에이전트는 ID를 그대로 유지하며 교체하지 않습니다.

정책을 저장하면 추가 작업 없이 다음 과정이 진행됩니다.

1. 서버가 정책을 에이전트에 전달합니다. 에이전트는 연결할 때, 그리고 정책을 변경할 때마다 정책을 받습니다.
2. 교체 시작 시점이 되면 에이전트가 새 ID를 생성하고, 대체할 ID를 명시하여 서버에 등록합니다.
3. 서버는 요청이 두 ID를 모두 보유한 주체로부터 온 것인지 확인하고, 대체되는 ID를 비활성화하고 새 ID를 승인합니다.
4. 서버가 정책을 새 ID로 옮기므로, 다음 교체는 이 ID를 기준으로 예약됩니다.
5. 에이전트가 새 ID로 전환하고 다시 시작합니다.

이 과정 내내 에이전트는 **Approved** 목록에 유지됩니다. 새 ID를 직접 승인할 필요가 없습니다.

일정은 현재 ID에 대해 정책이 처음 저장된 시점부터 계산됩니다. 나중에 정책을 수정해도 이 시작점은 바뀌지 않습니다. 교체 후에는 교체 시점부터 일정이 계산됩니다.

정책에 따라 세 가지 날짜가 결정됩니다.

| 날짜 | 시점 | 수행되는 작업 |
|---|---|---|
| 시작 | **Rotate every**에서 **Start rotation before**를 뺀 시점 | 에이전트가 교체를 시작합니다. |
| 기한 | **Rotate every** | ID가 의도한 수명에 도달했습니다. |
| 강제 | **Rotate every**에 **Force rotation after overdue**를 더한 시점 | 아직 교체되지 않았다면 교체가 강제됩니다. |

예를 들어 **Rotate every**를 90일, **Start rotation before**를 7일, **Force rotation after overdue**를 3일로 설정하고 1월 1일에 정책을 저장하면 시작은 3월 25일, 기한은 4월 1일, 강제는 4월 4일이 됩니다.

## 시작하기 전에 { #before-you-begin }

- 정책을 저장하려면 관리자로 로그인해야 합니다.
- 에이전트가 승인되어 있어야 합니다. 정책은 승인된 에이전트에만 전달됩니다.
- 에이전트가 서버의 MQTT 포트(기본값 `8883`)에 접근할 수 있어야 합니다. 정책은 이 연결을 통해 전달됩니다. [포트](../reference/ports.md)를 참조하세요.

## 교체 정책 설정 { #set-a-rotation-policy }

1. **Agents**로 이동하여 에이전트를 엽니다.
2. **General info** 탭을 선택하고 **IDENTITY ROTATION**까지 스크롤합니다.
3. **Rotate every**, **Start rotation before**, **Force rotation after overdue** 및 **Accept replaced identity for**에 일수를 입력합니다.
4. **Algorithm**은 **ECDSA**로 그대로 둡니다.
5. **IDENTITY ROTATION** 제목 옆의 저장 아이콘을 클릭합니다.

App에 "Identity rotation saved"가 표시됩니다. **Next rotation**에 세 가지 날짜가 표시되며(예: `Starts 25/03/2027 · Due 01/04/2027 · Forced 04/04/2027`), 필드 아래에 **Identity lineage** 패널이 나타납니다.

나중에 정책을 변경하면 에이전트는 새 값을 기준으로 교체 기한이 되었는지 즉시 확인합니다.

정책에 대한 모든 변경은 ID 로그에 기록됩니다.

## 정책 필드 { #policy-fields }

모든 기간은 일 단위의 정수입니다.

| 필드 | 의미 | 허용되는 값 |
|---|---|---|
| **Rotate every** | 에이전트가 ID를 교체하기 전까지 ID를 사용하는 기간입니다. | 1 이상 |
| **Start rotation before** | 새 ID가 제때 준비되도록 에이전트가 교체를 얼마나 일찍 시작하는지 지정합니다. | 0 이상이며 **Rotate every**보다 작은 값 |
| **Force rotation after overdue** | 교체가 강제되기 전까지 ID를 기한 이후에도 계속 사용할 수 있는 기간입니다. | 0 이상 |
| **Algorithm** | 다음 교체 시 생성되는 ID의 키 알고리즘입니다. | **ECDSA** |
| **Accept replaced identity for** | 교체 후에도 대체된 ID를 계속 사용할 수 있는 기간입니다. | 0 이상 |
| **Next rotation** | 읽기 전용입니다. 이 ID에 대해 정책이 처음 저장된 시점부터 계산한 시작, 기한 및 강제 날짜입니다. 날짜가 과거이면 교체 기한이 이미 지났음을 의미합니다. 저장된 정책이 없으면 "Not set"이 표시됩니다. | |

App은 필드 옆에 다음 오류를 표시합니다.

| 메시지 | 원인 |
|---|---|
| "At least 1 day" | **Rotate every**가 비어 있거나 0입니다. |
| "Shorter than Rotate every" | **Start rotation before**가 **Rotate every**보다 크거나 같습니다. |
| "Whole days" | 필드가 비어 있거나 정수가 아닙니다. |

"Only an administrator can change identity rotation" 메시지와 함께 저장에 실패하면 관리자 계정으로 로그인하세요.

## ID 계보 보기 { #view-identity-lineage }

**Identity lineage** 패널은 에이전트의 현재 ID가 어디에서 왔으며 언제 교체될지를 보여 줍니다.

1. **Agents**로 이동하여 에이전트를 엽니다.
2. **General info** 탭을 선택하고 **IDENTITY ROTATION** 필드 아래로 스크롤합니다.

패널은 정책이 저장되면 나타납니다. 최대 네 개의 상자가 표시됩니다.

| 상자 | 표시 내용 |
|---|---|
| **POLICY** | 교체 간격, 정책이 저장된 시점 및 저장한 사용자. |
| **ORIGINAL IDENTITY** | 현재 ID가 대체한 ID로, **Deactivated**로 표시되며 교체 시각이 함께 표시됩니다. 교체가 한 번이라도 수행된 후에만 표시됩니다. |
| **CURRENT IDENTITY** | 에이전트가 현재 사용하는 ID로, **Active**로 표시되며 사용 시작 시점이 함께 표시됩니다. |
| **NEXT ROTATION** | 다음 교체의 기한으로, **Scheduled**로 표시되며 시작 및 강제 날짜가 함께 표시됩니다. 시작 날짜가 미래인 동안에만 표시됩니다. |

패널에서 ID는 축약되어 표시됩니다. ID 위에 마우스를 올리면 전체 DID를 볼 수 있습니다.

대체된 ID가 비활성화되기 전에 서명한 데이터는 계속 검증됩니다. [ID 수명 주기](identity-lifecycle.md#deactivated-and-compromised)를 참조하세요.

## 침해 후 교체 { #rotation-after-a-compromise }

예약된 교체는 정상적인 ID를 대체합니다. 디바이스의 개인 키가 노출되었다고 판단되면 일정을 기다리지 마세요. 서버 API를 사용하면 관리자가 `MarkDIDCompromised`로 ID를 침해된 것으로 표시하고, `GetCompromisedDIDReport`로 해당 ID가 서명한 내용을 검토하고, `ApproveNewDIDAfterCompromise`로 대체 ID를 승인할 수 있습니다. 이러한 작업은 App에서는 사용할 수 없습니다.

!!! note "초안"
    이 섹션은 작성 중입니다.

## 이전 버전 에이전트의 동작 { #what-older-agents-do }

!!! note "초안"
    이 섹션은 작성 중입니다.
