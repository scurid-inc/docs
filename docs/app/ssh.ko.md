---
hide:
  - navigation
  - toc
---

<div class="sg" markdown>

# Scurid의 SSH 기능 { #ssh-feature-in-scurid }

Scurid App의 에이전트 페이지에서 디바이스의 SSH 터미널을 엽니다.

1. **에이전트 열기.** **에이전트**에서 승인된 에이전트를 엽니다. 에이전트가 온라인 상태인지 확인합니다. 에이전트 페이지에 마지막 연결 시점이 표시됩니다.
2. **SSH 시작.** 에이전트 헤더의 SSH 아이콘을 클릭합니다. App이 SSH 연결을 시작하고 현재 상태를 보여 주는 대화 상자가 열립니다.
3. **터미널 사용.** 상태가 **연결됨**이 되면 대화 상자에 터미널이 열립니다.
4. **대화 상자 숨기기.** **숨기기**를 클릭하면 대화 상자가 닫히고 SSH 연결은 유지됩니다. 터미널을 다시 열려면 SSH 아이콘을 클릭합니다.
5. **연결 끊기.** SSH 연결을 닫으려면 **연결 끊기**를 클릭합니다.

</div>
<script type="application/json" class="sg-data">
{"phone": false, "screens": [
  {"nav": "Agents", "title": "에이전트", "body": [
    {"t": "chips", "items": ["승인됨: 3", "대기 중: 0", "폐기됨: 0"], "on": 0},
    {"t": "cards", "items": [
      {"name": "Line 01 Rover", "sub": "Assembly floor", "hl": true},
      {"name": "Inspection arm", "sub": "Assembly floor"},
      {"name": "Ground station", "sub": "Test site"}]}]},
  {"nav": "Agents", "crumb": "에이전트", "title": "Line 01 Rover", "status": "승인됨", "body": [
    {"t": "buttons", "items": [{"label": "연결되지 않음", "hl": true}]},
    {"t": "tabs", "items": ["개요", "일반 정보", "로그", "파일"], "on": 0}]},
  {"nav": "Agents", "crumb": "에이전트", "title": "Line 01 Rover", "status": "승인됨", "body": [
    {"t": "buttons", "items": [{"label": "연결됨"}]},
    {"t": "tabs", "items": ["개요", "일반 정보", "로그", "파일"], "on": 0}],
   "dialog": {"title": "SSH · Line 01 Rover", "body": [
     {"t": "text", "text": "SSH 터미널 - Line 01 Rover   ·   글꼴 크기: 16", "muted": true},
     {"t": "text", "text": "터미널을 여는 중...", "mono": true, "hl": true}],
    "actions": [{"label": "숨기기"}, {"label": "상태 확인"}, {"label": "연결 끊기"}]}},
  {"nav": "Agents", "crumb": "에이전트", "title": "Line 01 Rover", "status": "승인됨", "body": [
    {"t": "buttons", "items": [{"label": "연결됨"}]},
    {"t": "tabs", "items": ["개요", "일반 정보", "로그", "파일"], "on": 0}],
   "dialog": {"title": "SSH · Line 01 Rover", "body": [
     {"t": "text", "text": "터미널을 여는 중...", "mono": true},
     {"t": "text", "text": "숨기기는 연결을 유지합니다. 연결 끊기는 연결을 닫습니다.", "muted": true}],
    "actions": [{"label": "숨기기", "hl": true}, {"label": "상태 확인"}, {"label": "연결 끊기"}]}},
  {"nav": "Agents", "crumb": "에이전트", "title": "Line 01 Rover", "status": "승인됨", "body": [
    {"t": "buttons", "items": [{"label": "연결됨"}]},
    {"t": "tabs", "items": ["개요", "일반 정보", "로그", "파일"], "on": 0}],
   "dialog": {"title": "SSH · Line 01 Rover", "body": [
     {"t": "text", "text": "터미널을 여는 중...", "mono": true},
     {"t": "text", "text": "숨기기는 연결을 유지합니다. 연결 끊기는 연결을 닫습니다.", "muted": true}],
    "actions": [{"label": "숨기기"}, {"label": "상태 확인"}, {"label": "연결 끊기", "hl": true}]}}
]}
</script>

Scurid는 Agent에서 바로 시작할 수 있는 기본 제공 SSH 기능을 제공합니다. 이 기능은 Scurid에 내장되어 있으며 서드파티 연동에 의존하지 않으므로 안전하고 간결하게 사용할 수 있습니다.

!!! info "연결 및 인증 세부 정보"
    - 포트는 동적으로 관리되므로 사용자는 어떤 포트가 선택되는지 신경 쓸 필요가 없습니다. Scurid App이 이를 자동으로 처리하여 원활하게 연결합니다.
    - SSH 액세스 인증은 Scurid App에 현재 로그인한 사용자를 기준으로 이루어집니다.
    - Agent와 Scurid Server 간의 인증은 Scurid ID와 Agent가 생성한 SSH 키 쌍으로 관리됩니다. 따라서 권한이 있고 승인된 Agent만 SSH 연결을 설정할 수 있습니다.

