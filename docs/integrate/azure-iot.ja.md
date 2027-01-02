# Microsoft Azure IoT { #microsoft-azure-iot }

Azure Device Provisioning Service が信頼するデバイス証明書を、Scurid に発行させます。

## 仕組み { #how-it-works }

Azure Device Provisioning Service (DPS) は、DPS に登録した CA 証明書で署名された X.509 証明書を提示するデバイスを登録できます。この連携では、Scurid Server がその CA を使って各デバイスの証明書に署名し、Edge Agent がそれをデバイスに保存します。

1. 管理者が、CA 証明書とその秘密鍵を Scurid Server にアップロードします。これは、Azure DPS に登録されているものと同じ CA 証明書でなければなりません。
2. エージェントごとに、証明書のサブジェクト (コモンネーム、組織など) を入力し、Azure を有効にします。
3. Edge Agent は、デバイス上で 4096 ビットの RSA 鍵ペアと、そのサブジェクトを持つ証明書署名要求 (CSR) を作成します。秘密鍵がデバイスの外に出ることはありません。
4. エージェントは CSR を Scurid Server に送信します。サーバーはアップロードされた CA で署名し、デバイス証明書を返します。
5. エージェントは、秘密鍵、CSR、証明書をデバイスに保存します。

デバイス証明書は、署名された時点から 1 年間有効です。デバイス上の証明書が有効でなくなると、エージェントは新しい鍵ペアと CSR を作成し、新しい証明書をリクエストします。

## 始める前に { #before-you-begin }

- Azure IoT Hub Device Provisioning Service のインスタンス。
- DPS に登録され検証済みの CA 証明書と、その秘密鍵。どちらのファイルも PEM エンコードされている必要があります。
- Scurid の管理者アカウント。連携設定を保存できるのは管理者だけです。
- [承認済みのエージェント](../devices/approve-devices.md)。

秘密鍵は、次のいずれの PEM 形式でもかまいません。

| PEM ヘッダー | 鍵の種類 |
|---|---|
| `-----BEGIN RSA PRIVATE KEY-----` | RSA (PKCS #1) |
| `-----BEGIN PRIVATE KEY-----` | RSA または ECDSA (PKCS #8) |
| `-----BEGIN EC PRIVATE KEY-----` | ECDSA (SEC 1) |

!!! warning
    アップロードする秘密鍵は、Azure DPS が受け入れる証明書に署名できます。組織のルート CA ではなく、デバイス証明書専用の CA を使用してください。

## CA 証明書と鍵をアップロードする { #upload-the-ca-certificate-and-key }

1. Scurid App で **Settings > Integrations** に移動します。
2. **Microsoft Azure** カードで **Configure** をクリックします。
3. **Azure certificate** で **Upload CA Certificate** をクリックし、CA 証明書ファイルを選択します。
4. **Private Key** で **Upload Private Key** をクリックし、秘密鍵ファイルを選択します。

ファイルピッカーは、`.pem`、`.cer`、`.crt`、`.key` ファイルを受け付けます。各ファイルは、選択するとすぐに保存されます。別途保存する手順はありません。

ファイルを置き換えるには、その横にある編集アイコンをクリックします。削除するには、削除アイコンをクリックします。

## エージェントで Azure を有効にする { #enable-azure-for-an-agent }

!!! note "ドラフト"
    このセクションは作成中です。

## 確認する { #verify }

デバイスで、エージェントのストアディレクトリ (`-store`、デフォルトは `./store`) にある `azuredevicecerts` フォルダーを開きます。次のファイルが含まれています。

| ファイル | 内容 |
|---|---|
| `privatekey.pem` | デバイスの秘密鍵 |
| `csr.pem` | 証明書署名要求 |
| `cert.pem` | CA で署名されたデバイス証明書 |

証明書が自分の CA によって発行されたことを確認します。

```shell
openssl x509 -in store/azuredevicecerts/cert.pem -noout -subject -issuer -dates
```

発行者は、アップロードした CA 証明書のサブジェクトです。これで、Azure IoT デバイスクライアントは `cert.pem` と `privatekey.pem` を使用して、DPS 経由でデバイスをプロビジョニングできます。
