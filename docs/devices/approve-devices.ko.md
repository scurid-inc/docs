# 디바이스 승인, 폐기 및 재검증 { #approve-revoke-and-re-verify-devices }

App에서 대기 중인 에이전트와 ID를 검토하고 어떤 디바이스를 신뢰할지 결정합니다.

디바이스는 두 단계에 걸쳐 신뢰를 얻습니다. 먼저 Edge Agent를 승인한 다음, 에이전트가 등록하는 ID를 승인합니다. 에이전트는 **Agents**에, ID는 **Identities**에 나열됩니다.

## 시작하기 전에 { #before-you-begin }

- Edge Agent가 디바이스에서 실행 중이고 서버를 가리키도록 설정되어 있어야 합니다. [Edge Agent 설치](install-edge-agent.md)를 참조하세요.
- 사용자에게 디바이스 변경을 허용하는 역할이 있어야 합니다. [역할](../app/user_group_mgmt.md)을 참조하세요.

## 에이전트 및 ID 상태 { #agent-and-identity-statuses }

두 페이지 모두 항목을 상태별로 그룹화합니다. 목록 상단에서 상태를 선택하면 해당 항목과 상태별 개수를 볼 수 있습니다.

| 페이지 | 상태 | 의미 | 사용 가능한 작업 |
|---|---|---|---|
| **Agents** | **Pending** | 에이전트가 등록을 요청하고 결정을 기다리고 있습니다. | **Approve** |
| **Agents** | **Approved** | 에이전트를 신뢰합니다. | **Reverify**, **Revoke** |
| **Agents** | **Revoked** | 신뢰가 철회되었습니다. 에이전트를 다시 승인할 수 없습니다. | 없음 |
| **Identities** | **Pending** | 디바이스가 ID를 등록했으며 결정을 기다리고 있습니다. | **Approve**, **Reject** |
| **Identities** | **Approved** | ID를 신뢰합니다. | **Reverify**, **Revoke** |
| **Identities** | **Rejected** | ID가 대기 중에 거부되었거나 승인 후 폐기되었습니다. | 없음 |

ID가 가질 수 있는 전체 상태는 [ID 수명 주기](identity-lifecycle.md)를 참조하세요.

## 대기 중인 에이전트 승인 { #approve-a-pending-agent }

1. **Agents**로 이동하여 **Pending**을 선택합니다.
2. 에이전트를 클릭하여 엽니다.
3. 에이전트를 검토합니다. **General info**에는 에이전트의 ID와 버전이, **Context**에는 에이전트가 요청과 함께 보낸 하드웨어 및 네트워크 세부 정보가 표시됩니다.
4. **Approve**를 클릭합니다.

에이전트가 **Approved** 목록으로 이동합니다. 디바이스는 에이전트가 다음번에 체크인할 때 승인 사실을 알게 됩니다.

## ID 승인 또는 거부 { #approve-or-reject-an-identity }

1. **Identities**로 이동하여 **Pending**을 선택합니다.
2. ID를 클릭하여 엽니다.
3. **General info**와 **Context**를 검토합니다. **Agent Identity**에는 이 ID를 등록한 에이전트가 표시됩니다.
4. 선택 사항: 승인을 Scurid Server에만 기록하려면 **Store locally**를 선택합니다.
5. **Approve**를 클릭하거나, **Reject**를 클릭한 다음 **Confirm**을 클릭합니다.

승인된 ID는 **Approved** 목록으로 이동합니다. 거부된 ID는 **Rejected** 목록으로 이동하며 다시 승인할 수 없습니다.

에이전트가 에이전트당 ID 수 제한이 있는 조직에 속해 있으면 App은 승인 시 제한을 확인합니다.

- 승인으로 에이전트의 남은 한도 중 상당 부분이 사용되는 경우 App에 **Identity budget warning**이 표시됩니다. 계속하려면 **Approve**를 클릭합니다.
- 에이전트가 제한에 도달한 경우 승인이 거부됩니다.

제한을 변경하려면 [조직](../app/organisation.md)을 참조하세요.

## 일괄 승인 또는 폐기 { #approve-or-revoke-in-bulk }

여러 에이전트 또는 ID에 대해 한 번에 작업할 수 있습니다.

1. **Agents** 또는 **Identities**로 이동합니다.
2. 항목을 승인하려면 **Pending**을, 폐기하려면 **Approved**를 선택합니다.
3. 포함할 각 항목의 체크박스를 선택합니다. 선택된 항목 수가 막대에 표시됩니다.
4. 막대에서 **Approve** 또는 **Revoke**를 클릭합니다.
5. 대화 상자에서 확인합니다.

진행률 패널에 처리된 항목 수가 표시됩니다. ID 한도 확인은 일괄 승인에도 적용됩니다.

## 디바이스 폐기 { #revoke-a-device }

폐기하면 승인된 에이전트 또는 ID에 대한 신뢰가 철회됩니다.

!!! warning
    폐기는 되돌릴 수 없습니다. 폐기된 에이전트 또는 ID는 다시 승인할 수 없습니다.

1. **Agents** 또는 **Identities**로 이동하여 **Approved**를 선택합니다.
2. 항목을 클릭하여 엽니다.
3. **Revoke**를 클릭합니다.
4. **Confirm**을 클릭합니다.

폐기된 에이전트는 **Revoked** 목록으로 이동합니다. 폐기된 ID는 **Rejected** 목록으로 이동합니다.

## 디바이스 재검증 { #re-verify-a-device }

재검증하면 승인된 에이전트 또는 ID를 다시 확인하고 마지막으로 검증된 시간을 업데이트합니다.

1. **Agents** 또는 **Identities**로 이동하여 **Approved**를 선택합니다.
2. 항목을 클릭하여 엽니다.
3. **Reverify**를 클릭합니다.

**General info**의 **Last Verified**에 새 시간이 표시됩니다.

## 자동 승인 { #approve-automatically }

이미 승인한 에이전트에서 온 디바이스 ID는 수동 검토 없이 서버가 승인하도록 할 수 있습니다. 에이전트 자체는 항상 사람이 승인합니다.

1. **Settings > Identity**로 이동합니다.
2. **Auto Approve**를 켭니다.

이 설정이 켜져 있는 동안 승인된 에이전트의 새 ID는 도착하는 즉시 승인됩니다. 이 설정은 기본적으로 꺼져 있습니다. [디바이스 자동 온보딩](../app/autonomousDeviceOnboarding.md)을 참조하세요.

## 참고 항목 { #see-also }

- [ID 수명 주기](identity-lifecycle.md)
- [디바이스 ID 교체](identity-rotation.md)
- [태그로 ID 정리](tags.md)
- [ID 생성 및 등록](../zero-trusttotrustedIdentityforyourIoTDevice.md)
