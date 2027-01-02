## MicroScurid を使い始める { #getting-started-with-microscurid }

### 概要 { #overview }

MicroScurid-c は、Scurid Edge Agent の一部の機能を C で実装したものです。
MicroScurid-c を使用すると、マイクロコントローラー (MCU) や Linux システム上でアイデンティティを生成し、TLS 通信でサーバーに登録できます。
Scurid Server との通信には、標準の Protocol Buffers で定義・管理されたデータ構造を、Nanopb ライブラリを介して利用します。

### ライブラリを入手する { #getting-access-to-the-library }

info@scurid.com までお問い合わせください。

### プラットフォームの詳細 { #platform-details }

=== "STM32"

    MicroScurid-c は [STM32WB シリーズ](https://www.st.com/en/microcontrollers-microprocessors/stm32wb-series.html)で動作します。
    イーサネット接続用に、[PoE FeatherWing](https://www.crowdsupply.com/silicognition/poe-featherwing) などの別途アダプターが必要になる場合があります。

    サンプルコードから始めると、MicroScurid-c が何をしているかを把握しやすくなります。
    以下に、ネットワークとタイムスタンプの設定方法を説明します。

    #### サーバー IP / ゲートウェイ IP / サーバーポートを設定する { #configuring-the-server-ip-gateway-ip-server-port }

    ゲートウェイ IP、サブネットマスクなどは、
    `examples/p-nucleo-wb55/Core/Src/app_freertos.c` で設定できます。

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

    #### RTC タイマーを設定する { #configuring-the-rtc-timer }

    正確なタイムスタンプを提供するには、RTC タイマーを設定する必要があります。
    `microscurid-c/examples/p-nucleo-wb55/Core/Src/main.c` で設定します。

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

    近日公開予定です。
