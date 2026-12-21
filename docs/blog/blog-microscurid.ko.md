<img style="width:75px;" src="docs/img/reishi_mitani_profile_photo.png"> <span style="color:gray">작성자: Reishi Mitani, 소프트웨어 엔지니어, 인턴 </span>.

이 튜토리얼에서는 microscurid-c 라이브러리로 디바이스 ID를 생성하고 Scurid App에서 이를 승인하는 과정을 간략하게 살펴봅니다.

## 초기 설정 및 사전 요구 사항 { #initial-setup-pre-requisite }

시작하기 전에 Scurid에서 최초 1회의 사용자 온보딩을 마쳤는지 확인하세요. [빠른 시작 가이드](../quickstart/quickstart-on-premise.md)를 참조하세요. 

microscurid-c 라이브러리의 예제 코드를 사용합니다. 라이브러리는 [여기](https://github.com/scurid-inc/microscurid-c/tags)에서 다운로드할 수 있습니다.

## 1. 서버와 microscurid-c 코드 { #1-about-the-server-and-microscurid-c-code }

온프레미스 배포에는 Scurid app, 서버 및 microscurid-c가 필요합니다.

- `MacOs`, `Linux` 또는 `Windows` 플랫폼에서 지원되는 Scurid 서버 바이너리를 실행합니다. MCU가 서버에 요청을 보낼 수 있도록 해당 포트(이 튜토리얼에서는 `8888`)가 열려 있어야 합니다. 서버는 [여기](https://drive.google.com/drive/folders/1nuMr7S9HYsjOBsEJQoDYTbnwi1I4uPiB)에서 다운로드합니다
- microscurid-c 라이브러리는 현재 `STM32WB55` 시리즈에서 동작합니다. 이더넷에 연결하기 위한 별도의 어댑터가 필요할 수도 있습니다. microscurid-c 코드는 [여기](https://github.com/scurid-inc/microscurid-c/tags)에서 다운로드합니다
- Scurid App은 MCU가 보낸 ID 등록 요청을 승인하는 데 사용합니다. Scurid App은 [여기](https://drive.google.com/drive/folders/1nuMr7S9HYsjOBsEJQoDYTbnwi1I4uPiB)에서 다운로드합니다

## 2. MCU 준비: 네트워크 정보 구성 { #2-preparation-on-the-mcu-configuring-the-network-info }

microscurid-c 라이브러리의 예제 코드를 `STM32 Cube IDE`에서 엽니다.
STM32 Cube IDE는 [여기](https://www.st.com/en/development-tools/stm32cubeide.html)에서 다운로드합니다

### 1. 네트워크 구성 { #1-configure-the-network }

예제 코드를 컴파일하여 MCU로 전송하기 전에 먼저 네트워크 설정을 구성해야 합니다. `app_freertos.c`에서 서버 포트와 IP 주소를 아래와 같이 구성합니다.

```c
#define BACKEND_SERVER_PORT 8888
...
unsigned char BACKEND_SERVER_IP[4] = {192,168,151,128};
```

서브넷 마스크와 게이트웨이 서버 IP 주소, 그리고 DHCP 활성화 여부도 구성해야 합니다.

```c
static wiz_NetInfo g_net_info = { .mac = { 0x00, 0x00, 0x00, 0x00, 0x00, 0x00 },// MAC address, we fill them with zeros since they are unnecessary for now
		.ip = { 192, 168, 151, 127 },                    // // IP address, fill in random numbers if using DHCP
		.sn = { 255, 255, 254, 0 },                    	// Subnet Mask
		.gw = { 192, 168, 150, 1 },                     // Gateway
		.dns = { 192, 168, 150, 1 },                    // DNS server
		.dhcp = NETINFO_DHCP                       	// DHCP enable/disable
		};
```

### 2. 인증서 붙여넣기 { #2-paste-your-certificate }

암호화에 사용할 인증서도 `Drivers/TLS/certificate.h`에 붙여넣어야 합니다.

이 글에서는 Scurid에서 생성한 하위 CA 인증서를 사용합니다.

```c

const char	self_signed_certificate[] =	\
"-----BEGIN CERTIFICATE-----\n" \
"MIIGTjCCBDagAwIBAgIUAKvvmZw3VLawhM9mvTKFJubPj78wDQYJKoZIhvcNAQEL\n" \
"BQAwZDELMAkGA1UEBhMCanAxDjAMBgNVBAgTBXRva3lvMQ4wDAYDVQQHEwV0b2t5\n" \
"...\n" \
"bzEPMA0GA1UEChMGc2N1cmlkMQ8wDQYDVQQLEwZzY3VyaWQxEzARBgNVBAMTCnNj\n" \
"dXJpZC5jb20wHhcNMjIwOTI4MDQyODQ2WhcNMzExMjI4MjA0NTUxWjBkMQswCQYD\n" \
"D+mhQS2JfxyOjx2RmiJUqTCJRBvSTk0DfMItaFxV+BJ5nA==\n" \
"-----END CERTIFICATE-----\n";

```

### 3. 매크로 간 충돌 수정 { #3-fix-the-conflict-between-macros }

`W5500` 라이브러리와 `STM32` 라이브러리 사이에 충돌이 있을 수도 있습니다.
`/p-nucleo-wb55/Middlewares/ioLibrary_Driver/Ethernet/W5500/w5500.h`에서 `MR` => `W_MR`로 수정합니다.

```c
#define W_MR                 (_W5500_IO_BASE_ + (0x0000 << 8) + (WIZCHIP_CREG_BLOCK << 3))

// ...............

/////////////////////////////////
// Common Register I/O function //
/////////////////////////////////
/**
 * @ingroup Common_register_access_function
 * @brief Set Mode Register
 * @param (uint8_t)mr The value to be set.
 * @sa getMR()
 */
#define setMR(mr) \
	WIZCHIP_WRITE(W_MR,mr)


/**
 * @ingroup Common_register_access_function
 * @brief Get Mode Register
 * @return uint8_t. The value of Mode register.
 * @sa setMR()
 */
#define getMR() \
		WIZCHIP_READ(W_MR)
```

### 4. Cube IDE의 라이브러리 접근 확인 { #4-ensure-cube-ide-access-to-the-library }

`properties -> C/C++ Build -> Settings`에서 다음을 확인합니다

- `MCU GCC Compiler -> Include Paths`에 미들웨어와 그 검색 경로가 올바르게 구성되어 있는지 
- `MCU GCC Linker -> Libraries`에 microscurid 라이브러리와 그 검색 경로가 올바르게 구성되어 있는지

### 5. RTC 타이머 구성 { #5-configuring-the-rtc-timer }

정확한 타임스탬프를 제공하려면 RTC 타이머를 구성해야 합니다. 다음 파일에서 구성합니다: `microscurid-c/examples/p-nucleo-wb55/Core/Src/main.c`

```c
sTime.Hours = 0x11;
sTime.Minutes = 0x32;
sTime.Seconds = 0x0;
sTime.SubSeconds = 0x0;
sTime.DayLightSaving = RTC_DAYLIGHTSAVING_NONE;
sTime.StoreOperation = RTC_STOREOPERATION_RESET;
if (HAL_RTC_SetTime(&hrtc, &sTime, RTC_FORMAT_BCD) != HAL_OK)
{
    Error_Handler();
}
sDate.WeekDay = RTC_WEEKDAY_SATURDAY;
sDate.Month = RTC_MONTH_NOVEMBER;
sDate.Date = 0x26;
sDate.Year = 0x2022;
```

## 2. 서버 및 Scurid App 준비 { #2-preparation-on-the-server-and-the-scurid-app }

서버를 실행하기 전에 `config.yaml`에 인증서 정보를 입력해야 합니다.
필수 필드를 모두 입력해야 합니다. 아래 코드는 필수 필드를 모두 채운 예입니다.

```yaml
ServerCert:
  CommonName: localhost
  Country: JP
  Province: Tokyo
  Locality: Tokyo
  Organization: ScuridInc.
  OrganizationalUnit: Software Team
  EmailAddress: info@scurid.com
  LifetimeDays: 730 # default 2 years, minimum 1 month, maximum 10 years
```

서버를 실행합니다. 구성이 올바르게 제공되었다면 다음과 같은 로그가 표시됩니다.

```shell
$ ./imagebuild/service-v22.0.1-alpha.0-darwin
2022-12-18 00:20:27.000 DBG connected to Scurid SSI Service xxx.scurid.com:443
2022-12-18 00:20:27.000 DBG found path for store
...
2022-12-18 00:20:29.000 INF License is activated!

```

다음으로 Scurid App을 엽니다. App에 다음 페이지가 열립니다.

![app_onboard_deploy_type_config](../img/app_onboard_deploy_type_config.png){ width=400 }

스토리지로 사용할 디렉터리를 원하는 대로 선택합니다.
다음으로 사용자 정보를 입력합니다.

![app_onboard_user_info](../img/app_onboard_user_info.png){ width=400 }

마지막으로 마스터 비밀번호를 설정합니다(베타 버전에는 아직 비밀번호 재설정 기능이 없으므로 주의하세요).

![app_onboard_master_password](../img/app_onboard_master_password.png){ width=400 }

스토리지 구성은 지금은 건너뛰어도 됩니다.

![app_data_storage_config](../img/app_data_storage_config.png){ width=400 }

이제 Scurid App 온보딩이 모두 끝났습니다! 축하합니다!

![app_onboard_success](../img/app_onboard_success.png){ width=400 }

온보딩에서 선택한 스토리지 디렉터리에 다음 파일이 생성됩니다. 이 파일들을 수동으로 편집하거나 이동하지 마세요.

```shell
000001.vlog
DISCARD
00001.mem
KEYREGISTRY
MANIFEST
LOCK
```

## 3. MCU에서 ID 요청 생성 및 전송 { #3-generate-and-send-the-identity-request-from-mcu }

이제 MCU에서 예제 코드를 실행할 차례입니다.
IDE에서 실행 아이콘을 클릭합니다.

TLS 연결을 수립하고 ID를 서버로 보내는 데 약 3분이 걸립니다.

## 4. Scurid App에서 MCU ID 승인 { #4-approving-the-mcu-identity-on-the-scurid-app }

TLS 연결을 통해 데이터가 전송되면 Scurid App에서 디바이스를 승인할 수 있습니다.

Scurid App에 로그인하고 `Identities` 탭을 엽니다.
`Identities` 탭 안에서 `Pending` 탭을 엽니다.
요청이 서버로 올바르게 전송되었다면 대기 중인 ID가 표시됩니다.

![scurid_app_pending](../img/scurid_app_registry_pending.png){ width=400 }

각 ID는 기반 하드웨어에 바인딩되어 있습니다. 대기 중인 디바이스 ID를 클릭한 다음 ID 카드 하단의 승인 버튼을 클릭합니다.

![scurid_app_approve](../img/scurid_app_registry_details.png){ width=400 }

승인 과정에서는 Scurid SSI 서비스에 트랜잭션을 등록하는 데 몇 초가 걸리며, 이 서비스가 다시 분산 원장에 데이터를 등록합니다.

![scurid_app_approval_process](../img/scurid_app_loading_after_approval.png){ width=400 }

승인이 완료되면 Scurid App에서 해당 ID에 대한 확인 메시지를 볼 수 있습니다.
모달 바깥의 아무 곳이나 클릭하면 닫힙니다.

![scurid_app_after_approval_done](../img/scurid_app_after_approval_done.png){ width=400 }

승인된 ID는 `Approved` 탭에 나타납니다.

![scurid_app_approved_tab](../img/scurid_app_approved_tab.png){ width=400 }

이것으로 끝입니다. 이제 마이크로컨트롤러에 고유한 디지털 ID가 준비되었으며, 이 ID는 모든 IoT/IIoT 플랫폼에서 인증과 권한 부여에 사용할 수 있습니다.