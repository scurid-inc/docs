# Scurid의 SSH 기능 { #ssh-feature-in-scurid }

Scurid는 Agent에서 바로 시작할 수 있는 기본 제공 SSH 기능을 제공합니다. 이 기능은 Scurid에 내장되어 있으며 서드파티 연동에 의존하지 않으므로 안전하고 간결하게 사용할 수 있습니다.


!!! info "연결 및 인증 세부 정보"
    - 포트는 동적으로 관리되므로 사용자는 어떤 포트가 선택되는지 신경 쓸 필요가 없습니다. Scurid App이 이를 자동으로 처리하여 원활하게 연결합니다.
    - SSH 액세스 인증은 Scurid App에 현재 로그인한 사용자를 기준으로 이루어집니다.
    - Agent와 Scurid Server 간의 인증은 Scurid ID와 Agent가 생성한 SSH 키 쌍으로 관리됩니다. 따라서 권한이 있고 승인된 Agent만 SSH 연결을 설정할 수 있습니다.

## SSH 상태 흐름 { #ssh-state-flow }
SSH를 요청하거나 중지하면 다음 상태를 거쳐 전환됩니다.

### 시작할 때 { #when-started }
- **Requested**: Agent가 SSH 연결 시작 요청을 받았음을 나타냅니다.
- **Starting**: 포트를 결정하고 리버스 SSH를 설정하기 위해 Scurid Server와 Agent 간의 협상이 시작됩니다.
- **Tunnel ready**: 협상이 완료되고 SSH 연결이 성공적으로 설정되었습니다.

### 중지할 때 { #when-stopping }
- **Closing**: 사용자가 SSH 연결 종료를 요청하면 내부 워크플로와 상태 업데이트가 종료 프로세스를 시작합니다.
- **Disconnected**: SSH 연결이 완전히 닫혔습니다.

## 보안 및 제어 { #security-and-control }
SSH 요청은 사용자가 Agent에서 시작하지만, 서버와 리버스 SSH 연결을 설정하는 것은 Agent입니다. 이 방식에서는 디바이스의 IP가 인터넷에 노출되지 않으므로 완전한 제어와 보안이 보장됩니다.

## SSH 터널을 시작하는 방법 { #how-to-start-an-ssh-tunnel }
1. Scurid App을 시작합니다.
2. Agent 카드로 이동합니다 ![page4](../img/v26-1-3/agents-card-dark.png#only-dark) ![page4](../img/v26-1-3/agents-card-light.png#only-light)
3. Agent가 온라인 상태이고 Scurid Server에 연결되어 있는지 확인합니다. 마지막 연결 상태를 보여 주는 Agent 카드에서 확인할 수 있습니다.
4. 상단의 SSH 아이콘을 클릭합니다. App이 SSH 연결을 시작하고 현재 상태를 보여 주는 대화 상자가 열립니다. ![page5](../img/v25-1-2-x/img5.png)
5. SSH 터널이 준비되면 CLI가 표시됩니다. ![page6](../img/v25-1-2-x/img6.png)
6. SSH 연결을 닫지 않고도 에이전트 카드를 닫았다가 다시 열 수 있습니다.
7. SSH 연결을 올바르게 닫으려면 **Disconnect**을 클릭합니다.![page7](../img/v25-1-2-x/img7.png)

## 추가 구성 및 알림 { #additional-configuration-and-notifications }

### 알림 { #notification }
- 종 모양 알림 아이콘을 클릭하여 SSH 터널 상태의 실시간 알림을 확인합니다. 그러면 모든 연결 상태를 실시간으로 업데이트하여 보여 주는 사이드바가 열립니다. ![page7](../img/v25-1-2-x/img8.png)

### 텍스트 크기 조정 { #text-size-adjustment }
* 기본 제공 SSH 터미널에서는 텍스트 크기를 키우거나 줄일 수 있습니다.
* SSH 창 상단의 패널을 사용합니다 ![page7](../img/v25-1-2-x/img9.png)

## SSH 연결 문제 해결 { #troubleshooting-ssh-connections }
- SSH 연결 설정에 시간이 오래 걸린다면 에이전트를 사용할 수 없거나, 에이전트가 오프라인이거나, 네트워크 연결이 불안정한 것이 원인일 수 있습니다.
- **Disconnect**을 클릭한 다음 연결을 다시 시도하면 됩니다.
