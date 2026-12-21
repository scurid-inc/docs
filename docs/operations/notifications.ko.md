# 알림 { #notifications }

!!! warning "베타"
    v26.1.3 베타 빌드에서 사용할 수 있습니다. 정식 출시 전에 세부 사항이 변경될 수 있습니다.

App은 검토를 기다리는 디바이스, 원격 액세스 변경, 디바이스 데이터 및 서버 문제에 대한 실시간 알림을 표시합니다. 각 알림은 배너로 잠시 나타난 뒤 알림 센터에 남습니다.

## 요구 사항 { #requirements }

- Scurid App에 로그인되어 있어야 합니다. 알림은 로그인한 후부터 도착합니다.
- 설치형 Scurid App을 사용해야 합니다. App의 웹 빌드에서는 실시간 알림을 사용할 수 없습니다.

## 알림 센터 { #notification-center }

1. 종 아이콘을 클릭합니다. 종에 표시된 숫자는 읽지 않은 알림의 개수입니다.

**Notifications** 패널이 열리며, 최신 알림부터 **TODAY**와 **EARLIER**로 묶여 표시됩니다. 패널에는 최근 알림 50개가 보관됩니다.

| 목적 | 방법 |
|---|---|
| 읽지 않은 알림만 보기 | **Unread**를 클릭합니다. 모든 알림을 다시 보려면 **All**을 클릭합니다. |
| 알림 하나 읽기 | 알림을 클릭합니다. 세부 정보에 전체 메시지와 발생 시각이 표시됩니다. |
| 에이전트 또는 ID로 이동 | 세부 정보에서 **Open agent →** 또는 **Open identity →**를 클릭합니다. |
| 모두 읽음으로 표시 | **Mark all read**를 클릭합니다. |

알림을 읽음으로 표시해도 화면에 표시되는 방식만 바뀝니다. 아무것도 승인, 거부 또는 변경되지 않습니다. 검토를 기다리는 디바이스는 계속 대기 상태로 남습니다.

세부 정보에 **Agent unavailable** 또는 **Identity unavailable**이 표시되면 해당 에이전트나 ID를 열 수 없는 것입니다. 더 이상 사용자에게 제공되지 않거나 로드하지 못한 경우입니다. 다시 시도하려면 **Retry**를 클릭합니다.

## 알림 유형 { #notification-types }

### 에이전트 및 ID { #agents-and-identities }

| 알림 | 전송 시점 |
|---|---|
| **Agent review pending** | 에이전트가 등록되어 검토를 기다리고 있습니다. |
| **Agent approved** | 에이전트가 승인되어 연결할 수 있습니다. |
| **Agent rejected** | 에이전트가 거부되었습니다. |
| **Agent revoked** | 에이전트가 폐기되어 더 이상 연결할 수 없습니다. |
| **Agent verified** | 에이전트가 ID 검증을 통과했습니다. |
| **Agent updated** | 에이전트의 ID 레코드가 업데이트되었습니다. |
| **Agent removed** | 에이전트가 서버에서 제거되었습니다. |
| *이름* **rotated its identity** | 에이전트가 자신의 ID를 새 ID로 교체했습니다. |
| **Identity review pending** | 디바이스 ID가 검토를 기다리고 있습니다. |
| **Identity approved** | ID가 승인되었습니다. |
| **Identity rejected** | ID가 거부되었거나 폐기되었습니다. |
| **Identity verified** | ID가 검증을 통과했습니다. |
| **Identity updated** | ID의 레코드가 업데이트되었습니다. |
| **Identity removed** | ID가 서버에서 제거되었습니다. |

대기 중인 검토를 처리하려면 [디바이스 승인](../devices/approve-devices.md)을 참조하세요.

### 원격 액세스 { #remote-access }

| 알림 | 전송 시점 |
|---|---|
| **SSH connected** | 에이전트에 대한 SSH 세션이 수립되었습니다. |
| **SSH disconnected** | 에이전트에 대한 SSH 세션이 종료되었습니다. |
| **SSH Status:** *상태* | 에이전트의 SSH 상태가 변경되었습니다. |

[원격 액세스](../app/ssh.md)를 참조하세요.

### 디바이스 데이터 { #device-data }

이 알림에는 모두 에이전트 이름이 표시됩니다. 문제가 해소되면 두 번째 알림이 이어집니다.

| 알림 | 전송 시점 |
|---|---|
| *에이전트* **stopped uploading** | 에이전트에 레코드가 대기 중인데 서버가 5분 동안 하나도 확인하지 않았거나, 에이전트가 2분 동안 보고하지 않았습니다. |
| *에이전트* **data refused** | 서버가 에이전트의 레코드를 거부하고 있습니다. 예를 들어 서명이나 데이터 구조가 원인일 수 있습니다. |
| *에이전트* **outbox nearly full** | 에이전트의 미전송 레코드 버퍼가 80% 이상 찼습니다. |
| *구독자* **is behind on** *에이전트* | 구독자가 에이전트의 데이터보다 5분 넘게 뒤처져 있습니다. |
| *에이전트* **records expire unread** | 구독자를 기다리는 레코드가 보존 기간의 80% 넘게 경과했습니다. |

### 서버 { #server }

관리자는 **Server disk 90% full**이나 **Agents above normal capacity**와 같은 서버 경고도 받습니다. [서버 경고](server-performance.md#server-alerts)를 참조하세요.

## 배너 { #banners }

새 알림은 배너로 4초 동안 나타납니다. 배너 위에 마우스를 올려 두는 동안에는 배너가 사라지지 않습니다.

- 여러 알림이 한꺼번에 도착하면 배너 하나가 이를 요약합니다. 예: **3 new notifications**.
- App은 두 배너 사이에 최소 15초의 간격을 둡니다.
- 알림 센터가 열려 있는 동안에는 배너가 표시되지 않습니다.
- 배너를 일찍 닫으려면 닫기 아이콘을 클릭합니다.

에이전트나 ID에 대한 배너에는 **Open agent →** 또는 **Open identity →** 링크가 있습니다.

## 배너 일시 중지 { #pause-banners }

방해받고 싶지 않을 때는 배너를 일시 중지합니다. 읽지 않은 알림 수와 알림 센터는 계속 업데이트됩니다.

1. 알림 센터를 열거나 배너가 나타날 때까지 기다립니다.
2. **Pause banners**를 클릭합니다.
3. **15 minutes**, **1 hour** 또는 **Until I turn them on**을 선택합니다.

배너를 다시 켜려면 알림 센터를 열고 **Resume banners**를 클릭합니다.

일시 중지 중에 도착한 알림은 나중에 배너로 표시되지 않습니다. 알림 센터에서 확인하세요.
