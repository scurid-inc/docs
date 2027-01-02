---
hide:
  - navigation
  - toc
---

<div class="sg" markdown>

# 데이터 구조 정의 { #define-data-structures }

디바이스가 전송하는 필드를 기술하는 데이터 구조를 생성합니다.

1. **스토리지 메타데이터 열기.** **데이터 > 스토리지 메타데이터**를 엽니다.
2. **구조 시작.** **새 데이터 구조**를 클릭합니다.
3. **이름 입력.** **이름**을 입력합니다. App에서는 나중에 구조의 이름을 바꿀 수 없습니다.
4. **필드 추가.** **필드**에서 템플릿에 필드를 추가합니다. 자유 형식 구조를 만들려면 템플릿을 그대로 둡니다.
5. **생성.** **생성**을 클릭합니다.

</div>
<script type="application/json" class="sg-data">
{"phone": false, "screens": [
  {"nav": "Storage Metadata", "title": "스토리지 메타데이터", "body": [
    {"t": "select", "label": "데이터 구조", "value": "line_status"},
    {"t": "buttons", "items": [{"label": "새 데이터 구조", "primary": true}]}]},
  {"nav": "Storage Metadata", "title": "스토리지 메타데이터", "body": [
    {"t": "select", "label": "데이터 구조", "value": "line_status"},
    {"t": "buttons", "items": [{"label": "새 데이터 구조", "primary": true, "hl": true}]}]},
  {"nav": "Storage Metadata", "title": "스토리지 메타데이터", "body": [
    {"t": "text", "text": "새 데이터 구조"},
    {"t": "field", "label": "이름", "value": "my_sensor", "hl": true},
    {"t": "text", "text": "필드", "muted": true},
    {"t": "text", "text": "{\"agent_did\": \"STRING\", …}", "mono": true}]},
  {"nav": "Storage Metadata", "title": "스토리지 메타데이터", "body": [
    {"t": "text", "text": "새 데이터 구조"},
    {"t": "field", "label": "이름", "value": "my_sensor"},
    {"t": "text", "text": "필드", "muted": true},
    {"t": "text", "text": "{\"agent_did\": \"STRING\", … \"temperature\": \"FLOAT\"}", "mono": true, "hl": true},
    {"t": "text", "text": "INT · STRING · DECIMAL · BOOL · FLOAT", "muted": true}]},
  {"nav": "Storage Metadata", "title": "스토리지 메타데이터", "body": [
    {"t": "text", "text": "새 데이터 구조"},
    {"t": "field", "label": "이름", "value": "my_sensor"},
    {"t": "text", "text": "필드", "muted": true},
    {"t": "text", "text": "{\"agent_did\": \"STRING\", … \"temperature\": \"FLOAT\"}", "mono": true},
    {"t": "buttons", "items": [{"label": "취소"}, {"label": "생성", "primary": true, "hl": true}]}]}
]}
</script>

데이터 구조는 Scurid App에서 한 번 생성하여 에이전트에 할당하고, 필드가 변경되면 새 버전을 저장합니다.

App에서 데이터 구조는 **스토리지 메타데이터** 페이지에 있습니다.

## 타입 지정 구조와 자유 형식 구조 { #typed-and-free-form-structures }

데이터 구조는 각 필드 이름을 타입에 매핑하는 JSON 객체입니다.

```json
{
  "agent_did": "STRING",
  "agent_timestamp": "INT",
  "agent_signature": "STRING",
  "agent_raw_data": "STRING",
  "temperature": "FLOAT",
  "status": "STRING"
}
```

처음 네 개의 필드는 예약되어 있습니다. Scurid가 저장되는 모든 행에 이 필드를 채우므로 디바이스는 이 필드를 전송해서는 안 됩니다. 이 필드를 나열하는 경우 위에 표시된 타입을 그대로 유지하세요.

