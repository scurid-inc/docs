---
hide:
  - navigation
  - toc
---

<div class="sg" markdown>

# 전달 및 보존 { #delivery-and-retention }

Scurid Server가 구독자에게 레코드를 전달하는 방식과, 연결되지 않은 구독자를 위해 레코드가 대기하는 기간을 설정하는 방법을 설명합니다.

1. **일반 설정 열기.** **설정 > 일반**을 엽니다.
2. **일수 입력.** **데이터 보존**에 1에서 90 사이의 일수를 입력합니다.
3. **저장.** **저장**을 클릭합니다.

</div>
<script type="application/json" class="sg-data">
{"phone": false, "screens": [
  {"nav": "General", "title": "일반", "body": [
    {"t": "rows", "chevron": false, "items": [
      {"label": "고객 데이터 주소", "value": "mqtts://scurid.example.com:8883"}]},
    {"t": "field", "label": "데이터 보존", "value": "7"},
    {"t": "rows", "chevron": false, "items": [
      {"label": "구독자", "action": "관리"}]},
    {"t": "buttons", "items": [{"label": "저장", "primary": true}]}]},
  {"nav": "General", "title": "일반", "body": [
    {"t": "rows", "chevron": false, "items": [
      {"label": "고객 데이터 주소", "value": "mqtts://scurid.example.com:8883"}]},
    {"t": "field", "label": "데이터 보존", "value": "30", "hl": true},
    {"t": "rows", "chevron": false, "items": [
      {"label": "구독자", "action": "관리"}]},
    {"t": "buttons", "items": [{"label": "저장", "primary": true}]}]},
  {"nav": "General", "title": "일반", "body": [
    {"t": "rows", "chevron": false, "items": [
      {"label": "고객 데이터 주소", "value": "mqtts://scurid.example.com:8883"}]},
    {"t": "field", "label": "데이터 보존", "value": "30"},
    {"t": "rows", "chevron": false, "items": [
      {"label": "구독자", "action": "관리"}]},
    {"t": "buttons", "items": [{"label": "저장", "primary": true, "hl": true}]}]}
]}
</script>

!!! warning "베타"
    v26.1.3 베타 빌드에서 사용할 수 있습니다. 정식 출시 전에 세부 사항이 변경될 수 있습니다.

위 단계는 보존 기간을 설정합니다. 보존 기간의 역할은 [보존](#retention)을 참조하세요.

## 전달 보장 { #delivery-guarantees }

- **최소 한 번 전달.** QoS 1로 구독하세요. 확인 응답하지 않은 레코드는 늦어도 다음 연결 시 다시 전달됩니다.
- **스트림별 순서 보장.** 스트림은 한 에이전트가 데이터 구조의 한 버전으로 보내는 레코드의 모음입니다. 한 스트림의 레코드는 `seq` 순서대로 도착합니다. 서로 다른 스트림의 레코드는 섞여서 도착합니다.
- **중복.** 에이전트, 스트림, `seq`를 기준으로 중복을 제거하세요.
- **위치는 서버에 보관됩니다.** 서버는 각 스트림에서 마지막으로 확인 응답한 레코드를 기억합니다. 연결 끊김, 시스템 재시작 또는 서버 재시작 후에는 해당 레코드 다음부터 전달이 이어집니다. 이는 MQTT 세션에 의존하지 않으므로 클린 세션으로 연결하세요.
- **구독하지 않은 스트림은 대기합니다.** 구독하지 않은 토픽의 레코드는 구독할 때까지 보존 기간 내에서 서버에 남아 있습니다.

QoS 0으로 구독하면 최대 한 번 전달됩니다. 즉, 레코드는 전송되는 시점에 전달된 것으로 간주됩니다.

서버는 한 연결에서 확인 응답보다 최대 1024개의 레코드를 앞서 전송합니다. MQTT 5 클라이언트가 더 낮은 Receive Maximum을 알리면 서버는 그 값을 사용합니다.

## 보존 { #retention }

레코드는 1일에서 90일 사이의 보존 기간 동안 구독자를 기다립니다. 기본값은 7일입니다. 레코드는 해당 에이전트의 모든 구독자가 확인 응답했을 때 또는 기간이 끝났을 때 중 먼저 도래하는 시점에 제거됩니다.

비활성화된 구독자도 구독자로 간주됩니다. 레코드는 만료될 때까지 해당 구독자를 계속 기다립니다.

`seq`에 공백이 있으면 레코드가 전달되기 전에 만료되었거나, 에이전트가 업로드할 때 서버가 거부했다는 의미입니다. 공백은 누락된 데이터로 취급하세요. App은 구독자별로 이러한 레코드의 수를 **건너뜀**으로 표시하며, 레코드가 만료되기 전에 경고합니다. [데이터 흐름 모니터링](../monitor-data-flow.md)을 참조하세요.

## 보존 기간 설정 { #set-the-retention-period }

관리자 권한이 필요합니다.

단계는 이 페이지 상단의 가이드에 있습니다.

![Data retention in General settings](../../img/v26-1-3/ko/settings-data-subscribers-dark.png#only-dark) ![Data retention in General settings](../../img/v26-1-3/ko/settings-data-subscribers-light.png#only-light)

새 기간은 그 이후에 저장되는 레코드에 적용됩니다. 이미 서버에 있는 레코드는 저장될 때의 기간을 유지합니다.

보존 기간은 서버 전체에 적용되는 하나의 설정입니다. 모든 에이전트와 구독자에 적용됩니다.

## 새 구독자 { #new-subscribers }

새 구독자는 생성된 이후에 저장된 레코드를 수신합니다. 그 이전에 저장된 레코드는 전달되지 않습니다.
