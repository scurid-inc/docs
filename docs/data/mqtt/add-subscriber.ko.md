---
hide:
  - navigation
  - toc
---

<div class="sg" markdown>

# 구독자 추가 { #add-a-subscriber }

디바이스 데이터를 수신해야 하는 시스템마다 구독자를 생성하고 클라이언트 인증서를 발급합니다.

1. **일반 설정 열기.** **설정 > 일반**을 엽니다.
2. **구독자 관리.** **구독자** 행에서 **관리**를 클릭합니다.
3. **구독자 추가.** **구독자 추가**를 클릭합니다.
4. **이름 입력.** 최대 100자의 **이름**을 입력합니다. 예를 들어 수신 시스템의 이름을 사용합니다.
5. **조직 선택.** **조직**을 선택합니다. 어느 조직에도 속하지 않는 에이전트의 경우 **조직 없음**을 선택합니다.
6. **에이전트 선택.** **에이전트**에서 구독자가 데이터를 수신할 모든 에이전트를 선택합니다.
7. **형식 선택.** **메시지 형식**을 선택합니다.
8. **계속.** **계속**을 클릭합니다. App이 구독자를 생성하고 **클라이언트 인증서** 단계를 엽니다.

</div>
<script type="application/json" class="sg-data">
{"phone": false, "screens": [
  {"nav": "General", "title": "일반", "body": [
    {"t": "rows", "chevron": false, "items": [{"label": "고객 데이터 주소", "value": "mqtts://scurid.example.com:8883"}]},
    {"t": "field", "label": "데이터 보존", "value": "7"},
    {"t": "rows", "chevron": false, "items": [{"label": "구독자", "action": "관리"}]}]},
  {"nav": "General", "title": "일반", "body": [
    {"t": "rows", "chevron": false, "items": [{"label": "고객 데이터 주소", "value": "mqtts://scurid.example.com:8883"}]},
    {"t": "field", "label": "데이터 보존", "value": "7"},
    {"t": "rows", "chevron": false, "items": [{"label": "구독자", "action": "관리", "hl": true}]}]},
  {"nav": "General", "crumb": "일반", "title": "구독자", "body": [
    {"t": "buttons", "items": [{"label": "구독자 추가", "hl": true}]},
    {"t": "rows", "chevron": false, "items": [{"label": "Plant historian", "value": "Assembly floor · 에이전트 2개"}]}]},
  {"nav": "General", "crumb": "일반   /   구독자", "title": "구독자 추가", "body": [
    {"t": "field", "label": "이름", "value": "my-system", "hl": true},
    {"t": "select", "label": "조직", "placeholder": "선택"},
    {"t": "select", "label": "메시지 형식", "value": "Protobuf"}]},
  {"nav": "General", "crumb": "일반   /   구독자", "title": "구독자 추가", "body": [
    {"t": "field", "label": "이름", "value": "my-system"},
    {"t": "select", "label": "조직", "value": "Assembly floor", "hl": true},
    {"t": "select", "label": "메시지 형식", "value": "Protobuf"}]},
  {"nav": "General", "crumb": "일반   /   구독자", "title": "구독자 추가", "body": [
    {"t": "select", "label": "조직", "value": "Assembly floor"},
    {"t": "text", "text": "에이전트", "muted": true},
    {"t": "check", "label": "Line 01 Rover", "on": true, "hl": true},
    {"t": "check", "label": "Inspection arm", "on": true},
    {"t": "check", "label": "Ground station", "on": false}]},
  {"nav": "General", "crumb": "일반   /   구독자", "title": "구독자 추가", "body": [
    {"t": "field", "label": "이름", "value": "my-system"},
    {"t": "select", "label": "조직", "value": "Assembly floor"},
    {"t": "select", "label": "메시지 형식", "value": "Protobuf", "hl": true}]},
  {"nav": "General", "crumb": "일반   /   구독자", "title": "구독자 추가", "body": [
    {"t": "select", "label": "조직", "value": "Assembly floor"},
    {"t": "select", "label": "메시지 형식", "value": "Protobuf"},
    {"t": "buttons", "items": [{"label": "계속", "primary": true, "hl": true}]}]}
]}
</script>

!!! warning "베타"
    v26.1.3 베타 빌드에서 사용할 수 있습니다. 정식 출시 전에 세부 사항이 변경될 수 있습니다.

