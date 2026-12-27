---
hide:
  - navigation
  - toc
---

<div class="sg" markdown>

# サブスクライバーを追加する { #add-a-subscriber }

デバイスデータを受信するシステムごとにサブスクライバーを作成し、クライアント証明書を発行します。

1. **一般設定を開く.** **設定 > 一般** を開きます。
2. **サブスクライバーを管理.** **サブスクライバー** の行で **管理** をクリックします。
3. **サブスクライバーを追加.** **サブスクライバーを追加** をクリックします。
4. **名前を付ける.** **名前** を 100 文字以内で入力します。たとえば、受信側システムの名前を入力します。
5. **組織を選ぶ.** **組織** を選択します。どの組織にも属さないエージェントの場合は、**組織なし** を選択します。
6. **エージェントを選択.** **エージェント** で、サブスクライバーがデータを受信するエージェントをすべて選択します。
7. **形式を選ぶ.** **メッセージ形式** を選択します。
8. **続行する.** **続行** をクリックします。App はサブスクライバーを作成し、**クライアント証明書** のステップを開きます。

</div>
<script type="application/json" class="sg-data">
{"phone": false, "screens": [
  {"nav": "General", "title": "一般", "body": [
    {"t": "rows", "chevron": false, "items": [{"label": "顧客データアドレス", "value": "mqtts://scurid.example.com:8883"}]},
    {"t": "field", "label": "データ保持期間", "value": "7"},
    {"t": "rows", "chevron": false, "items": [{"label": "サブスクライバー", "action": "管理"}]}]},
  {"nav": "General", "title": "一般", "body": [
    {"t": "rows", "chevron": false, "items": [{"label": "顧客データアドレス", "value": "mqtts://scurid.example.com:8883"}]},
    {"t": "field", "label": "データ保持期間", "value": "7"},
    {"t": "rows", "chevron": false, "items": [{"label": "サブスクライバー", "action": "管理", "hl": true}]}]},
  {"nav": "General", "crumb": "一般", "title": "サブスクライバー", "body": [
    {"t": "buttons", "items": [{"label": "サブスクライバーを追加", "hl": true}]},
    {"t": "rows", "chevron": false, "items": [{"label": "Plant historian", "value": "Assembly floor · 2 件のエージェント"}]}]},
  {"nav": "General", "crumb": "一般   /   サブスクライバー", "title": "サブスクライバーを追加", "body": [
    {"t": "field", "label": "名前", "value": "my-system", "hl": true},
    {"t": "select", "label": "組織", "placeholder": "選択"},
    {"t": "select", "label": "メッセージ形式", "value": "Protobuf"}]},
  {"nav": "General", "crumb": "一般   /   サブスクライバー", "title": "サブスクライバーを追加", "body": [
    {"t": "field", "label": "名前", "value": "my-system"},
    {"t": "select", "label": "組織", "value": "Assembly floor", "hl": true},
    {"t": "select", "label": "メッセージ形式", "value": "Protobuf"}]},
  {"nav": "General", "crumb": "一般   /   サブスクライバー", "title": "サブスクライバーを追加", "body": [
    {"t": "select", "label": "組織", "value": "Assembly floor"},
    {"t": "text", "text": "エージェント", "muted": true},
    {"t": "check", "label": "Line 01 Rover", "on": true, "hl": true},
    {"t": "check", "label": "Inspection arm", "on": true},
    {"t": "check", "label": "Ground station", "on": false}]},
  {"nav": "General", "crumb": "一般   /   サブスクライバー", "title": "サブスクライバーを追加", "body": [
    {"t": "field", "label": "名前", "value": "my-system"},
    {"t": "select", "label": "組織", "value": "Assembly floor"},
    {"t": "select", "label": "メッセージ形式", "value": "Protobuf", "hl": true}]},
  {"nav": "General", "crumb": "一般   /   サブスクライバー", "title": "サブスクライバーを追加", "body": [
    {"t": "select", "label": "組織", "value": "Assembly floor"},
    {"t": "select", "label": "メッセージ形式", "value": "Protobuf"},
    {"t": "buttons", "items": [{"label": "続行", "primary": true, "hl": true}]}]}
]}
</script>

!!! warning "ベータ"
    v26.1.3 ベータビルドで利用できます。詳細は一般提供までに変更される可能性があります。

手順を終えると、そのシステムが接続するために必要なファイルと設定がそろいます。

## 始める前に { #before-you-begin }

- 管理者として Scurid App にサインインしていること。他のユーザーにはこれらの設定は表示されません。
- データの送信先が **MQTT** の承認済みエージェントが 1 つ以上あること。[データの保存先を選ぶ](../storage-destinations.md)を参照してください。
- **設定 > 一般** に **顧客データアドレス** の行が表示されていること。表示されていない場合、サーバーは MQTT 配信を提供していません。

サブスクライバーは、1 つの組織のエージェントからデータを受信します。複数の組織のエージェントのデータを同じシステムに配信するには、組織ごとにサブスクライバーを 1 つ作成します。

## サブスクライバーを作成する { #create-the-subscriber }

手順は、このページ上部のガイドにあります。 App では、**サブスクライバー** の行とサブスクライバーの一覧は次のように表示されます。

