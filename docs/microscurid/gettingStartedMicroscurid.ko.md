## MicroScurid 시작하기 { #getting-started-with-microscurid }

### 개요 { #overview }

MicroScurid-c는 Scurid Edge Agent의 일부 기능을 C로 구현한 것입니다.
MicroScurid-c를 사용하면 마이크로컨트롤러(MCU)와 Linux 시스템에서 ID를 생성하고 TLS 통신을 통해 서버에 등록할 수 있습니다.
Scurid Server와의 통신에는 Nanopb 라이브러리를 통해 표준 프로토콜 버퍼로 정의되고 관리되는 데이터 구조를 사용합니다.

### 라이브러리 이용 방법 { #getting-access-to-the-library }

info@scurid.com으로 문의하세요

### 플랫폼 세부 정보 { #platform-details }

=== "STM32"

    Microscurid-c는 [STM32WB Series](https://www.st.com/en/microcontrollers-microprocessors/stm32wb-series.html)에서 동작합니다.
    이더넷 연결을 위한 별도의 어댑터가 필요할 수 있습니다. 예: [PoE FeatherWing](https://www.crowdsupply.com/silicognition/poe-featherwing)

    예제 코드로 시작하면 Microscurid-c가 무엇을 하는지 이해하는 데 도움이 됩니다.
    아래에서는 네트워크 및 타임스탬프 설정을 구성하는 방법을 설명합니다.

    #### 서버 IP / 게이트웨이 IP / 서버 포트 구성 { #configuring-the-server-ip-gateway-ip-server-port }

    게이트웨이 IP, 서브넷 마스크 등은 다음 파일에서 구성할 수 있습니다.
    `examples/p-nucleo-wb55/Core/Src/app_freertos.c`.

    ```
    #define BACKEND_SERVER_PORT 8888

    static wiz_NetInfo g_net_info = { .mac = { 0x00, 0x00, 0x00, 0x00, 0x00, 0x00 },// MAC address
            .ip = { 192, 168, 151, 127 },                    // IP address
            .sn = { 255, 255, 254, 0 },                    	// Subnet Mask
            .gw = { 192, 168, 150, 1 },                     // Gateway
            .dns = { 192, 168, 150, 1 },                    // DNS server
            .dhcp = NETINFO_DHCP                       	// DHCP enable/disable
            };

    unsigned char BACKEND_SERVER_IP[4] = {192,168,151,128};
    ```

    #### RTC 타이머 구성 { #configuring-the-rtc-timer }

    정확한 타임스탬프를 제공하려면 RTC 타이머를 구성해야 합니다.
    다음 파일에서 구성합니다: `microscurid-c/examples/p-nucleo-wb55/Core/Src/main.c`

    ```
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

=== "Linux"

    곧 제공될 예정입니다.
