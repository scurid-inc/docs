<img style="width:75px;" src="docs/img/reishi_mitani_profile_photo.png"> <span style="color:gray">著者: Reishi Mitani、ソフトウェアエンジニア、インターン </span>.

このチュートリアルでは、microscurid-c ライブラリでデバイスアイデンティティを生成し、Scurid App で承認するまでの流れを簡単に説明します。

## 初期セットアップと前提条件 { #initial-setup-pre-requisite }

始める前に、Scurid での初回のユーザーオンボーディングが完了していることを確認してください。[クイックスタートガイド](../quickstart/quickstart-on-premise.md)を参照してください。 

microscurid-c ライブラリのサンプルコードを使用します。[こちら](https://github.com/scurid-inc/microscurid-c/tags)からダウンロードできます。

## 1. サーバーと microscurid-c のコードについて { #1-about-the-server-and-microscurid-c-code }

オンプレミスのデプロイでは、Scurid App、サーバー、microscurid-c が必要です。

- `MacOs`、`Linux`、`Windows` のいずれかのプラットフォームで、Scurid Server のバイナリを実行します。MCU がサーバーにリクエストを送信できるように、特定のポート (このチュートリアルでは `8888`) を開けておいてください。サーバーは[こちら](https://drive.google.com/drive/folders/1nuMr7S9HYsjOBsEJQoDYTbnwi1I4uPiB)からダウンロードします。
- microscurid-c ライブラリは、現在 `STM32WB55` シリーズで動作します。イーサネットに接続するための別のアダプターが必要になる場合もあります。microscurid-c のコードは[こちら](https://github.com/scurid-inc/microscurid-c/tags)からダウンロードします。
- Scurid App は、MCU からのアイデンティティ登録リクエストを承認するために使用します。Scurid App は[こちら](https://drive.google.com/drive/folders/1nuMr7S9HYsjOBsEJQoDYTbnwi1I4uPiB)からダウンロードします。

## 2. MCU 側の準備: ネットワーク情報を設定する { #2-preparation-on-the-mcu-configuring-the-network-info }

microscurid-c ライブラリのサンプルコードを `STM32 Cube IDE` で開きます。
STM32 Cube IDE は[こちら](https://www.st.com/en/development-tools/stm32cubeide.html)からダウンロードします。

### 1. ネットワークを設定する { #1-configure-the-network }

サンプルコードをコンパイルして MCU に転送する前に、まずネットワーク設定を行う必要があります。`app_freertos.c` で、サーバーのポートと IP アドレスを次のように設定します。

```c
#define BACKEND_SERVER_PORT 8888
...
unsigned char BACKEND_SERVER_IP[4] = {192,168,151,128};
```

サブネットマスクとゲートウェイサーバーの IP アドレス、および DHCP を有効にするかどうかも設定する必要があります。

```c
static wiz_NetInfo g_net_info = { .mac = { 0x00, 0x00, 0x00, 0x00, 0x00, 0x00 },// MAC address, we fill them with zeros since they are unnecessary for now
		.ip = { 192, 168, 151, 127 },                    // // IP address, fill in random numbers if using DHCP
		.sn = { 255, 255, 254, 0 },                    	// Subnet Mask
		.gw = { 192, 168, 150, 1 },                     // Gateway
		.dns = { 192, 168, 150, 1 },                    // DNS server
		.dhcp = NETINFO_DHCP                       	// DHCP enable/disable
		};
```

### 2. 証明書を貼り付ける { #2-paste-your-certificate }

暗号化に使用する証明書も、`Drivers/TLS/certificate.h` に貼り付ける必要があります。

このブログでは、Scurid が生成した下位 CA 証明書を使用します。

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

### 3. マクロ間の競合を解消する { #3-fix-the-conflict-between-macros }

`W5500` ライブラリと `STM32` ライブラリの間で競合が発生する場合もあります。
`/p-nucleo-wb55/Middlewares/ioLibrary_Driver/Ethernet/W5500/w5500.h` で、`MR` を `W_MR` に変更します。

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

### 4. Cube IDE からライブラリにアクセスできることを確認する { #4-ensure-cube-ide-access-to-the-library }

`properties -> C/C++ Build -> Settings` で、次の点を確認します。

- ミドルウェアとその検索パスが `MCU GCC Compiler -> Include Paths` で正しく設定されていること 
- microscurid ライブラリとその検索パスが `MCU GCC Linker -> Libraries` で正しく設定されていること

### 5. RTC タイマーを設定する { #5-configuring-the-rtc-timer }

正確なタイムスタンプを提供するには、RTC タイマーを設定する必要があります。`microscurid-c/examples/p-nucleo-wb55/Core/Src/main.c` で設定します。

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

## 2. サーバーと Scurid App 側の準備 { #2-preparation-on-the-server-and-the-scurid-app }

サーバーを実行する前に、`config.yaml` に証明書の情報を入力する必要があります。
必須フィールドをすべて入力してください。次のコードは、必須フィールドをすべて入力した例です。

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

サーバーを起動します。設定が正しければ、次のようなログが表示されます。

```shell
$ ./imagebuild/service-v22.0.1-alpha.0-darwin
2022-12-18 00:20:27.000 DBG connected to Scurid SSI Service xxx.scurid.com:443
2022-12-18 00:20:27.000 DBG found path for store
...
2022-12-18 00:20:29.000 INF License is activated!

```

次に、Scurid App を開きます。App は次のページを表示します。

![app_onboard_deploy_type_config](../img/app_onboard_deploy_type_config.png){ width=400 }

ストレージ用に任意のディレクトリを選びます。
次に、ユーザー情報を入力します。

![app_onboard_user_info](../img/app_onboard_user_info.png){ width=400 }

最後に、マスターパスワードを設定します (ベータ版にはまだパスワードのリセット機能がないため、ご注意ください)。

![app_onboard_master_password](../img/app_onboard_master_password.png){ width=400 }

ストレージの設定は、ここではスキップしてかまいません。

![app_data_storage_config](../img/app_data_storage_config.png){ width=400 }

これで Scurid App のオンボーディングは完了です。おめでとうございます！

![app_onboard_success](../img/app_onboard_success.png){ width=400 }

オンボーディングで選んだストレージディレクトリに、次のファイルが作成されます。これらのファイルを手動で編集したり移動したりしないでください。

```shell
000001.vlog
DISCARD
00001.mem
KEYREGISTRY
MANIFEST
LOCK
```

## 3. MCU からアイデンティティリクエストを生成して送信する { #3-generate-and-send-the-identity-request-from-mcu }

いよいよ MCU でサンプルコードを実行します。
IDE の実行アイコンをクリックします。

TLS 接続を確立してアイデンティティをサーバーに送信するまで、3 分ほどかかります。

## 4. Scurid App で MCU のアイデンティティを承認する { #4-approving-the-mcu-identity-on-the-scurid-app }

TLS 接続でデータが送信されたら、Scurid App でデバイスを承認できます。

Scurid App にログインし、`Identities` タブを開きます。
`Identities` タブの中で、`Pending` タブを開きます。
サーバーに正しく送信されていれば、保留中のアイデンティティが表示されます。

![scurid_app_pending](../img/scurid_app_registry_pending.png){ width=400 }

各アイデンティティは、基盤となるハードウェアに紐付けられています。保留中のデバイスアイデンティティをクリックし、アイデンティティカードの下部にある approve をクリックします。

![scurid_app_approve](../img/scurid_app_registry_details.png){ width=400 }

承認処理では、Scurid SSI サービスにトランザクションを登録するのに数秒かかります。このサービスが、データを分散型台帳に登録します。

![scurid_app_approval_process](../img/scurid_app_loading_after_approval.png){ width=400 }

承認が完了すると、Scurid App で該当するアイデンティティの確認メッセージが表示されます。
モーダルの外側をクリックすると閉じます。

![scurid_app_after_approval_done](../img/scurid_app_after_approval_done.png){ width=400 }

承認されたアイデンティティは、`Approved` タブに表示されます。

![scurid_app_approved_tab](../img/scurid_app_approved_tab.png){ width=400 }

以上です。これでマイクロコントローラーに固有のデジタルアイデンティティが備わり、あらゆる IoT/IIoT プラットフォームでの認証と認可に使用できるようになりました。
