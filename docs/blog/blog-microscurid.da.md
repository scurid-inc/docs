<img style="width:75px;" src="docs/img/reishi_mitani_profile_photo.png"> <span style="color:gray">Forfatter: Reishi Mitani, softwareingeniør, praktikant </span>.

Denne vejledning giver et forenklet overblik over, hvordan du genererer en enhedsidentitet med microscurid-c-biblioteket og godkender den i Scurid App.

## Indledende opsætning og forudsætninger { #initial-setup-pre-requisite }

Før du går i gang, skal du sikre dig, at engangs-onboardingen af brugeren i Scurid er gennemført. Se [vejledningen Hurtig start.](../quickstart/quickstart-on-premise.md) 

Brug eksempelkoden i microscurid-c-biblioteket, som kan hentes [her](https://github.com/scurid-inc/microscurid-c/tags).

## 1. Om serveren og microscurid-c-koden { #1-about-the-server-and-microscurid-c-code }

Til en on-premise-installation skal du bruge Scurid App, serveren og microscurid-c.

- Kør Scurid Server-binærfilen, som understøttes på platformene `MacOs`, `Linux` og `Windows` . Sørg for, at den relevante port (i denne vejledning `8888`) er åben, så MCU'en kan sende anmodninger til serveren. Hent serveren [her](https://drive.google.com/drive/folders/1nuMr7S9HYsjOBsEJQoDYTbnwi1I4uPiB)
- microscurid-c-biblioteket fungerer i øjeblikket på `STM32WB55`-serien. Der kan også være brug for en ekstra adapter til Ethernet-forbindelsen. Hent microscurid-c-koden [her](https://github.com/scurid-inc/microscurid-c/tags)
- Scurid App bruges til at godkende registreringsanmodninger for identiteter fra MCU'en. Hent Scurid App [her](https://drive.google.com/drive/folders/1nuMr7S9HYsjOBsEJQoDYTbnwi1I4uPiB)

## 2. Forberedelse på MCU'en: konfiguration af netværksoplysninger { #2-preparation-on-the-mcu-configuring-the-network-info }

Vi åbner eksempelkoden fra microscurid-c-biblioteket i `STM32 Cube IDE`.
Hent STM32 Cube IDE [her](https://www.st.com/en/development-tools/stm32cubeide.html)

### 1. Konfigurér netværket { #1-configure-the-network }

Før vi kompilerer eksempelkoden og overfører den til vores MCU, skal vi først konfigurere netværksindstillingerne. Konfigurér serverporten og IP-adressen i `app_freertos.c` som vist nedenfor.

```c
#define BACKEND_SERVER_PORT 8888
...
unsigned char BACKEND_SERVER_IP[4] = {192,168,151,128};
```

Vi skal også konfigurere subnetmasken og gateway-serverens IP-adresse, og om vi vil aktivere DHCP.

```c
static wiz_NetInfo g_net_info = { .mac = { 0x00, 0x00, 0x00, 0x00, 0x00, 0x00 },// MAC address, we fill them with zeros since they are unnecessary for now
		.ip = { 192, 168, 151, 127 },                    // // IP address, fill in random numbers if using DHCP
		.sn = { 255, 255, 254, 0 },                    	// Subnet Mask
		.gw = { 192, 168, 150, 1 },                     // Gateway
		.dns = { 192, 168, 150, 1 },                    // DNS server
		.dhcp = NETINFO_DHCP                       	// DHCP enable/disable
		};
```

### 2. Indsæt dit certifikat { #2-paste-your-certificate }

Vi skal også indsætte certifikatet, der skal bruges til kryptering, i `Drivers/TLS/certificate.h`.

I dette blogindlæg bruger vi det underordnede CA-certifikat, der er genereret af Scurid.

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

### 3. Løs konflikten mellem makroer. { #3-fix-the-conflict-between-macros }

Der kan også være konflikter mellem `W5500`- og `STM32`-biblioteket.
Ret `MR` => `W_MR` i `/p-nucleo-wb55/Middlewares/ioLibrary_Driver/Ethernet/W5500/w5500.h`.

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

### 4. Sørg for, at Cube IDE har adgang til biblioteket { #4-ensure-cube-ide-access-to-the-library }

Kontrollér følgende under `properties -> C/C++ Build -> Settings`

- at middleware-komponenterne og deres søgestier er konfigureret korrekt i `MCU GCC Compiler -> Include Paths` 
- at microscurid-biblioteket og dets søgestier er konfigureret korrekt i `MCU GCC Linker -> Libraries`

### 5. Konfiguration af RTC-timeren { #5-configuring-the-rtc-timer }

RTC-timeren skal konfigureres, så den giver et nøjagtigt tidsstempel. Konfigurér dem her: `microscurid-c/examples/p-nucleo-wb55/Core/Src/main.c`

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

## 2. Forberedelse på serveren og i Scurid App { #2-preparation-on-the-server-and-the-scurid-app }

Før vi kører serveren, skal vi udfylde vores certifikatoplysninger i `config.yaml`.
Sørg for at udfylde alle obligatoriske felter. Koden nedenfor er et eksempel, hvor alle obligatoriske felter er udfyldt.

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

Start serveren. Hvis konfigurationen er angivet korrekt, ser du en log som denne.

```shell
$ ./imagebuild/service-v22.0.1-alpha.0-darwin
2022-12-18 00:20:27.000 DBG connected to Scurid SSI Service xxx.scurid.com:443
2022-12-18 00:20:27.000 DBG found path for store
...
2022-12-18 00:20:29.000 INF License is activated!

```

Åbn derefter Scurid App. Appen bør åbne følgende side:

![app_onboard_deploy_type_config](../img/app_onboard_deploy_type_config.png){ width=400 }

Vælg en vilkårlig mappe til lagringen.
Derefter udfylder vi brugeroplysningerne.

![app_onboard_user_info](../img/app_onboard_user_info.png){ width=400 }

Til sidst opretter vi master-adgangskoden (vær forsigtig i betaversionen, da der endnu ikke findes en funktion til nulstilling af adgangskoden).

![app_onboard_master_password](../img/app_onboard_master_password.png){ width=400 }

Vi kan springe konfigurationen af lagring over indtil videre.

![app_data_storage_config](../img/app_data_storage_config.png){ width=400 }

Nu er vi endelig færdige med onboardingen i Scurid App! Tillykke!

![app_onboard_success](../img/app_onboard_success.png){ width=400 }

Følgende filer oprettes i den lagringsmappe, vi valgte under onboardingen. Du må IKKE redigere/flytte disse filer manuelt.

```shell
000001.vlog
DISCARD
00001.mem
KEYREGISTRY
MANIFEST
LOCK
```

## 3. Generér og send identitetsanmodningen fra MCU'en { #3-generate-and-send-the-identity-request-from-mcu }

Nu er det tid til at køre eksempelkoden på MCU'en.
Klik på kør-ikonet i IDE'et.

Det tager cirka 3 minutter at etablere TLS-forbindelsen og sende identiteten til serveren.

## 4. Godkend MCU'ens identitet i Scurid App { #4-approving-the-mcu-identity-on-the-scurid-app }

Når dataene er sendt via TLS-forbindelsen, kan du godkende enheden i Scurid App.

Log ind i Scurid App, og åbn fanen `Identities`.
Åbn fanen `Pending` under fanen `Identities`.
Du bør se en ventende identitet, hvis den er blevet sendt korrekt til serveren.

![scurid_app_pending](../img/scurid_app_registry_pending.png){ width=400 }

Hver identitet er bundet til den underliggende hardware. Klik på den ventende enhedsidentitet, og klik på approve nederst på identitetskortet.

![scurid_app_approve](../img/scurid_app_registry_details.png){ width=400 }

Godkendelsesprocessen bruger et par sekunder på at registrere transaktionen i Scurid SSI-tjenesten, som derefter registrerer dataene på en distribueret ledger.

![scurid_app_approval_process](../img/scurid_app_loading_after_approval.png){ width=400 }

Når godkendelsen er gennemført, bør du kunne se en bekræftelse for den pågældende identitet i Scurid App.
Klik et vilkårligt sted uden for dialogboksen for at lukke den.

![scurid_app_after_approval_done](../img/scurid_app_after_approval_done.png){ width=400 }

Den godkendte identitet vises på fanen `Approved`.

![scurid_app_approved_tab](../img/scurid_app_approved_tab.png){ width=400 }

Det var det. Din mikrocontroller er nu klar med en unik digital identitet, som kan bruges til autentificering og autorisation over for enhver IoT/IIoT-platform.