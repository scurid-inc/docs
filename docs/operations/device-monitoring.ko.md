---
hide:
  - navigation
  - toc
---

<div class="sg" markdown>

# Autonomous Edge로 디바이스 모니터링 { #monitor-devices-with-autonomous-edge }

조직에 Autonomous Edge를 켜서 해당 조직의 디바이스가 App의 디바이스 모니터링 대시보드에 이상을 보고하도록 합니다.

1. **조직 열기.** App에서 **설정 > 조직**으로 이동하여 조직을 엽니다.
2. **디바이스 확인.** **디바이스** 탭에서 모니터링하려는 디바이스가 목록에 있는지 확인합니다. 디바이스를 추가하려면 **디바이스 추가**를 클릭합니다.
3. **AutonomousEdge 열기.** **AutonomousEdge** 탭을 엽니다.
4. **기능 켜기.** **Autonomous Edge Intelligence**를 켭니다.
5. **저장.** **저장**을 클릭합니다.
6. **확인.** **Autonomous Edge Intelligence 사용**에서 **확인**을 클릭합니다.

</div>
<script type="application/json" class="sg-data">
{"phone": false, "screens": [
  {"nav": "Organizations", "title": "조직", "body": [
    {"t": "rows", "items": [{"label": "Assembly floor", "hl": true}, {"label": "Test site"}]}]},
  {"nav": "Organizations", "crumb": "조직", "title": "Assembly floor", "body": [
    {"t": "tabs", "items": ["디바이스", "아이덴티티 개요", "설정", "AutonomousEdge"], "on": 0},
    {"t": "buttons", "items": [{"label": "디바이스 추가"}]},
    {"t": "rows", "chevron": false, "items": [{"label": "Line 01 Rover", "hl": true}, {"label": "Inspection arm"}]}]},
  {"nav": "Organizations", "crumb": "조직", "title": "Assembly floor", "body": [
    {"t": "tabs", "items": ["디바이스", "아이덴티티 개요", "설정", "AutonomousEdge"], "on": 0, "hl": 3},
    {"t": "buttons", "items": [{"label": "디바이스 추가"}]},
    {"t": "rows", "chevron": false, "items": [{"label": "Line 01 Rover"}, {"label": "Inspection arm"}]}]},
  {"nav": "Organizations", "crumb": "조직", "title": "Assembly floor", "body": [
    {"t": "tabs", "items": ["디바이스", "아이덴티티 개요", "설정", "AutonomousEdge"], "on": 3},
    {"t": "switch", "label": "Autonomous Edge Intelligence", "on": true, "hl": true},
    {"t": "buttons", "items": [{"label": "저장", "primary": true}]}]},
  {"nav": "Organizations", "crumb": "조직", "title": "Assembly floor", "body": [
    {"t": "tabs", "items": ["디바이스", "아이덴티티 개요", "설정", "AutonomousEdge"], "on": 3},
    {"t": "switch", "label": "Autonomous Edge Intelligence", "on": true},
    {"t": "buttons", "items": [{"label": "저장", "primary": true, "hl": true}]}]},
  {"nav": "Organizations", "crumb": "조직", "title": "Assembly floor", "body": [
    {"t": "tabs", "items": ["디바이스", "아이덴티티 개요", "설정", "AutonomousEdge"], "on": 3},
    {"t": "switch", "label": "Autonomous Edge Intelligence", "on": true}],
   "dialog": {"title": "Autonomous Edge Intelligence 사용", "body": [
     {"t": "text", "text": "조직 \"Assembly floor\"의 Autonomous Edge Intelligence를 사용하시겠습니까?"}],
    "actions": [{"label": "확인", "primary": true, "hl": true}]}}
]}
</script>

!!! warning "실험적 기능"
    이 기능은 실험 단계이며 예고 없이 변경될 수 있습니다.