이 과정을 마치면 해당 시스템이 연결하는 데 필요한 파일과 설정을 갖추게 됩니다.

## 시작하기 전에 { #before-you-begin }

- Scurid App에 관리자로 로그인되어 있어야 합니다. 다른 사용자에게는 이 설정이 보이지 않습니다.
- 승인된 에이전트 중 하나 이상이 데이터 대상으로 **MQTT**를 사용해야 합니다. [디바이스 데이터 대상 선택](../storage-destinations.md)을 참조하세요.
- **설정 > 일반**에 **고객 데이터 주소** 행이 표시되어야 합니다. 표시되지 않으면 서버가 MQTT 전달을 제공하지 않는 것입니다.

구독자는 한 조직의 에이전트에서 데이터를 수신합니다. 여러 조직의 에이전트를 같은 시스템으로 전달하려면 조직마다 구독자를 하나씩 생성하세요.

## 구독자 생성 { #create-the-subscriber }

단계는 이 페이지 상단의 가이드에 있습니다. App에서 **구독자** 행과 구독자 목록은 다음과 같습니다:

![Subscribers row in General settings](../../img/v26-1-3/ko/settings-data-subscribers-dark.png#only-dark) ![Subscribers row in General settings](../../img/v26-1-3/ko/settings-data-subscribers-light.png#only-light)

![Subscribers list](../../img/v26-1-3/ko/subscribers-list-dark.png#only-dark) ![Subscribers list](../../img/v26-1-3/ko/subscribers-list-light.png#only-light)

App은 구독자 이름을 따서 인증서 파일의 이름을 지정합니다. 예를 들어 `my-system`은 `my-system.crt`가 됩니다. **조직** 목록에는 MQTT 에이전트가 있는 조직이 표시됩니다.

App이 구독자를 생성하고 **클라이언트 인증서** 단계를 엽니다.

!!! note
    구독자가 생성된 후에는 App에서 구독자의 에이전트나 메시지 형식을 변경할 수 없습니다. 변경하려면 구독자를 삭제하고 다시 추가하세요. 나중에 MQTT로 설정한 에이전트는 기존 구독자에 추가되지 않습니다.

## 메시지 형식 선택 { #choose-the-message-format }

형식은 구독자가 수신하는 모든 메시지에 적용됩니다.

| 형식 | 메시지 페이로드 | 선택 시기 |
|---|---|---|
| **Protobuf** | 바이너리 Protobuf 인코딩의 레코드. 기본값입니다. | 시스템이 Protobuf를 디코딩하는 경우. 메시지 크기가 더 작습니다. |
| **JSON** | JSON 객체 형태의 레코드. 바이너리 필드는 Base64입니다. | 생성된 코드 없이 메시지를 읽으려는 경우. |

두 형식 모두 동일한 서명된 레코드를 담고 있습니다. [메시지 형식](message-format.md)을 참조하세요.

## 클라이언트 인증서 발급 { #issue-a-client-certificate }

구독자는 이 Scurid Server가 서명한 클라이언트 인증서로 인증합니다. 인증서를 받는 방법은 두 가지입니다.

| 옵션 | 개인 키가 생성되는 위치 | 사용 시기 |
|---|---|---|
| **CSR 업로드** (권장) | 수신 시스템. 개인 키가 시스템 밖으로 나가지 않습니다. | 시스템 소유자가 인증서 서명 요청을 생성할 수 있는 경우. |
| **키 및 인증서 생성** | Scurid Server. 한 번만 다운로드할 수 있습니다. | 테스트 등을 위해 동작하는 인증서가 당장 필요한 경우. |

두 경우 모두 **유효 기간**에서 인증서의 유효 기간을 선택합니다. **30일**, **90일**, **1년**, **2년** 또는 **3년** 중에서 선택할 수 있으며 기본값은 1년입니다.

## CSR 업로드 { #upload-a-csr }

1. 수신 시스템에서 개인 키와 인증서 서명 요청(CSR)을 생성합니다.

    ```shell
    openssl req -new -newkey ec -pkeyopt ec_paramgen_curve:P-256 \
      -pkeyopt ec_param_enc:named_curve -nodes \
      -keyout my-system.key -out my-system.csr -subj "/CN=my-system"
    ```

    서버가 CSR의 주체(subject)를 교체하므로 여기에 어떤 이름을 넣어도 상관없습니다. 허용되는 키는 ECDSA P-256, P-384, P-521, 2048비트 이상의 RSA, Ed25519입니다.

2. App에서 **CSR 업로드**를 선택합니다.
3. **파일 선택**을 클릭하고 `my-system.csr`을 선택하거나 그 내용을 붙여 넣습니다.
4. **유효 기간**을 선택합니다.
5. **인증서 발급**을 클릭합니다.
6. **인증서 저장**과 **Scurid CA 저장**을 클릭합니다.
7. **완료**를 클릭합니다.

인증서와 `scurid-ca.pem`을 수신 시스템의 소유자에게 보냅니다. 개인 키 `my-system.key`는 수신 시스템에 그대로 남습니다.

## 키와 인증서 생성 { #generate-a-key-and-certificate }

1. **키 및 인증서 생성**을 선택합니다.
2. **유효 기간**을 선택합니다.
3. **인증서 발급**을 클릭합니다.
4. **인증서 저장**, **개인 키 저장**, **Scurid CA 저장**을 클릭합니다.
5. **완료**를 클릭합니다.

!!! warning
    개인 키는 한 번만 표시됩니다. Scurid는 사본을 보관하지 않습니다. 분실한 경우 새 인증서를 발급하세요.

세 개의 파일을 보안 채널을 통해 수신 시스템의 소유자에게 전달합니다.

### 수신 시스템에 필요한 항목 { #what-the-receiving-system-needs }

**인증서가 발급되었습니다** 화면의 **연결** 아래에 필요한 모든 항목이 나열됩니다.

| 항목 | 확인 위치 |
|---|---|
| 주소 | 화면의 **주소**, 그리고 **설정 > 일반**의 **고객 데이터 주소**. |
| 토픽 | 화면의 **토픽**. 예: `scurid/v1/data/<organization>/#`. |
| Scurid CA 인증서 | `scurid-ca.pem`. **설정 > 일반**의 **Scurid CA 인증서** 행에서도 다운로드할 수 있습니다. |
| 클라이언트 인증서 | 저장한 `.crt` 파일. |
| 개인 키 | CSR 단계의 `my-system.key`, 또는 저장한 `.key` 파일. |

[MQTT 클라이언트 연결](connect-client.md)로 계속 진행하세요.

## 인증서 갱신 또는 폐기 { #renew-or-revoke-a-certificate }

**설정 > 일반 > 구독자**에서 구독자를 엽니다. **인증서** 카드에는 현재 인증서의 상태가 표시됩니다. 예를 들어 **(날짜)까지 유효**, **(일수)일 후 만료**, **만료됨** 또는 **인증서 없음**이 표시됩니다.

갱신하려면:

1. **갱신**을 클릭합니다.
2. 첫 인증서를 발급할 때와 마찬가지로 새 CSR을 업로드하거나 새 키를 생성합니다.
3. **인증서 발급**을 클릭합니다.

이전 인증서는 만료될 때까지 계속 동작하므로 수신 시스템은 다운타임 없이 새 인증서로 전환할 수 있습니다.

개인 키를 분실한 경우 등 인증서를 폐기하려면, 인증서를 갱신하면서 **인증서 발급**을 클릭하기 전에 **현재 인증서를 지금 폐기**를 선택합니다. 폐기된 인증서를 사용하는 연결은 즉시 종료됩니다.

## 구독자 비활성화 또는 삭제 { #disable-or-delete-a-subscriber }

**설정 > 일반 > 구독자**에서 구독자를 엽니다.

| 작업 | 결과 |
|---|---|
| **사용 안 함** | 구독자의 연결이 즉시 끊기며 다시 연결할 수 없습니다. 인증서는 유효한 상태로 유지됩니다. 레코드는 [보존 기간](delivery-and-retention.md)까지 구독자를 계속 기다립니다. 다시 연결할 수 있게 하려면 **사용**을 클릭합니다. |
| **삭제** | 구독자와 해당 전달 위치가 제거되고 인증서가 더 이상 동작하지 않습니다. 이 작업은 되돌릴 수 없습니다. |

## 참고 항목 { #see-also }

- [MQTT 클라이언트 연결](connect-client.md)
- [전달 및 보존](delivery-and-retention.md)
- [데이터 흐름 모니터링](../monitor-data-flow.md)
