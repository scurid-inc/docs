# iPhone 및 iPad에서 Scurid App 사용 { #use-the-scurid-app-on-iphone-and-ipad }

!!! note "제공 현황"
    iPhone용 Scurid App은 v26.1.3.0부터 덴마크, 독일, 일본, 한국에서 정식 제공됩니다.

    App Store에서 받을 수 있습니다: [App Store의 Scurid](https://apps.apple.com/kr/app/scurid/id6826872327). iOS 17.0 이상이 필요합니다.

데스크톱 App에서 생성한 QR 코드를 스캔하여 모바일 App을 서버에 연결한 다음 기존 계정으로 로그인합니다.

## 시작하기 전에 { #before-you-begin }

- 모바일에서 사용할 서버에 연결된 데스크톱 Scurid App이 필요합니다.
- 해당 서버의 사용자 계정이 필요합니다. QR 코드에는 서버 주소와 포트만 들어 있으며, 로그인까지 처리하지는 않습니다.
- iPhone 또는 iPad에서 데스크톱 App에 표시된 서버 주소와 포트에 접근할 수 있어야 합니다.

## 연결 QR 코드 생성 { #generate-the-connection-qr-code }

1. 데스크톱 App에서 **Settings > General**로 이동합니다.
2. **URL**과 **Port**에 iPhone 또는 iPad가 서버에 접근할 때 사용할 주소가 표시되는지 확인합니다.
3. **Generate QR code for mobile app**을 클릭합니다.

**Scan this with your Scurid mobile app**이라는 제목의 대화 상자에 QR 코드가 표시됩니다. 스캔하는 동안 대화 상자를 열어 두세요.

이미 다른 기기에서 모바일 App을 사용 중이라면 그 기기에서 코드를 표시할 수도 있습니다. **Settings > Server connection**으로 이동하여 **Generate QR code**를 탭합니다.

## 코드 스캔 및 로그인 { #scan-the-code-and-sign-in }

1. iPhone 또는 iPad에서 Scurid App을 엽니다.
2. 로그인 화면에서 **Change server information**을 탭합니다.
3. **Scan server QR**을 탭하고 데스크톱 화면의 코드를 스캔합니다. 저장된 코드 이미지를 선택할 수도 있습니다.
4. 자동으로 입력된 **Server address**와 **Port**를 확인한 다음 계속 진행합니다.
5. 데스크톱에서와 같은 방식으로 **Master Passphrase** 또는 **Username & Password**로 로그인합니다.

스캔에 성공하면 App에 "Server details filled in. Review them, then continue."가 표시됩니다.

서버에 초대받았지만 아직 계정을 만들지 않았다면 로그인 화면에서 **Accept your invitation**을 탭합니다. 이어서 나타나는 **Server Configuration** 화면에도 동일한 **Scan server QR** 버튼이 있습니다.

## 모바일에서 할 수 있는 작업 { #what-you-can-do-on-mobile }

모바일 App에는 네 개의 탭이 있습니다.

| 탭 | 할 수 있는 작업 |
|---|---|
| **Agents** | 에이전트를 검색하고, 조직별로 필터링하고, 정렬합니다. 에이전트를 열면 **Overview**, **General info**, **Context**, **Camera**, **Video delivery**, **Identities**, **User Access**, **Organization** 및 런타임 플래그를 볼 수 있습니다. **Agent actions**를 사용하여 에이전트를 승인, 재검증 또는 폐기합니다. 여러 에이전트를 선택하여 한꺼번에 승인하거나 폐기할 수 있습니다. |
| **Identities** | 이름 또는 태그로 검색합니다. ID를 열어 세부 정보를 확인하고, **Store locally**를 설정하고, 태그를 할당합니다. 여러 ID를 선택하여 한꺼번에 승인하거나 폐기할 수 있습니다. |
| **Manage** | **Users**, **Roles** 및 **Organizations**. |
| **Settings** | **Server connection**(SSH 포트 및 연결 QR 코드), **Identity approval**(**Auto Approve** 설정), **Server**(부하 및 용량, 관리자용) 및 **Log out**. |

![Agents](../img/v26-1-3/ios-agents-dark.png#only-dark){ width=150 }![Agents](../img/v26-1-3/ios-agents-light.png#only-light){ width=150 }
![Identities](../img/v26-1-3/ios-identities-dark.png#only-dark){ width=150 }![Identities](../img/v26-1-3/ios-identities-light.png#only-light){ width=150 }
![Manage](../img/v26-1-3/ios-manage-dark.png#only-dark){ width=150 }![Manage](../img/v26-1-3/ios-manage-light.png#only-light){ width=150 }
![Settings](../img/v26-1-3/ios-settings-dark.png#only-dark){ width=150 }![Settings](../img/v26-1-3/ios-settings-light.png#only-light){ width=150 }

모바일 App은 서버에서 보낸 알림도 표시합니다.

**Settings > Server connection**에서 서버 URL, 포트 및 토큰 만료는 읽기 전용입니다. 다른 서버에 연결하려면 로그아웃한 다음 로그인 화면에서 **Change server information**을 탭합니다.

## 문제 해결 { #troubleshooting }

| 메시지 | 조치 방법 |
|---|---|
| "This QR code does not contain valid Scurid server details. Your entries have not changed." | 코드가 Scurid 연결 코드가 아니거나, 코드의 주소 또는 포트가 유효하지 않습니다. 데스크톱 App의 **Settings > General**에서 새 코드를 생성하세요. |
| "QR scanning could not open. Try again or enter your server details manually." | 다시 시도하거나 **Server address**와 **Port**를 직접 입력하세요. 데스크톱의 **Settings > General**에 표시된 **URL**과 **Port**를 사용합니다. |
| "No data available to generate QR code." (데스크톱) | 데스크톱 App에 코드에 넣을 연결 정보가 없습니다. **Settings > General**에서 **URL**과 **Port**를 확인하세요. |

스캔은 되지만 로그인할 수 없다면 iPhone 또는 iPad에서 코드에 들어 있는 주소에 접근할 수 있는지 확인하세요. 데스크톱 App이 `localhost`에 연결된 상태에서 생성한 코드는 해당 컴퓨터에서만 작동합니다.