Autonomous Edge는 디바이스에서 실행되며 해당 디바이스의 정상 동작이 어떤 모습인지 학습합니다. CPU, 메모리 또는 네트워크 활동이 정상 범위를 벗어나면 이상을 발생시키고 분류한 다음 App의 디바이스 모니터링 대시보드에 보고합니다.

탐지는 디바이스 자체에서 실행됩니다. 결과는 네트워크를 통해 전송되므로, 대시보드에는 디바이스가 연결되어 있는 동안에만 해당 디바이스가 표시됩니다.

## 요구 사항 { #requirements }

- Scurid Edge Agent를 실행하는 Linux 디바이스. Autonomous Edge는 Linux에서 실행되는 에이전트에서만 지원됩니다.
- 디바이스에 `autonomous-edge` 서비스로 설치된 Autonomous Edge. 이 서비스는 에이전트가 시작하고 중지합니다.
- 조직에 할당된 에이전트. Autonomous Edge는 디바이스 하나가 아니라 조직 전체에 대해 켭니다.
- 대시보드를 보기 위한 macOS용 Scurid App. Linux와 Windows에서는 **로그 > 디바이스**를 사용할 수 없습니다.

### 디바이스에 Autonomous Edge 설치 { #install-autonomous-edge-on-the-device }

!!! note "초안"
    이 섹션은 작성 중입니다.

## 탐지 작동 방식 { #how-detection-works }

Autonomous Edge는 일정한 간격으로 디바이스를 샘플링하며 두 가지 탐지기를 함께 사용합니다.

| 탐지기 | 작동 방식 | 이상 진단 범주 |
|---|---|---|
| 오토인코더 | 디바이스에서 학습된 모델입니다. 재구성할 수 없는 샘플을 표시합니다. | CPU, 로그인 또는 네트워크 범주 |
| 이동 평균 | 새로운 값을 최근 값들의 이동 평균과 비교합니다. | 메모리 범주 |

비정상 샘플 하나만으로는 이상이 발생하지 않습니다. 각 탐지기는 가장 최근의 샘플들을 살펴보고, 비정상 샘플의 비율이 탐지기의 임계값에 도달하면 이상을 발생시킵니다. 대시보드는 이 비율을 이상 비율(anomaly ratio)로 표시합니다.

처음 시작할 때 Autonomous Edge는 디바이스를 샘플링하여 기준선을 학습한 다음 탐지를 시작합니다. 이후 재학습하여 중단 없이 새 모델로 전환할 수 있습니다.

## Autonomous Edge 활성화 { #enable-autonomous-edge }

단계는 이 페이지 상단의 가이드에 있습니다.

조직의 각 에이전트는 다음에 서버와 동기화할 때 설정을 받아 자신의 디바이스에서 `autonomous-edge` 서비스를 시작합니다. 이제 **AutonomousEdge** 탭에 조직의 디바이스가 **재학습** 및 **재설정** 컨트롤과 함께 나열됩니다.

!!! note "나중에 추가하는 디바이스"
    이 설정은 저장할 때 조직에 속해 있는 디바이스에 적용됩니다. Autonomous Edge가 이미 켜져 있는 조직에 디바이스를 추가한 후에는 **Autonomous Edge Intelligence**를 끄고 저장한 다음, 다시 켜고 저장합니다.

### Autonomous Edge 끄기 { #turn-autonomous-edge-off }

1. **AutonomousEdge** 탭에서 **Autonomous Edge Intelligence**를 끕니다.
2. **저장**을 클릭한 다음 **확인**을 클릭합니다.

조직의 각 에이전트가 자신의 디바이스에서 `autonomous-edge` 서비스를 중지합니다.

## 대시보드 읽기 { #read-the-dashboard }

대시보드는 Scurid가 호스팅합니다. App을 실행하는 컴퓨터에서 대시보드를 로드하려면 인터넷에 액세스할 수 있어야 합니다.

