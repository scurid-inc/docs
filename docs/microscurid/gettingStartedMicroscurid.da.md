## Kom i gang med MicroScurid { #getting-started-with-microscurid }

### Oversigt { #overview }

MicroScurid-c er C-implementeringen af nogle af funktionerne i Scurid Edge Agent.
MicroScurid-c kan bruges til at generere identiteter og registrere dem på serveren via TLS-kommunikation på mikrocontrollere (MCU'er) og Linux-systemer.
Til kommunikationen med Scurid Server bruger det datastrukturer, der er defineret og styret af standard protocol buffers, via Nanopb-biblioteket.

### Få adgang til biblioteket { #getting-access-to-the-library }

Kontakt os på info@scurid.com

### Platformsdetaljer { #platform-details }

=== "STM32"

    Microscurid-c fungerer på [STM32WB-serien](https://www.st.com/en/microcontrollers-microprocessors/stm32wb-series.html).
    Der kan være brug for en separat adapter til Ethernet-forbindelse, f.eks. [PoE FeatherWing](https://www.crowdsupply.com/silicognition/poe-featherwing)

    Eksempelkoden er et godt sted at starte for at forstå, hvad Microscurid-c gør.
    Nedenfor kan du se, hvordan du konfigurerer netværks- og tidsstempelindstillingerne.

    #### Konfiguration af server-IP / gateway-IP / serverport { #configuring-the-server-ip-gateway-ip-server-port }

    Gateway-IP, subnetmasker osv. kan konfigureres i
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

    #### Konfiguration af RTC-timeren { #configuring-the-rtc-timer }

    RTC-timeren skal konfigureres, så den giver et nøjagtigt tidsstempel.
    Konfigurér dem her: `microscurid-c/examples/p-nucleo-wb55/Core/Src/main.c`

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

    Kommer snart.