![Subscribers row in General settings](../../img/v26-1-3/ja/settings-data-subscribers-dark.png#only-dark) ![Subscribers row in General settings](../../img/v26-1-3/ja/settings-data-subscribers-light.png#only-light)

![Subscribers list](../../img/v26-1-3/ja/subscribers-list-dark.png#only-dark) ![Subscribers list](../../img/v26-1-3/ja/subscribers-list-light.png#only-light)

App は、サブスクライバーの名前を証明書ファイルの名前に使います。`my-system` の場合は `my-system.crt` になります。**組織** のリストには、MQTT エージェントを持つ組織が表示されます。

App はサブスクライバーを作成し、**クライアント証明書** のステップを開きます。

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
| **CSR をアップロード** (推奨) | 受信側システム上。秘密鍵がそこから外に出ることはありません。 | システムの所有者が証明書署名要求を作成できる場合。 |
| **鍵と証明書を生成** | Scurid Server 上。ダウンロードできるのは 1 回だけです。 | テストなどで、すぐに使える証明書が必要な場合。 |

どちらの場合も、**有効期間** で証明書の有効期間を **30 日**、**90 日**、**1 年**、**2 年**、**3 年** から選択します。デフォルトは 1 年です。

## CSR をアップロードする { #upload-a-csr }

1. 受信側システムで、秘密鍵と証明書署名要求 (CSR) を作成します。

    ```shell
    openssl req -new -newkey ec -pkeyopt ec_paramgen_curve:P-256 \
      -pkeyopt ec_param_enc:named_curve -nodes \
      -keyout my-system.key -out my-system.csr -subj "/CN=my-system"
    ```

    サーバーは CSR のサブジェクトを置き換えるため、そこに指定する名前は何でもかまいません。使用できる鍵は、ECDSA P-256、P-384、P-521、2048 ビット以上の RSA、および Ed25519 です。

2. App で **CSR をアップロード** を選択します。
3. **ファイルを選択** をクリックして `my-system.csr` を選択するか、その内容を貼り付けます。
4. **有効期間** を選択します。
5. **証明書を発行** をクリックします。
6. **証明書を保存** と **Scurid CA を保存** をクリックします。
7. **完了** をクリックします。

証明書と `scurid-ca.pem` を受信側システムの所有者に送ります。秘密鍵 `my-system.key` は受信側システムに残ります。

## 鍵と証明書を生成する { #generate-a-key-and-certificate }

1. **鍵と証明書を生成** を選択します。
2. **有効期間** を選択します。
3. **証明書を発行** をクリックします。
4. **証明書を保存**、**秘密鍵を保存**、**Scurid CA を保存** をクリックします。
5. **完了** をクリックします。

!!! warning
    秘密鍵が表示されるのは 1 回だけです。Scurid はコピーを保持しません。紛失した場合は、新しい証明書を発行してください。

3 つのファイルを、安全な経路で受信側システムの所有者に渡します。

### 受信側システムに必要なもの { #what-the-receiving-system-needs }

**証明書を発行しました** 画面の **接続** に、必要なものがすべて表示されます。

| 項目 | 確認できる場所 |
|---|---|
| アドレス | 画面の **アドレス**、および **設定 > 一般** の **顧客データアドレス**。 |
| トピック | 画面の **トピック**。例: `scurid/v1/data/<organization>/#`。 |
| Scurid CA 証明書 | `scurid-ca.pem`。**設定 > 一般** の **Scurid CA 証明書** の行からもダウンロードできます。 |
| クライアント証明書 | 保存した `.crt` ファイル。 |
| 秘密鍵 | CSR の手順で作成した `my-system.key`、または保存した `.key` ファイル。 |

続けて [MQTT クライアントを接続する](connect-client.md)に進みます。

## 証明書を更新または失効させる { #renew-or-revoke-a-certificate }

**設定 > 一般 > サブスクライバー** からサブスクライバーを開きます。**証明書** カードには、現在の証明書の状態が表示されます。たとえば、**<em>日付</em> まで有効**、**<em>日数</em> 日後に期限切れ**、**期限切れ**、**証明書なし** などです。

更新するには:

1. **更新** をクリックします。
2. 最初の証明書を発行したときと同じように、新しい CSR をアップロードするか、新しい鍵を生成します。
3. **証明書を発行** をクリックします。

以前の証明書は有効期限が切れるまで引き続き使用できるため、受信側システムはダウンタイムなしで新しい証明書に切り替えられます。

秘密鍵を紛失した場合などに証明書を失効させるには、証明書を更新し、**証明書を発行** をクリックする前に **現在の証明書を今すぐ失効させる** を選択します。失効した証明書を使用している接続は、ただちに切断されます。

## サブスクライバーを無効化または削除する { #disable-or-delete-a-subscriber }

**設定 > 一般 > サブスクライバー** からサブスクライバーを開きます。

| 操作 | 効果 |
|---|---|
| **無効にする** | サブスクライバーはただちに切断され、接続できなくなります。証明書は有効なままです。レコードは[保持期間](delivery-and-retention.md)の範囲内で、そのサブスクライバーを待ち続けます。再び接続できるようにするには、**有効にする** をクリックします。 |
| **削除** | サブスクライバーとその配信位置が削除され、証明書は使用できなくなります。この操作は元に戻せません。 |

## 関連項目 { #see-also }

- [MQTT クライアントを接続する](connect-client.md)
- [配信と保持期間](delivery-and-retention.md)
- [データフローを監視する](../monitor-data-flow.md)
