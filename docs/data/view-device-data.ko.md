---
hide:
  - navigation
  - toc
---

<div class="sg" markdown>

# 저장된 디바이스 데이터 보기 { #view-stored-device-data }

에이전트에 대해 데이터베이스에 저장된 레코드 수와 서명 검증에 실패한 레코드를 확인합니다.

1. **디바이스 데이터 열기.** **데이터 > 디바이스 데이터**를 엽니다.
2. **데이터베이스 항목 열기.** **데이터베이스 항목** 탭을 선택합니다.
3. **에이전트 선택.** 오른쪽 목록에서 에이전트를 선택합니다.
4. **기간 선택.** 왼쪽의 날짜 범위 선택기로 기간을 선택합니다.

</div>
<script type="application/json" class="sg-data">
{"phone": false, "screens": [
  {"nav": "Device Data", "title": "디바이스 데이터", "body": [
    {"t": "tabs", "items": ["영상 배치", "데이터베이스 항목", "MQTT 전달", "데이터 흐름"], "on": 0}]},
  {"nav": "Device Data", "title": "디바이스 데이터", "body": [
    {"t": "tabs", "items": ["영상 배치", "데이터베이스 항목", "MQTT 전달", "데이터 흐름"], "on": 0, "hl": 1}]},
  {"nav": "Device Data", "title": "디바이스 데이터", "body": [
    {"t": "tabs", "items": ["영상 배치", "데이터베이스 항목", "MQTT 전달", "데이터 흐름"], "on": 1},
    {"t": "buttons", "items": [{"label": "2026-12-13 - 2026-12-27", "primary": true}]},
    {"t": "select", "value": "Line 01 Rover", "hl": true},
    {"t": "rows", "chevron": false, "items": [
      {"label": "전체 데이터베이스 항목:", "value": "1204"},
      {"label": "유효한 항목:", "value": "1204"}]}]},
  {"nav": "Device Data", "title": "디바이스 데이터", "body": [
    {"t": "tabs", "items": ["영상 배치", "데이터베이스 항목", "MQTT 전달", "데이터 흐름"], "on": 1},
    {"t": "buttons", "items": [{"label": "2026-12-13 - 2026-12-27", "primary": true, "hl": true}]},
    {"t": "select", "value": "Line 01 Rover"},
    {"t": "rows", "chevron": false, "items": [
      {"label": "전체 데이터베이스 항목:", "value": "1204"},
      {"label": "유효한 항목:", "value": "1204"}]}]}
]}
</script>

이 페이지는 SQL 또는 NoSQL 데이터베이스에 데이터를 저장하는 에이전트를 다룹니다. MQTT로 전달하는 에이전트는 [데이터 흐름 모니터링](monitor-data-flow.md)을 참조하세요.

## 디바이스 데이터 열기 { #open-device-data }

단계는 이 페이지 상단의 가이드에 있습니다.

새 항목을 불러오려면 에이전트 목록 옆의 새로 고침 버튼을 클릭합니다.

## 데이터베이스 항목 { #database-entries }

카운터는 선택한 에이전트와 기간을 대상으로 합니다.

| 카운터 | 의미 |
|---|---|
| **전체 데이터베이스 항목** | 에이전트에 대해 저장된 모든 행. |
| **유효한 항목** | 서명이 에이전트의 ID로 검증되는 행. |
| **잘못된 항목** | 서명이 검증되지 않는 행. |

## 잘못된 항목 { #invalid-entries }

잘못된 항목이 있으면 **잘못된 항목** 아래에 나열됩니다. 항목을 펼치면 세부 정보를 볼 수 있습니다.

| 필드 | 의미 |
|---|---|
| **행 번호** | 데이터베이스에서의 행 번호. |
| **항목 전체 데이터** | 저장된 그대로의 데이터. |
| **서명** | 행과 함께 전송된 서명. |
| **데이터 수집 타임스탬프** | 에이전트가 데이터를 수집한 시점. |
| **서버 업데이트 시간** | 서버가 행을 저장한 시점. |

잘못된 항목은 저장된 데이터가 에이전트가 서명한 내용과 일치하지 않거나, 행이 다른 키로 서명되었음을 의미합니다. 기본적으로 서버는 이러한 행을 저장하고 앱 로그에 보고합니다. 이를 거부하려면 서버를 `-data-reject-invalid-signatures`로 시작하세요. [서버 플래그](../server/flags.md)를 참조하세요.

## 참고 항목 { #see-also }

- [디바이스 데이터 대상 선택](storage-destinations.md)
- [App 및 ID 로그](../app/logs.md)
