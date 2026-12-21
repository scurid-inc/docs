# 저장된 디바이스 데이터 보기 { #view-stored-device-data }

에이전트에 대해 데이터베이스에 저장된 레코드 수와 서명 검증에 실패한 레코드를 확인합니다.

이 페이지는 SQL 또는 NoSQL 데이터베이스에 데이터를 저장하는 에이전트를 다룹니다. MQTT로 전달하는 에이전트는 [데이터 흐름 모니터링](monitor-data-flow.md)을 참조하세요.

## Device Data 열기 { #open-device-data }

1. **Data > Device Data**를 엽니다.
2. **Database entries** 탭을 선택합니다.
3. 오른쪽 목록에서 에이전트를 선택합니다.
4. 왼쪽의 날짜 범위 선택기로 기간을 선택합니다.

새 항목을 불러오려면 에이전트 목록 옆의 새로 고침 버튼을 클릭합니다.

## 데이터베이스 항목 { #database-entries }

카운터는 선택한 에이전트와 기간을 대상으로 합니다.

| 카운터 | 의미 |
|---|---|
| **Total Database Entries** | 에이전트에 대해 저장된 모든 행. |
| **Valid Entries** | 서명이 에이전트의 ID로 검증되는 행. |
| **Invalid Entries** | 서명이 검증되지 않는 행. |

## 잘못된 항목 { #invalid-entries }

잘못된 항목이 있으면 **Invalid Entries** 아래에 나열됩니다. 항목을 펼치면 세부 정보를 볼 수 있습니다.

| 필드 | 의미 |
|---|---|
| **Row Number** | 데이터베이스에서의 행 번호. |
| **Full Entry Data** | 저장된 그대로의 데이터. |
| **Signature** | 행과 함께 전송된 서명. |
| **Data Collection Timestamp** | 에이전트가 데이터를 수집한 시점. |
| **Time Updated on Server** | 서버가 행을 저장한 시점. |

잘못된 항목은 저장된 데이터가 에이전트가 서명한 내용과 일치하지 않거나, 행이 다른 키로 서명되었음을 의미합니다. 기본적으로 서버는 이러한 행을 저장하고 앱 로그에 보고합니다. 이를 거부하려면 서버를 `-data-reject-invalid-signatures`로 시작하세요. [서버 플래그](../server/flags.md)를 참조하세요.

## 참고 항목 { #see-also }

- [디바이스 데이터 대상 선택](storage-destinations.md)
- [App 및 ID 로그](../app/logs.md)
