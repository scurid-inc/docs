다른 모든 애플리케이션과 마찬가지로 Scurid에서도 로깅은 필수적인 부분입니다. 특히 ID의 승인, 거부 등 ID에 대한 중요한 작업을 기록하는 데 각별히 신경을 썼습니다.  

로그는 App 안에서 바로 제공되며 Scurid Backend에 저장됩니다. 중요한 작업을 기록하는 것에 더해, 로그는 서명되며 어떤 종류의 변조도 방지할 수 있도록 필요할 때 검증할 수 있습니다.

로그는 크게 두 가지 범주로 나뉩니다.

* 애플리케이션(App) 로그: Scurid Platform App 애플리케이션의 운영 기록 모음입니다.
* ID 로그: 사용자 또는 백엔드가 ID 워크플로 처리를 수행할 때 별도로 기록됩니다.


## App 로그에 액세스 { #access-app-logs }

1. App을 실행하고 왼쪽에서 Logs 메뉴에 액세스합니다 ![로그](../img/v26-1-3/logs-menu-dark.png#only-dark) ![로그](../img/v26-1-3/logs-menu-light.png#only-light)
2. **App**을 클릭합니다 ![App 로그](../img/v26-1-3/app-log-dark.png#only-dark) ![App 로그](../img/v26-1-3/app-log-light.png#only-light)
3. App 로그는 다음 로그 수준으로 분류됩니다 ![로그 수준](../img/v26-1-3/app-log-levels-dark.png#only-dark) ![로그 수준](../img/v26-1-3/app-log-levels-light.png#only-light)
4. 로그는 이동하는 7일 범위로 자동 필터링되며, 날짜/시간 위젯에서 범위를 조정할 수 있습니다 ![위젯](../img/v26-1-3/log-edit-time-dark.png#only-dark) ![위젯](../img/v26-1-3/log-edit-time-light.png#only-light)
5. 자유 텍스트 검색창으로 검색합니다 ![검색](../img/v26-1-3/log-search-dark.png#only-dark) ![검색](../img/v26-1-3/log-search-light.png#only-light)

## ID 로그에 액세스 { #access-identity-logs }
1. Logs 메뉴 아래의 Identity 옵션을 클릭하여 최근 14일의 ID 로그를 나열합니다 ![ID 로그](../img/v26-1-3/identity-log-dark.png#only-dark) ![ID 로그](../img/v26-1-3/identity-log-light.png#only-light)
2. ID 로그에는 ID에 대해 수행된 모든 ID 워크플로 작업이 포함됩니다. 각 작업은 Platform ID로 서명되며, Platform ID는 각 고객의 Scurid 백엔드 배포에 바인딩된 고유한 ID입니다. 다음을 사용하여 로그를 검색합니다 ![검색 상자](../img/v26-1-3/identity-log-search-dark.png#only-dark) ![검색 상자](../img/v26-1-3/identity-log-search-light.png#only-light)
3. 더 큰 페이지 크기를 선택하지 않으면 각 페이지에 100개 항목이 표시됩니다. 다음으로 이동하면 더 볼 수 있습니다 ![페이지](../img/v26-1-3/log-pagination-dark.png#only-dark) ![페이지](../img/v26-1-3/log-pagination-light.png#only-light) 