1. macOS의 App에서 **로그 > 디바이스**로 이동합니다.
2. 처음에는 **Grafana 로그인** 양식에서 **사용자 이름**과 **비밀번호**를 묻습니다. 원하는 사용자 이름과 비밀번호를 입력합니다. 서버가 이 값으로 대시보드 로그인을 생성하고 저장합니다.
3. **대시보드 불러오기**를 클릭합니다.
4. **agentDID**에서 에이전트를 선택합니다.

다음부터는 저장된 로그인이 사용되므로 **대시보드 불러오기**만 클릭하면 됩니다.

대시보드는 최근 1시간 범위로 열리며 5초마다 새로 고쳐집니다.

저장된 로그인과 대시보드를 삭제하려면 **정리**를 클릭한 다음 **삭제**를 클릭합니다. 이 작업은 되돌릴 수 없습니다. 삭제한 후 새 로그인을 만들 수 있습니다.

### Current Status { #current-status }

| 패널 | 표시 내용 |
|---|---|
| Monitoring Status | 디바이스가 최근 20초 이내에 보고했으면 **활성**, 그렇지 않으면 **No connection** |
| Current Anomaly Risk Score | 최신 위험 점수 |
| Current System Diagnosis | **Normal** 또는 진행 중인 이상의 진단 결과 |

### Anomaly Overview { #anomaly-overview }

| 패널 | 표시 내용 |
|---|---|
| Number of Detected Anomalies | 선택한 시간 범위의 이상 수 |
| Attack Categories | 범주별 이상 |
| Anomaly Risk Score | 시간에 따른 위험 점수 |
| Summary | 각 이상의 시작, 종료 및 범주 |

### Resource Usage { #resource-usage }

| 패널 | 표시 내용 |
|---|---|
| System Metrics | 디바이스의 CPU, 메모리, 수신 패킷 및 컨텍스트 스위치 |
| Autonomous Edge Metrics | Autonomous Edge 자체가 사용하는 CPU 및 메모리 |

### Advanced Information from Detection Methods { #advanced-information-from-detection-methods }

오토인코더 재구성 오차, 오토인코더 이상 비율 및 이동 평균 이상 비율이 각각의 임계값과 함께 표시됩니다.

## 이상 범주 { #anomaly-categories }

| 범주 | 발생 조건 |
|---|---|
| CPU Exhaustion | CPU 사용률이 60%를 넘거나, 평균이 50%를 넘거나, 비정상적으로 불안정함 |
| Unauthorized Login Attempts | 최근 60초 동안 SSH 로그인 실패가 5회 초과 |
| Network Traffic Attack | 들어오는 TCP 연결 시도의 비율이 비정상적임 |
| Memory Leak | 메모리 사용량이 꾸준히 증가함 |
| Memory Spike | 메모리 사용량이 급등락함 |
| Uncategorized AE anomaly | 오토인코더가 위의 어떤 범주에도 맞지 않는 동작을 표시함 |
| Uncategorized MA anomaly | 이동 평균이 위의 어떤 범주에도 맞지 않는 동작을 표시함 |

각 이상에는 범주가 하나씩 지정됩니다.

## 재학습 또는 재설정 { #retrain-or-reset }

디바이스의 정상 동작이 바뀌었는데(예: 새 소프트웨어를 설치한 후) 대시보드가 예상된 동작을 계속 이상으로 보고하면 디바이스를 재학습시킵니다.

재학습과 재설정은 **저장**을 클릭하지 않아도 선택한 디바이스에 즉시 적용됩니다. 꼭 필요한 경우에만 사용하세요.

### 재학습 { #retrain }

1. **설정 > 조직**으로 이동하여 조직을 열고 **AutonomousEdge** 탭을 엽니다.
2. 디바이스의 행에서 **재학습**을 켭니다.
3. **디바이스 재학습 시작**에서 **재학습 시작**을 클릭합니다.

에이전트는 다음에 서버와 동기화할 때 요청을 Autonomous Edge에 전달합니다. Autonomous Edge는 현재 모델이 탐지를 계속하는 동안 디바이스를 다시 샘플링하여 새 모델을 학습합니다. 그런 다음 두 모델을 비교하여 새 모델이 수락된 경우에만 새 모델로 전환합니다. 그렇지 않으면 현재 모델을 유지합니다.

