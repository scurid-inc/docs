# ID 수명 주기 { #identity-lifecycle }

Scurid ID는 `did:scurid` 메서드를 사용하는 W3C DID입니다. 이 페이지에서는 ID가 거치는 상태와 각 상태의 의미를 설명합니다.

## `did:scurid` 메서드 { #the-didscurid-method }

모든 에이전트와 모든 디바이스 ID는 [W3C DID Core](https://www.w3.org/TR/did-core/)에 정의된 탈중앙화 식별자(DID)입니다. Scurid DID는 콜론으로 구분된 세 부분으로 구성됩니다.

```text
did:scurid:0xe8051e21cBaD5E4BdcaA86D20d06DF2667E098b0
```

| 부분 | 값 | 의미 |
|---|---|---|
| 스킴 | `did` | 문자열이 DID임을 나타냅니다. |
| 메서드 | `scurid` | Scurid DID 메서드입니다. |
| 식별자 | `0xe8051e21…` | 하나의 키 쌍을 식별합니다. |

Edge Agent는 디바이스에서 키 쌍을 생성하고 키를 스토어 디렉터리에 보관합니다.

DID는 경로와 프래그먼트를 붙여 `did:scurid:<identifier>/<path>#<fragment>` 형식의 DID URL로 확장할 수 있습니다.

## DID 문서 { #did-documents }

DID 문서는 DID가 만든 서명을 검증하는 방법을 설명합니다. Scurid DID 문서에는 다음 필드가 있습니다.

| 필드 | 내용 |
|---|---|
| `id` | 문서가 설명하는 DID입니다. |
| `context` | `https://www.w3.org/2019/did/v1` |
| `publickey` | 검증 키입니다. 각 항목에는 `id`, `type`, `controller` 및 `address`가 있습니다. |
| `authentication` | 이 DID로 인증할 수 있는 키입니다. |
| `service` | 서비스 엔드포인트이며, 각각 `id`와 `serviceEndpoint`가 있습니다. |
| `revoked` | 더 이상 유효하지 않은 키입니다. |
| `controller` | 이 DID를 제어하는 DID입니다. DID URL의 경우 경로와 프래그먼트를 제외한 DID입니다. |
| `created`, `updated` | Unix 타임스탬프입니다. |

키 유형은 secp256k1 곡선의 ECDSA입니다(`EcdsaSecp256k1VerificationKey2018` 또는 `EcdsaSecp256k1VerificationKey2019`).

## 상태 { #states }

서버는 각 ID에 대해 하나의 상태를 기록합니다.

| 상태 | 의미 | App에 표시되는 방식 |
|---|---|---|
| Pending | 디바이스가 등록했으며 결정을 기다리고 있습니다. | **Pending** |
| Approved | 신뢰합니다. | **Approved** |
| Rejected | 대기 중에 거부되었습니다. | **Rejected** |
| Revoked | 승인 후 신뢰가 철회되었습니다. | 에이전트는 **Revoked**, ID는 **Rejected** |
| Deactivated | 교체 과정에서 새 ID로 대체되었습니다. | 에이전트의 ID 계보에서 **Deactivated** |
| Compromised | 관리자가 침해된 것으로 표시했습니다. | 표시되지 않음 |
| Inactive, Destroyed | API에 정의되어 있습니다. | 표시되지 않음 |

ID는 다음과 같이 상태 간에 이동합니다.

| 이전 상태 | 다음 상태 | 원인 |
|---|---|---|
| New | Pending | 디바이스가 ID를 등록합니다. |
| Pending | Approved | 직접 승인하거나 **Auto Approve**가 승인합니다. |
| Pending | Rejected | 직접 거부합니다. |
| Approved | Revoked | 직접 폐기합니다. |
| Approved | Deactivated | 에이전트가 새 ID로 교체합니다. |
| Approved | Compromised | 관리자가 침해된 것으로 표시합니다. |
| Compromised | Revoked | 서버가 침해된 ID를 폐기합니다. |

## 대기에서 승인으로 { #pending-to-approved }

ID는 디바이스가 등록한 순간부터 누군가 결정할 때까지 대기 상태입니다. 대기 중에는 ID와 함께 전송된 디바이스 컨텍스트를 검토할 수 있습니다.

에이전트는 **Agents**에서, 디바이스 ID는 **Identities**에서 승인합니다. **Settings > Identity**에서 **Auto Approve**를 켜면 승인된 에이전트의 디바이스 ID는 검토 없이 승인됩니다. [디바이스 승인, 폐기 및 재검증](approve-devices.md)을 참조하세요.

Edge Agent는 `-syncrate`로 설정된 간격으로 자신의 상태를 확인하므로, 승인하면 디바이스가 곧 승인 사실을 알게 됩니다.

## 거부 및 폐기 { #rejected-and-revoked }

거부는 대기 중인 ID에 적용됩니다. 폐기는 승인된 ID에 적용됩니다. 둘 다 최종적이며, 해당 ID는 다시 승인할 수 없습니다.

서버는 거부된 ID의 서명을 수락하지 않습니다.

App에서 폐기된 에이전트는 **Revoked**에 나열됩니다. 폐기된 디바이스 ID는 **Rejected**에 나열됩니다.

## 비활성화 및 침해 { #deactivated-and-compromised }

**Deactivated**는 일정에 따라 교체된 ID의 정상적인 종료 상태입니다. 에이전트가 교체를 수행하면 서버는 교체 대상 ID를 비활성화하고 새 ID를 승인합니다. [디바이스 ID 교체](identity-rotation.md)를 참조하세요.

**Compromised**는 개인 키를 더 이상 신뢰할 수 없음을 의미합니다. 이 상태는 App이 아니라 서버 API를 통해 설정합니다.

이 두 상태는 이전 서명을 거부와는 다르게 취급합니다. 서버가 비활성화되었거나 침해된 ID로 만든 서명을 검증할 때는 서명 시각이 결과를 결정합니다.

| 서명한 ID의 상태 | 서명이 유효한 경우 |
|---|---|
| Deactivated | ID가 비활성화되기 전에 데이터가 서명된 경우. |
| Compromised | 침해 시각 이전에 데이터가 서명된 경우. |

두 경우 모두 검증 요청에 서명 시각이 포함되어야 합니다. 서명 시각이 없으면 서명은 수락되지 않습니다.

## 상태가 기록되는 위치 { #where-status-is-recorded }

| 위치 | 보관하는 내용 |
|---|---|
| Scurid Server | 모든 에이전트와 ID의 현재 상태 및 각 변경 시각. |
| ID 로그 | 각 승인 및 기타 ID 이벤트에 대한 항목. [App 및 ID 로그](../app/logs.md)를 참조하세요. |
| Scurid SSI 서비스 | 각 ID의 등록 및 폐기. 단, ID가 **Store locally**로 표시된 경우는 제외됩니다. |

서버 API는 `GetDIDStateInfo` 및 `GetAgentStateTransitionLog`를 통해 DID의 현재 상태와 이력도 반환합니다.