| 종류 | 필드 | 디바이스가 전송할 수 있는 내용 |
|---|---|---|
| **형식 지정** | 예약 필드와 직접 정의한 필드. | 직접 정의한 필드만 포함하는 평면 JSON 객체. 각 값은 해당 타입에 맞아야 합니다. 필드는 생략할 수 있습니다. |
| **자유 형식** | 예약 필드만. | 예약 필드를 포함하지 않는 모든 JSON 객체. |

### 필드 타입 { #field-types }

| 타입 | 허용되는 값 |
|---|---|
| `INT` | 64비트 정수 범위의 정수. |
| `FLOAT` | 숫자. |
| `DECIMAL` | 숫자, 또는 정밀도를 유지하기 위해 십진수를 담은 문자열. |
| `STRING` | 문자열. |
| `BOOL` | `true` 또는 `false`. |

`null`은 모든 타입에 허용됩니다.

### 필드 이름 { #field-names }

필드 이름은 문자 또는 `_`로 시작하며 문자, 숫자, `_`, `$`만 포함할 수 있습니다. 두 이름이 대소문자만 다른 경우는 허용되지 않습니다.

## 구조 생성 { #create-a-structure }

단계는 이 페이지 상단의 가이드에 있습니다.

**필드**의 템플릿에는 네 개의 예약 필드가 이미 들어 있습니다.

App은 구조가 버전 1로 저장되었음을 확인하고 **형식 지정** 또는 **자유 형식** 배지와 함께 표시합니다.

## 필드 편집 및 새 버전 저장 { #edit-fields-and-save-a-new-version }

저장된 버전은 변경되지 않습니다. 필드를 편집하면 같은 이름으로 다음 버전이 생성됩니다.

1. **데이터 > 스토리지 메타데이터**를 엽니다.
2. **데이터 구조**에서 구조를 선택합니다.
3. **필드 편집**을 클릭합니다.
4. 필드를 변경합니다.
5. **새 버전으로 저장**을 클릭합니다.

**버전** 목록에는 모든 버전이 최신순으로 표시되며, 각 버전에서 추가(`+`), 제거(`−`) 또는 타입 변경(`~`)된 내용이 함께 표시됩니다. **버전**에서 항목을 선택하면 이전 버전의 필드와 해당 버전을 사용하는 에이전트 수를 볼 수 있습니다.

에이전트는 할당받은 버전을 유지합니다. 새 버전은 직접 할당하기 전까지 에이전트에 적용되지 않습니다.

## 에이전트에 구조 할당 { #assign-a-structure-to-an-agent }

구조는 에이전트의 데이터 대상을 설정할 때 할당합니다.

1. **디바이스 > 에이전트**를 열고 에이전트를 선택합니다.
2. **데이터 스토리지** 탭을 엽니다.
3. **데이터 스키마 템플릿**에서 구조를 선택합니다. MQTT 대상의 경우 **버전**도 선택합니다.
4. **업데이트**를 클릭합니다.

이 탭의 다른 설정은 [디바이스 데이터 대상 선택](storage-destinations.md)을 참조하세요.

MQTT 대상의 경우 나중에 다시 돌아와 다른 구조나 버전을 선택할 수 있습니다. 각 레코드에는 전송 시 사용된 구조의 이름과 버전이 담겨 있으므로 구독자가 이를 구분할 수 있습니다. 데이터베이스 대상의 경우 저장한 후에는 구조를 변경할 수 없습니다.

## 구조 검사의 엄격성 { #how-strictly-structures-are-checked }

| 대상 | 구조에 맞지 않는 행 |
|---|---|
| MQTT | 거부됩니다. 에이전트가 호출을 거부하므로 디바이스가 오류를 확인하게 됩니다. |
| SQL 또는 NoSQL 데이터베이스 | 저장되고 앱 로그에 보고됩니다. 이러한 행을 거부하고 필드 이름이나 타입이 잘못된 구조도 거부하려면 서버를 `-strict-data-schemas`로 시작하세요. |

[서버 플래그](../server/flags.md)를 참조하세요.
