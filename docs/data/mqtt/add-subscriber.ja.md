# サブスクライバーを追加する { #add-a-subscriber }

!!! warning "ベータ"
    v26.1.3 ベータビルドで利用できます。詳細は一般提供までに変更される可能性があります。

デバイスデータを受信するシステムごとにサブスクライバーを作成し、クライアント証明書を発行します。手順を終えると、そのシステムが接続するために必要なファイルと設定がそろいます。

## 始める前に { #before-you-begin }

- 管理者として Scurid App にサインインしていること。他のユーザーにはこれらの設定は表示されません。
- データの送信先が **MQTT** の承認済みエージェントが 1 つ以上あること。[データの保存先を選ぶ](../storage-destinations.md)を参照してください。
- **Settings > General** に **Customer data address** の行が表示されていること。表示されていない場合、サーバーは MQTT 配信を提供していません。

サブスクライバーは、1 つの組織のエージェントからデータを受信します。複数の組織のエージェントのデータを同じシステムに配信するには、組織ごとにサブスクライバーを 1 つ作成します。

## サブスクライバーを作成する { #create-the-subscriber }

1. **Settings > General** を開きます。
2. **Subscribers** の行で **Manage** をクリックします。 ![Subscribers row in General settings](../../img/v26-1-3/settings-data-subscribers-dark.png#only-dark) ![Subscribers row in General settings](../../img/v26-1-3/settings-data-subscribers-light.png#only-light)
3. **Add subscriber** をクリックします。 ![Subscribers list](../../img/v26-1-3/subscribers-list-dark.png#only-dark) ![Subscribers list](../../img/v26-1-3/subscribers-list-light.png#only-light)
4. **Name** を 100 文字以内で入力します。たとえば、受信側システムの名前を入力します。
5. **Organisation** を選択します。リストには、MQTT エージェントを持つ組織が表示されます。どの組織にも属さないエージェントの場合は、**No organisation** を選択します。
6. **Agents** で、サブスクライバーがデータを受信するエージェントをすべて選択します。
7. **Message format** を選択します。
8. **Continue** をクリックします。

App はサブスクライバーを作成し、**Client certificate** のステップを開きます。

!!! note
    App では、作成後にサブスクライバーのエージェントやメッセージ形式を変更することはできません。変更するには、サブスクライバーを削除して追加し直します。後から MQTT に設定したエージェントは、既存のサブスクライバーには追加されません。

## メッセージ形式を選ぶ { #choose-the-message-format }

形式は、サブスクライバーが受信するすべてのメッセージに適用されます。

| 形式 | メッセージのペイロード | 適した用途 |
|---|---|---|
| **Protobuf** | バイナリの Protobuf エンコーディングによるレコード。これがデフォルトです。 | システムが Protobuf をデコードする場合。メッセージが小さくなります。 |
| **JSON** | JSON オブジェクトとしてのレコード。バイナリフィールドは Base64 です。 | 生成コードなしでメッセージを読みたい場合。 |

どちらの形式でも、同じ署名付きレコードが配信されます。[メッセージ形式](message-format.md)を参照してください。

## クライアント証明書を発行する { #issue-a-client-certificate }

サブスクライバーは、この Scurid Server が署名したクライアント証明書で認証します。証明書を取得する方法は 2 つあります。

| オプション | 秘密鍵が作成される場所 | 適した用途 |
|---|---|---|
| **Upload a CSR** (推奨) | 受信側システム上。秘密鍵がそこから外に出ることはありません。 | システムの所有者が証明書署名要求を作成できる場合。 |
| **Generate key and certificate** | Scurid Server 上。ダウンロードできるのは 1 回だけです。 | テストなどで、すぐに使える証明書が必要な場合。 |

どちらの場合も、**Valid for** で証明書の有効期間を **30 days**、**90 days**、**1 year**、**2 years**、**3 years** から選択します。デフォルトは 1 年です。

## CSR をアップロードする { #upload-a-csr }

1. 受信側システムで、秘密鍵と証明書署名要求 (CSR) を作成します。

    ```shell
    openssl req -new -newkey ec -pkeyopt ec_paramgen_curve:P-256 \
      -pkeyopt ec_param_enc:named_curve -nodes \
      -keyout my-system.key -out my-system.csr -subj "/CN=my-system"
    ```

    サーバーは CSR のサブジェクトを置き換えるため、そこに指定する名前は何でもかまいません。使用できる鍵は、ECDSA P-256、P-384、P-521、2048 ビット以上の RSA、および Ed25519 です。

2. App で **Upload a CSR** を選択します。
3. **Choose file** をクリックして `my-system.csr` を選択するか、その内容を貼り付けます。
4. **Valid for** を選択します。
5. **Issue certificate** をクリックします。
6. **Save certificate** と **Save Scurid CA** をクリックします。
7. **Done** をクリックします。

証明書と `scurid-ca.pem` を受信側システムの所有者に送ります。秘密鍵 `my-system.key` は受信側システムに残ります。

## 鍵と証明書を生成する { #generate-a-key-and-certificate }

1. **Generate key and certificate** を選択します。
2. **Valid for** を選択します。
3. **Issue certificate** をクリックします。
4. **Save certificate**、**Save private key**、**Save Scurid CA** をクリックします。
5. **Done** をクリックします。

!!! warning
    秘密鍵が表示されるのは 1 回だけです。Scurid はコピーを保持しません。紛失した場合は、新しい証明書を発行してください。

3 つのファイルを、安全な経路で受信側システムの所有者に渡します。

### 受信側システムに必要なもの { #what-the-receiving-system-needs }

**Certificate issued** 画面の **Connect** に、必要なものがすべて表示されます。

| 項目 | 確認できる場所 |
|---|---|
| アドレス | 画面の **Address**、および **Settings > General** の **Customer data address**。 |
| トピック | 画面の **Topic**。例: `scurid/v1/data/<organization>/#`。 |
| Scurid CA 証明書 | `scurid-ca.pem`。**Settings > General** の **Scurid CA certificate** の行からもダウンロードできます。 |
| クライアント証明書 | 保存した `.crt` ファイル。 |
| 秘密鍵 | CSR の手順で作成した `my-system.key`、または保存した `.key` ファイル。 |

続けて [MQTT クライアントを接続する](connect-client.md)に進みます。

## 証明書を更新または失効させる { #renew-or-revoke-a-certificate }

**Settings > General > Subscribers** からサブスクライバーを開きます。**Certificate** カードには、現在の証明書の状態が表示されます。たとえば、**Valid until** と日付、**Expires in** と日数、**Expired**、**No certificate** などです。

更新するには:

1. **Renew** をクリックします。
2. 最初の証明書を発行したときと同じように、新しい CSR をアップロードするか、新しい鍵を生成します。
3. **Issue certificate** をクリックします。

以前の証明書は有効期限が切れるまで引き続き使用できるため、受信側システムはダウンタイムなしで新しい証明書に切り替えられます。

秘密鍵を紛失した場合などに証明書を失効させるには、証明書を更新し、**Issue certificate** をクリックする前に **Revoke the current certificates now** を選択します。失効した証明書を使用している接続は、ただちに切断されます。

## サブスクライバーを無効化または削除する { #disable-or-delete-a-subscriber }

**Settings > General > Subscribers** からサブスクライバーを開きます。

| 操作 | 効果 |
|---|---|
| **Disable** | サブスクライバーはただちに切断され、接続できなくなります。証明書は有効なままです。レコードは[保持期間](delivery-and-retention.md)の範囲内で、そのサブスクライバーを待ち続けます。再び接続できるようにするには、**Enable** をクリックします。 |
| **Delete** | サブスクライバーとその配信位置が削除され、証明書は使用できなくなります。この操作は元に戻せません。 |

## 関連項目 { #see-also }

- [MQTT クライアントを接続する](connect-client.md)
- [配信と保持期間](delivery-and-retention.md)
- [データフローを監視する](../monitor-data-flow.md)
