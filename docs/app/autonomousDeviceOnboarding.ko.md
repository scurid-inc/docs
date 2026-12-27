에이전트 프레임워크는 핵심 기능의 일부로, 디바이스가 스스로 ID를 생성하고 ID 워크플로 작업을 요청할 수 있게 합니다.

## 기능 { #features }
1. IoT 네트워크에 배포된 모든 에이전트를 쉽게 추적할 수 있습니다.
2. 디바이스 ID 추적을 각 디바이스뿐 아니라 각 에이전트로까지 확장합니다.
3. 신뢰할 수 있는 에이전트에서 온 ID를 자동 승인하는 기능을 제공하여 개별 ID 워크플로를 더욱 단순화합니다.

## 1단계 - IoT 디바이스에서 Scurid Edge Agent 실행 { #step-1-executing-scurid-edge-agent-on-iot-device }
1. 에이전트를 실행합니다 `./scuridedgeagent` 
   1. 에이전트는 `-syncrate` 플래그를 제공합니다 `./scuridedgeagent -syncrate 90s`
   2. `-syncrate`는 Edge Agent가 Scurid 백엔드에 대기 중인 에이전트의 상태를 확인하는 주기를 정의합니다.
   3. 에이전트는 시작 시 `-syncrate`를 사용하기 시작합니다. 에이전트의 상태가 확정된 후에도 서버로 보내는 하트비트의 주기로 `-syncrate`를 계속 사용합니다.
2. 에이전트가 성공적으로 실행되면, 아직 생성된 에이전트 ID가 없는 경우 `-store` 플래그로 정의된 위치에 새 에이전트 ID가 담긴 `config.yaml` 파일을 자동으로 설정하고, `-spaaddr` 플래그로 전달된 서버에 연결을 시도하여 새 에이전트의 ID를 서버에 알립니다.
3. 사용자가 ID를 검토한 후 결정(승인/폐기)에 따라 에이전트는 승인 키를 다운로드하며, 이 키는 `config.yaml`에 추가됩니다.

## 2단계 - Scurid App 또는 API를 통한 에이전트 워크플로 { #step-2-agent-workflow-via-scurid-app-or-apis }

에이전트가 IoT 하드웨어에 설치되어 성공적으로 실행되면 온보딩 요청을 보내며, 이 요청은 `Scurid App` 또는 `Scurid Backend's APIs`를 통해 검토할 수 있습니다.  

### Scurid App { #scurid-app }
1. App을 실행하여 대기 중인 에이전트를 검토합니다 ![대기 중인 에이전트](../img/v26-1-3/agents-pending-dark.png#only-dark){ width=800 } ![대기 중인 에이전트](../img/v26-1-3/agents-pending-light.png#only-light){ width=800 }
2. 검토하고 승인할 에이전트를 선택합니다. 에이전트는 ID와 함께 관련 하드웨어 세부 정보도 전송합니다 ![대기 중인 에이전트](../img/pendingAgentDetails.png){ width=800 } 
3. 승인된 에이전트는 승인 목록에서 사용할 수 있습니다 ![대기 중인 에이전트](../img/v26-1-3/agents-card-dark.png#only-dark){ width=800 } ![대기 중인 에이전트](../img/v26-1-3/agents-card-light.png#only-light){ width=800 }


### Scurid 백엔드 API { #scurid-backends-apis }
백엔드는 `PlatformAPIv2` 아래에 다음과 같은 에이전트 ID 관련 워크플로 API 세트를 제공하며, 자체 IoT 플랫폼이나 분석 플랫폼에 통합할 수 있습니다. 

#### 관련 API { #related-apis }
1. `GetAgentsList` : 백엔드 서버에 있는 모든 에이전트 관련 ID의 목록을 제공합니다.

2. `GetAgentInfo` : 에이전트의 상세 정보를 제공합니다.

3. `RegisterAgent` : 대기 중인 에이전트 ID를 승인하는 데 사용됩니다. SSI에서 관리하는 DLT의 데이터를 적절히 처리하도록 Scurid SSI 서비스 호출이 내부에 래핑되어 있습니다.

4. `RevokeAgent`: 에이전트의 액세스를 폐기합니다. 이는 에이전트 ID에 대한 전역 폐기입니다. SSI에서 관리하는 DLT의 데이터를 적절히 처리하도록 Scurid SSI 서비스 호출이 내부에 래핑되어 있습니다.

5. `VerifyAgent` : 이미 승인된 에이전트 ID를 재검증합니다. SSI에서 관리하는 DLT의 데이터를 적절히 처리하도록 Scurid SSI 서비스 호출이 내부에 래핑되어 있습니다.

## 디바이스 ID 자동화 { #automating-device-identity }
에이전트 설정이 성공적으로 완료되면 승인된 에이전트에서 온 디바이스 ID의 자동 승인을 활성화할 수 있습니다.
기본적으로 이 기능은 비활성화되어 있으며, ID를 수동으로 승인해야 합니다. 

ID 자동 승인을 활성화하려면 ID 서브시스템에서 필요한 구성을 활성화합니다. 다음 방법으로 접근할 수 있습니다. 
#### 옵션 1: App UI에서 활성화 { #option-1-enable-via-apps-ui }
1. `Settings` 페이지로 이동합니다 ![일반 설정](../img/v26-1-3/settings-general-dark.png#only-dark){ width=800 } ![일반 설정](../img/v26-1-3/settings-general-light.png#only-light){ width=800 }
2. Identity로 전환하고 `Auto Approve` 설정을 활성화합니다 ![ID 설정](../img/v26-1-3/settings-identity-dark.png#only-dark){ width=800 } ![ID 설정](../img/v26-1-3/settings-identity-light.png#only-light){ width=800 } 

#### 옵션 2: 백엔드 API로 활성화 { #option-2-enable-via-backend-apis }
1. `Subsystems`라는 API 엔드포인트 그룹에 두 개의 API가 있습니다.
2. `GetIDSettings` : 호출자가 `Subsystem`에 대해 현재 구성 가능한 설정을 가져올 수 있습니다.
   1. `autoApproveDeviceID`는 디바이스 ID의 자동 승인 기능을 활성화/비활성화합니다.
   2. 사용자에게 완전한 제어권을 제공하기 위해 이 설정은 기본적으로 `false`로 설정되어 있습니다. 즉, 승인된 에이전트가 ID를 생성하더라도 사용자는 각 ID를 직접 검토하도록 선택할 수 있습니다.
   3. `SetIDSettings` : 호출자가 `autoApproveDeviceID`와 같은 구성 가능한 설정을 원하는 상태로 설정할 수 있습니다.

에이전트가 승인되고 `autoApproveDeviceID`가 활성화되어 있는 동안에는 승인된 에이전트에서 들어오는 모든 새 ID가 자동으로 승인됩니다!