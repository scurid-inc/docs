---
hide:
  - navigation
  - toc
---

<div class="sg" markdown>

# 로그 검색 및 필터링 { #search-and-filter-logs }

App 로그를 수준과 시간 범위로 필터링하고 검색합니다.

1. **App 로그 열기.** App을 실행하고 왼쪽의 **로그** 메뉴에서 **앱**을 클릭합니다.
2. **로그 수준 선택.** **유형 기준 정렬**에서 로그 수준을 선택합니다: **All**, **Info**, **Warn**, **Debug**, **Trace** 또는 **Error**.
3. **시간 범위 조정.** 로그는 이동하는 7일 범위로 필터링됩니다. 범위를 조정하려면 **시간 편집**을 클릭합니다.
4. **로그 검색.** **로그 메시지 검색**에 입력하여 자유 텍스트로 검색합니다.

</div>
<script type="application/json" class="sg-data">
{"phone": false, "screens": [
  {"nav": "App", "title": "앱", "body": [{"t": "buttons", "items": [{"label": "시간 편집  2026-12-19 - 2026-12-26  (UTC)"}]}, {"t": "select", "label": "유형 기준 정렬", "value": "All"}, {"t": "table", "mono": false, "head": ["유형", "날짜", "메시지"], "rows": [["Info", "2026-12-26 09:40:12 UTC", "Agent connected"], ["Warn", "2026-12-26 09:38:51 UTC", "Connection restored"]]}]},
  {"nav": "App", "title": "앱", "body": [{"t": "buttons", "items": [{"label": "시간 편집  2026-12-19 - 2026-12-26  (UTC)"}]}, {"t": "select", "label": "유형 기준 정렬", "value": "Error", "hl": true}, {"t": "table", "mono": false, "head": ["유형", "날짜", "메시지"], "rows": [["Error", "2026-12-26 09:38:02 UTC", "Connection lost"]]}]},
  {"nav": "App", "title": "앱", "body": [{"t": "buttons", "items": [{"label": "시간 편집  2026-12-19 - 2026-12-26  (UTC)", "hl": true}]}, {"t": "select", "label": "유형 기준 정렬", "value": "All"}, {"t": "table", "mono": false, "head": ["유형", "날짜", "메시지"], "rows": [["Info", "2026-12-26 09:40:12 UTC", "Agent connected"], ["Warn", "2026-12-26 09:38:51 UTC", "Connection restored"]]}]},
  {"nav": "App", "title": "앱", "body": [{"t": "buttons", "items": [{"label": "시간 편집  2026-12-19 - 2026-12-26  (UTC)"}]}, {"t": "field", "value": "connection", "hl": true}, {"t": "table", "mono": false, "head": ["유형", "날짜", "메시지"], "rows": [["Warn", "2026-12-26 09:38:51 UTC", "Connection restored"], ["Error", "2026-12-26 09:38:02 UTC", "Connection lost"]]}]}
]}
</script>

다른 모든 애플리케이션과 마찬가지로 Scurid에서도 로깅은 필수적인 부분입니다. 특히 ID의 승인, 거부 등 ID에 대한 중요한 작업을 기록하는 데 각별히 신경을 썼습니다.  

로그는 App 안에서 바로 제공되며 Scurid Backend에 저장됩니다. 중요한 작업을 기록하는 것에 더해, 로그는 서명되며 어떤 종류의 변조도 방지할 수 있도록 필요할 때 검증할 수 있습니다.

로그는 크게 두 가지 범주로 나뉩니다.

* 애플리케이션(App) 로그: Scurid Platform App 애플리케이션의 운영 기록 모음입니다.
* ID 로그: 사용자 또는 백엔드가 ID 워크플로 처리를 수행할 때 별도로 기록됩니다.

## App 로그에 액세스 { #access-app-logs }

단계는 이 페이지 상단의 가이드에 있습니다.

왼쪽의 로그 메뉴:

![로그](../img/v26-1-3/ko/logs-menu-dark.png#only-dark) ![로그](../img/v26-1-3/ko/logs-menu-light.png#only-light)

**앱** 로그:

![App 로그](../img/v26-1-3/ko/app-log-dark.png#only-dark) ![App 로그](../img/v26-1-3/ko/app-log-light.png#only-light)

App 로그는 다음 로그 수준으로 분류됩니다:

![로그 수준](../img/v26-1-3/ko/app-log-levels-dark.png#only-dark) ![로그 수준](../img/v26-1-3/ko/app-log-levels-light.png#only-light)

로그는 이동하는 7일 범위로 자동 필터링되며, 날짜/시간 위젯에서 범위를 조정할 수 있습니다:

![위젯](../img/v26-1-3/ko/log-edit-time-dark.png#only-dark) ![위젯](../img/v26-1-3/ko/log-edit-time-light.png#only-light)

자유 텍스트 검색창으로 검색합니다:

![검색](../img/v26-1-3/ko/log-search-dark.png#only-dark) ![검색](../img/v26-1-3/ko/log-search-light.png#only-light)

## ID 로그에 액세스 { #access-identity-logs }
1. 로그 메뉴 아래의 아이덴티티 옵션을 클릭하여 최근 14일의 ID 로그를 나열합니다 ![ID 로그](../img/v26-1-3/ko/identity-log-dark.png#only-dark) ![ID 로그](../img/v26-1-3/ko/identity-log-light.png#only-light)
2. ID 로그에는 ID에 대해 수행된 모든 ID 워크플로 작업이 포함됩니다. 각 작업은 Platform ID로 서명되며, Platform ID는 각 고객의 Scurid 백엔드 배포에 바인딩된 고유한 ID입니다. 다음을 사용하여 로그를 검색합니다 ![검색 상자](../img/v26-1-3/ko/identity-log-search-dark.png#only-dark) ![검색 상자](../img/v26-1-3/ko/identity-log-search-light.png#only-light)
3. 더 큰 페이지 크기를 선택하지 않으면 각 페이지에 100개 항목이 표시됩니다. 다음으로 이동하면 더 볼 수 있습니다 ![페이지](../img/v26-1-3/ko/log-pagination-dark.png#only-dark) ![페이지](../img/v26-1-3/ko/log-pagination-light.png#only-light) 