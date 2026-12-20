# データの保存先を選ぶ { #choose-where-device-data-goes }

各エージェントは、SQL データベース、NoSQL データベース、MQTT サブスクライバーのいずれか 1 つの送信先にデータを送信します。送信先は Scurid App でエージェントごとに設定します。

## 送信先の概要 { #destinations-at-a-glance }

| 送信先 | データベース | データの行き先 | 適した用途 |
|---|---|---|---|
| **SQL** | CockroachDB | データベース内のテーブル。レコードごとに 1 行。 | デバイスデータを SQL でクエリする場合。 |
| **NoSQL** | MongoDB | MongoDB データベース。1 つ以上のストレージ名の下に保存されます。 | 複数の構造のドキュメントを保存する場合。 |
| **NoSQL** | InfluxDB | バケット。タグ付きの時系列ポイントとして保存されます。 | 時間の経過に伴う測定値を保存する場合。 |
| **MQTT** | なし | 自社のシステム。Scurid Server から MQTT で配信されます。 | 別のシステムがデータを到着次第利用する場合。[MQTT でデータを受信する](mqtt/index.md)を参照してください。 |

エージェントの送信先は 1 つだけです。MQTT に設定したエージェントが同時にデータベースに書き込むことはなく、送信先の種類は保存後に変更できません。

## サーバーでストレージを設定する { #configure-storage-on-the-server }

データベースを送信先にするには、まずそのデータベースへの接続が必要です。MQTT にはストレージの設定は不要です。

1. **Settings > Storage** を開きます。
2. 使用するデータベースのカードで、**Self-hosted** または **Cloud-hosted** をクリックします。
3. 以下の説明に従って接続情報を入力します。

## CockroachDB { #cockroachdb }

**CockroachDB** カードで **Self-hosted** をクリックし、次の項目を入力します。

| フィールド | 説明 |
|---|---|
| **Database Name** | デバイスデータを保存するデータベース。 |
| **Database Url** | データベースのアドレス。 |
| **Username** | データベースのユーザー。 |
| **Password** | そのユーザーのパスワード。 |
| **Alias/Name** | App でこの接続に付ける名前。 |

**Save** をクリックします。

## MongoDB { #mongodb }

**MongoDB** カードで **Self-hosted** をクリックし、次の項目を入力します。

| フィールド | 説明 |
|---|---|
| **Database Name** | デバイスデータを保存するデータベース。 |
| **Database Url** | データベースのアドレス。 |
| **Username** | データベースのユーザー。 |
| **Password** | そのユーザーのパスワード。 |
| **Alias/Name** | App でこの接続に付ける名前。 |
| **Max Pool Size** | サーバーが開く接続の最大数。 |
| **ConnectTimeout (ms)** | サーバーが接続を待つ時間 (ミリ秒)。 |
| **Auth Source** | ユーザーを保持するデータベース。例: `admin`。 |

**Save** をクリックします。

## InfluxDB { #influxdb }

InfluxDB の接続は、名前付きの構成として管理されます。エージェントには 1 つの構成を割り当てます。

**InfluxDB** カードで **Self-hosted** をクリックし、**Create new configuration** を選択して、次の項目を入力します。

| フィールド | 説明 |
|---|---|
| **Database URL** | InfluxDB サーバーのアドレス。 |
| **Server Token** | InfluxDB の API トークン。 |
| **Config Name** | この構成の名前。名前は一意です。 |
| **Bucket Name** | 書き込み先のバケット。 |
| **Organization** | InfluxDB の組織。 |
| **Retention Period Hours** | InfluxDB がデータを保持する時間 (時間単位)。 |

**Add configuration** をクリックします。

## クラウドホスト型データベース { #cloud-hosted-databases }

!!! note "ドラフト"
    このセクションは現在作成中です。

## エージェントの送信先を設定する { #set-the-destination-for-an-agent }

1. エージェントのデータの[データ構造を定義](schemas.md)します。InfluxDB ではデータ構造を使用しません。
2. **Devices > Agents** を開き、エージェントを選択します。
3. **Data Storage** タブを開きます。
4. **Data Destination** で、**SQL**、**NoSQL**、**MQTT** のいずれかを選択します。
5. 選択した送信先に応じてフィールドを入力します。

    | 送信先 | フィールド |
    |---|---|
    | **SQL** | **Database Name**: CockroachDB。**Hosted Location**: **Cloud** または **On Premise**。**Data Schema Template**: 構造を 1 つ。**Data Storage Name**: テーブル名。 |
    | **NoSQL**、MongoDB | **Database Name**: MongoDB。**Data Schema Template**: 構造を 1 つ以上。**Data Storage Name**: 1 つ以上の名前 (カンマ区切り)。 |
    | **NoSQL**、InfluxDB | **Database Name**: InfluxDB。**Configuration Name**: 書き込み先の InfluxDB 構成。 |
    | **MQTT** | **Data Schema Template**: 構造 1 つとその **Version**。**Sign records**: デフォルトでオン。 |

6. **Update** をクリックします。

**Data Storage Name** には、英字、数字、`_` を使用できます。

送信先がデータベースの場合、**Update** をクリックした後は設定を変更できません。MQTT の場合は、後から別の構造やバージョンを選択したり、**Sign records** をオンまたはオフに切り替えたりできます。エージェントは再起動なしで変更を反映します。

エージェントを MQTT に設定したら、そのデータを受信するために[サブスクライバーを追加](mqtt/add-subscriber.md)します。

## 署名付きレコードと署名なしレコード { #signed-and-unsigned-records }

**MQTT。** **Sign records** がオンの場合、エージェントは自身の DID のキーですべてのレコードに署名し、サブスクライバーは[署名を検証](mqtt/verify-signatures.md)できます。サーバーは、そのエージェントからの署名なしレコードを拒否します。署名なしでレコードを配信するには、スイッチをオフにします。その場合もレコードにはペイロードのダイジェスト、シーケンス番号、取得時刻が含まれますが、どのデバイスが送信したかは証明されません。

**データベース。** エージェントはすべての行に署名します。サーバーは行を保存するときに署名をチェックします。ただし、InfluxDB に保存する行はチェックしません。署名を検証できない行は保存され、無効なエントリとしてカウントされて、App ログに報告されます (エージェントごとに 1 日 1 回まで)。[保存されたデータを表示する](view-device-data.md)を参照してください。このような行を拒否するには、`-data-reject-invalid-signatures` を指定してサーバーを起動します。[サーバーフラグ](../server/flags.md)を参照してください。