**재학습** 스위치는 켜진 상태로 유지됩니다. 나중에 새 요청을 보내려면 스위치를 끄고 **재학습 중지**로 확인한 다음 다시 켭니다.

### 재설정 { #reset }

1. **AutonomousEdge** 탭의 디바이스 행에서 **재설정** 옆에 있는 재설정 대상을 선택합니다: **Autoencoder**, **moving_average** 또는 **Both**.
2. 그 옆의 스위치를 켭니다.
3. **디바이스 재설정 시작**에서 **재설정 시작**을 클릭합니다.

에이전트는 다음에 서버와 동기화할 때 요청을 Autonomous Edge에 전달합니다.

!!! note "초안"
    이 섹션은 작성 중입니다. 각 재설정 방식이 디바이스에서 무엇을 변경하는지는 아직 문서화되지 않았습니다.

## 문제 해결 { #troubleshooting }

### Monitoring Status에 "No connection"이 표시됨 { #monitoring-status-shows-no-connection }

대시보드가 최근 20초 동안 디바이스에서 데이터를 받지 못했습니다. 다음을 확인하세요.

1. **조직에 Autonomous Edge가 켜져 있습니다.** **AutonomousEdge** 탭에서 **Autonomous Edge Intelligence**가 켜져 있고 **저장**을 클릭했습니다.
2. **저장할 때 디바이스가 조직에 속해 있었습니다.** 나중에 추가했다면 [Autonomous Edge 활성화](#enable-autonomous-edge)에 설명된 대로 설정을 껐다가 다시 켭니다.
3. **에이전트가 연결되어 있습니다.** 에이전트는 서버와 동기화할 때에만 설정을 받습니다.
4. **디바이스에서 서비스가 실행 중입니다.** 디바이스에서 다음을 실행합니다.

    ```shell
    systemctl is-active autonomous-edge.service
    ```

    Autonomous Edge가 실행 중이면 출력은 `active`입니다.

5. **에이전트가 서비스를 시작할 수 있었습니다.** 에이전트 로그에서 `autonomous-edge.service`를 찾습니다. [에이전트에서 로그 수집](agent-logs.md)을 참조하세요.
6. **디바이스가 네트워크에 연결할 수 있습니다.** Autonomous Edge는 연결 없이도 탐지하지만, 대시보드에는 도착한 데이터만 표시됩니다.

### 로그 > 디바이스가 회색으로 비활성화됨 { #logs-device-is-greyed-out }

App의 디바이스 모니터링은 macOS에서만 사용할 수 있습니다. Linux와 Windows에서는 이 메뉴 항목이 비활성화되어 있습니다.

### 대시보드 불러오기에 오류가 표시됨 { #load-dashboard-shows-an-error }

| 메시지 | 조치 |
|---|---|
| **사용자 이름과 비밀번호를 모두 입력하십시오.** | 두 필드를 모두 입력합니다. |
| **저장된 Grafana 자격 증명이 없습니다. 먼저 사용자 이름과 비밀번호를 입력하십시오.** | 아직 대시보드 로그인이 없습니다. 사용자 이름과 비밀번호를 입력하고 **대시보드 불러오기**를 클릭합니다. |
| **저장된 Grafana 레코드가 불완전합니다. 사용자 이름과 비밀번호를 입력한 후 다시 시도하십시오.** | 사용자 이름과 비밀번호를 입력하고 **대시보드 불러오기**를 다시 클릭합니다. |

### 재학습 또는 재설정이 적용되지 않음 { #retrain-or-reset-has-no-effect }

에이전트는 디바이스에서 Autonomous Edge가 실행 중일 때에만 요청을 Autonomous Edge에 전달할 수 있습니다. 위에 설명된 대로 서비스를 확인한 다음 요청을 다시 보냅니다.