## SSH 상태 흐름 { #ssh-state-flow }
SSH 대화 상자와 SSH 아이콘 옆의 레이블은 SSH 연결의 상태를 보여 줍니다.

### 시작할 때 { #when-started }

| 상태 | 의미 |
|---|---|
| **상태 확인 중** | App이 연결하기 전에 현재 터널을 확인합니다. |
| **SSH 요청 중** | App이 Scurid Server에 터널을 요청합니다. |
| **에이전트 대기 중** | App이 Agent가 터널을 열기를 기다립니다. |
| **연결 중** | App이 SSH 게이트웨이에 연결합니다. |
| **인증 중** | SSH 연결을 인증하는 중입니다. |
| **터미널 여는 중** | 터미널 셸을 여는 중입니다. |
| **연결됨** | 터미널이 열려 있습니다. |

App이 연결하는 동안 대화 상자에 상태와 해당 상태가 지속된 시간(초)이 표시됩니다.

### 중지할 때 { #when-stopping }
- **연결 해제 중**: App이 Scurid Server의 연결 해제 확인을 기다립니다.
- **연결 끊김**: SSH 연결이 닫혔습니다.

### 연결에 실패할 때 { #when-the-connection-fails }
상태가 **연결 실패** 또는 **시간 초과**입니다. **상태 확인**을 클릭한 다음 **다시 시도**를 클릭합니다.

### 연결하기 전에 { #before-you-connect }
이 App에서 연결을 시작하기 전에는 레이블에 Scurid Server가 Agent의 터널에 대해 보고하는 상태가 표시됩니다: **연결되지 않음**, **요청됨**, **시작 중**, **터널 준비됨**, **종료 중**, **연결 끊김** 또는 **연결 실패**.

- **요청됨**: Agent가 SSH 연결 시작 요청을 받았음을 나타냅니다.
- **시작 중**: 포트를 결정하고 리버스 SSH를 설정하기 위해 Scurid Server와 Agent 간의 협상이 시작됩니다.
- **터널 준비됨**: 서버의 터널이 준비되었습니다. 터미널을 열려면 **연결**을 클릭합니다.
- **종료 중**: 사용자가 SSH 연결 종료를 요청하면 내부 워크플로와 상태 업데이트가 종료 프로세스를 시작합니다.

## 보안 및 제어 { #security-and-control }
SSH 요청은 사용자가 Agent에서 시작하지만, 서버와 리버스 SSH 연결을 설정하는 것은 Agent입니다. 이 방식에서는 디바이스의 IP가 인터넷에 노출되지 않으므로 완전한 제어와 보안이 보장됩니다.

## SSH 터널을 시작하는 방법 { #how-to-start-an-ssh-tunnel }
단계는 이 페이지 상단의 가이드에 있습니다.

![page4](../img/v26-1-3/ko/agents-card-dark.png#only-dark) ![page4](../img/v26-1-3/ko/agents-card-light.png#only-light)

![page5](../img/v25-1-2-x/img5.png)

![page6](../img/v25-1-2-x/img6.png)

![page7](../img/v25-1-2-x/img7.png)

SSH 아이콘은 승인된 에이전트에만 표시됩니다.

App이 연결하는 동안이나 터미널이 열려 있는 동안 대화 상자에 **숨기기** 버튼이 있습니다. **숨기기**는 연결을 계속 사용할 수 있게 유지하므로 SSH 연결을 닫지 않고도 에이전트 카드를 닫았다가 다시 열 수 있습니다. **연결 끊기**는 연결을 닫습니다.

## 추가 구성 및 알림 { #additional-configuration-and-notifications }

### 알림 { #notification }
- 종 모양 알림 아이콘을 클릭하여 SSH 터널 상태의 실시간 알림을 확인합니다. 그러면 모든 연결 상태를 실시간으로 업데이트하여 보여 주는 사이드바가 열립니다. ![page7](../img/v25-1-2-x/img8.png)

### 텍스트 크기 조정 { #text-size-adjustment }
* 기본 제공 SSH 터미널에서는 텍스트 크기를 키우거나 줄일 수 있습니다.
* SSH 창 상단의 패널을 사용합니다 ![page7](../img/v25-1-2-x/img9.png)

## SSH 연결 문제 해결 { #troubleshooting-ssh-connections }
- SSH 연결 설정에 시간이 오래 걸린다면 에이전트를 사용할 수 없거나, 에이전트가 오프라인이거나, 네트워크 연결이 불안정한 것이 원인일 수 있습니다.
- **연결 끊기**를 클릭한 다음 연결을 다시 시도하면 됩니다.
