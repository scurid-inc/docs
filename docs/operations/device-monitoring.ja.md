---
hide:
  - navigation
  - toc
---

<div class="sg" markdown>

# Autonomous Edge でデバイスを監視する { #monitor-devices-with-autonomous-edge }

組織で Autonomous Edge をオンにすると、その組織のデバイスが App の Device Monitoring ダッシュボードに異常を報告するようになります。

1. **組織を開く.** App で **設定 > 組織** に移動し、組織を開きます。
2. **デバイスを確認.** **デバイス** タブで、監視したいデバイスが一覧にあることを確認します。追加するには、**デバイスを追加** をクリックします。
3. **AutonomousEdge を開く.** **AutonomousEdge** タブを開きます。
4. **オンにする.** **Autonomous Edge Intelligence** をオンにします。
5. **保存する.** **保存** をクリックします。
6. **確認する.** **Autonomous Edge Intelligence を有効にする** で **確認** をクリックします。

</div>
<script type="application/json" class="sg-data">
{"phone": false, "screens": [
  {"nav": "Organizations", "title": "組織", "body": [
    {"t": "rows", "items": [{"label": "Assembly floor", "hl": true}, {"label": "Test site"}]}]},
  {"nav": "Organizations", "crumb": "組織", "title": "Assembly floor", "body": [
    {"t": "tabs", "items": ["デバイス", "アイデンティティの概要", "設定", "AutonomousEdge"], "on": 0},
    {"t": "buttons", "items": [{"label": "デバイスを追加"}]},
    {"t": "rows", "chevron": false, "items": [{"label": "Line 01 Rover", "hl": true}, {"label": "Inspection arm"}]}]},
  {"nav": "Organizations", "crumb": "組織", "title": "Assembly floor", "body": [
    {"t": "tabs", "items": ["デバイス", "アイデンティティの概要", "設定", "AutonomousEdge"], "on": 0, "hl": 3},
    {"t": "buttons", "items": [{"label": "デバイスを追加"}]},
    {"t": "rows", "chevron": false, "items": [{"label": "Line 01 Rover"}, {"label": "Inspection arm"}]}]},
  {"nav": "Organizations", "crumb": "組織", "title": "Assembly floor", "body": [
    {"t": "tabs", "items": ["デバイス", "アイデンティティの概要", "設定", "AutonomousEdge"], "on": 3},
    {"t": "switch", "label": "Autonomous Edge Intelligence", "on": true, "hl": true},
    {"t": "buttons", "items": [{"label": "保存", "primary": true}]}]},
  {"nav": "Organizations", "crumb": "組織", "title": "Assembly floor", "body": [
    {"t": "tabs", "items": ["デバイス", "アイデンティティの概要", "設定", "AutonomousEdge"], "on": 3},
    {"t": "switch", "label": "Autonomous Edge Intelligence", "on": true},
    {"t": "buttons", "items": [{"label": "保存", "primary": true, "hl": true}]}]},
  {"nav": "Organizations", "crumb": "組織", "title": "Assembly floor", "body": [
    {"t": "tabs", "items": ["デバイス", "アイデンティティの概要", "設定", "AutonomousEdge"], "on": 3},
    {"t": "switch", "label": "Autonomous Edge Intelligence", "on": true}],
   "dialog": {"title": "Autonomous Edge Intelligence を有効にする", "body": [
     {"t": "text", "text": "組織「Assembly floor」の Autonomous Edge Intelligence を有効にしてもよろしいですか？"}],
    "actions": [{"label": "確認", "primary": true, "hl": true}]}}
]}
</script>

!!! warning "実験的機能"
    この機能は実験的なものであり、予告なく変更される場合があります。

Autonomous Edge はデバイス上で動作し、そのデバイスの通常の動作を学習します。CPU、メモリ、ネットワークのアクティビティが通常の状態から外れると、異常として検出して分類し、App の Device Monitoring ダッシュボードに報告します。

検知はデバイス自体で実行されます。結果はネットワーク経由で送信されるため、ダッシュボードにデバイスが表示されるのは、デバイスが接続されている間だけです。

## 要件 { #requirements }

- Scurid Edge Agent を実行している Linux デバイス。Autonomous Edge は、Linux 上で動作するエージェントでのみサポートされます。
- デバイスに `autonomous-edge` サービスとして Autonomous Edge がインストールされていること。このサービスの起動と停止はエージェントが行います。
- エージェントが組織に割り当てられていること。Autonomous Edge は、デバイス単位ではなく組織全体に対してオンにします。
- ダッシュボードを表示するための macOS 版 Scurid App。Linux と Windows では、**ログ > デバイス** を利用できません。

### デバイスに Autonomous Edge をインストールする { #install-autonomous-edge-on-the-device }

!!! note "ドラフト"
    このセクションは作成中です。

## 検知の仕組み { #how-detection-works }

Autonomous Edge は一定の間隔でデバイスをサンプリングし、2 つの検出器を組み合わせて使用します。

| 検出器 | 仕組み | 異常の診断結果 |
|---|---|---|
| オートエンコーダー | デバイス上で学習したモデルです。再現できないサンプルにフラグを付けます。 | CPU、ログイン、ネットワークのカテゴリ |
| 移動平均 | 新しい値を、直近の値の移動平均と比較します。 | メモリのカテゴリ |

通常と異なるサンプルが 1 つあるだけでは、異常として検出されません。各検出器は直近のサンプルを調べ、通常と異なるサンプルの割合が検出器のしきい値に達したときに異常として検出します。ダッシュボードでは、この割合が異常率として表示されます。

Autonomous Edge は最初の起動時に、デバイスをサンプリングしてベースラインを学習し、その後に検知を開始します。あとから再学習し、停止することなく新しいモデルに切り替えることもできます。

## Autonomous Edge を有効にする { #enable-autonomous-edge }

手順は、このページ上部のガイドにあります。

組織内の各エージェントは、次にサーバーと同期したときに設定を取得し、デバイス上で `autonomous-edge` サービスを起動します。**AutonomousEdge** タブには、組織のデバイスが **再学習** と **リセット** のコントロールとともに一覧表示されるようになります。

!!! note "あとから追加するデバイス"
    設定は、保存した時点で組織に含まれているデバイスに適用されます。Autonomous Edge がすでにオンになっている組織にデバイスを追加した場合は、**Autonomous Edge Intelligence** をオフにして保存し、もう一度オンにして保存してください。

### Autonomous Edge をオフにする { #turn-autonomous-edge-off }

1. **AutonomousEdge** タブで、**Autonomous Edge Intelligence** をオフにします。
2. **保存** をクリックし、続けて **確認** をクリックします。

組織内の各エージェントが、デバイス上の `autonomous-edge` サービスを停止します。

## ダッシュボードを読む { #read-the-dashboard }

ダッシュボードは Scurid がホストしています。App を実行するコンピューターがダッシュボードを読み込むには、インターネットアクセスが必要です。

1. macOS 版の App で、**ログ > デバイス** に移動します。
2. 初回は、**Grafanaログイン** フォームで **ユーザー名** と **パスワード** の入力を求められます。任意のユーザー名とパスワードを入力します。サーバーはこれらを使ってダッシュボードのログインを作成し、保存します。
3. **ダッシュボードを読み込む** をクリックします。
4. **agentDID** でエージェントを選びます。

次回以降は保存されたログインが使われるため、**ダッシュボードを読み込む** をクリックするだけです。

ダッシュボードは直近 1 時間の表示で開き、5 秒ごとに更新されます。

保存されたログインとダッシュボードを削除するには、**クリーンアップ** をクリックし、続けて **削除** をクリックします。この操作は元に戻せません。削除後は、新しいログインを作成できます。

### Current Status { #current-status }

| パネル | 表示内容 |
|---|---|
| Monitoring Status | デバイスが直近 20 秒以内に報告していれば **Active**、それ以外は **No connection** |
| Current Anomaly Risk Score | 最新のリスクスコア |
| Current System Diagnosis | **Normal**、または進行中の異常の診断結果 |

### Anomaly Overview { #anomaly-overview }

| パネル | 表示内容 |
|---|---|
| Number of Detected Anomalies | 選択した時間範囲内の異常 |
| Attack Categories | カテゴリ別の異常 |
| Anomaly Risk Score | リスクスコアの推移 |
| Summary | 各異常の開始、終了、カテゴリ |

### Resource Usage { #resource-usage }

| パネル | 表示内容 |
|---|---|
| System Metrics | デバイスの CPU、メモリ、受信パケット数、コンテキストスイッチ数 |
| Autonomous Edge Metrics | Autonomous Edge 自体が使用する CPU とメモリ |

### Advanced Information from Detection Methods { #advanced-information-from-detection-methods }

オートエンコーダーの再構成誤差、オートエンコーダーの異常率、移動平均の異常率が、それぞれのしきい値とともに表示されます。

## 異常のカテゴリ { #anomaly-categories }

| カテゴリ | 検出される条件 |
|---|---|
| CPU Exhaustion | CPU 使用率が 60% を超えている、平均が 50% を超えている、または異常に不安定である |
| Unauthorized Login Attempts | 直近 60 秒間に SSH ログインの失敗が 5 回を超えた |
| Network Traffic Attack | 受信 TCP 接続試行のレートが異常である |
| Memory Leak | メモリ使用量が着実に増加している |
| Memory Spike | メモリ使用量が急激に変動している |
| Uncategorized AE anomaly | オートエンコーダーが、上記のどのカテゴリにも当てはまらない動作にフラグを付けた |
| Uncategorized MA anomaly | 移動平均が、上記のどのカテゴリにも当てはまらない動作にフラグを付けた |

各異常には、カテゴリが 1 つ割り当てられます。

## 再学習またはリセット { #retrain-or-reset }

新しいソフトウェアをインストールしたあとなど、デバイスの通常の動作が変わり、想定どおりの動作に対してダッシュボードが異常を報告し続ける場合は、デバイスを再学習させます。

再学習とリセットは、**保存** をクリックしなくても、選択したデバイスに即座に適用されます。必要な場合にのみ使用してください。

### 再学習 { #retrain }

1. **設定 > 組織** に移動し、組織を開いて **AutonomousEdge** タブを開きます。
2. デバイスの行で、**再学習** をオンにします。
3. **デバイスの再学習を開始** で **再学習を開始** をクリックします。

エージェントは、次にサーバーと同期したときにリクエストを Autonomous Edge に渡します。Autonomous Edge は、現在のモデルで検知を続けながら、デバイスを再びサンプリングして新しいモデルを学習します。その後 2 つのモデルを比較し、新しいモデルが受け入れられた場合にのみ切り替えます。それ以外の場合は、現在のモデルを使い続けます。

**再学習** スイッチはオンのままになります。あとで新しいリクエストを送信するには、スイッチをオフにして **再学習を停止** で確定し、もう一度オンにします。

### リセット { #reset }

1. **AutonomousEdge** タブのデバイスの行で、**リセット** の横にあるリセット対象を **Autoencoder**、**moving_average**、**Both** から選びます。
2. その横にあるスイッチをオンにします。
3. **デバイスのリセットを開始** で **リセットを開始** をクリックします。

エージェントは、次にサーバーと同期したときにリクエストを Autonomous Edge に渡します。

!!! note "ドラフト"
    このセクションは作成中です。各リセット方法によってデバイス上で何が変わるかは、まだ文書化されていません。

## トラブルシューティング { #troubleshooting }

### Monitoring Status に「No connection」と表示される { #monitoring-status-shows-no-connection }

ダッシュボードが、直近 20 秒間デバイスからデータを受信していません。次の点を確認してください。

1. **組織で Autonomous Edge がオンになっている。** **AutonomousEdge** タブで **Autonomous Edge Intelligence** がオンになっており、**保存** をクリックしていること。
2. **保存した時点でデバイスが組織に含まれていた。** あとから追加した場合は、[Autonomous Edge を有効にする](#enable-autonomous-edge)の説明に従って、設定をいったんオフにしてから再びオンにします。
3. **エージェントが接続されている。** エージェントが設定を取得するのは、サーバーと同期したときだけです。
4. **デバイス上でサービスが動作している。** デバイスで次のコマンドを実行します。

    ```shell
    systemctl is-active autonomous-edge.service
    ```

    Autonomous Edge が動作していれば、出力は `active` になります。

5. **エージェントがサービスを起動できた。** エージェントのログで `autonomous-edge.service` を探します。[エージェントからログを収集する](agent-logs.md)を参照してください。
6. **デバイスがネットワークに到達できる。** Autonomous Edge は接続がなくても検知しますが、ダッシュボードに表示されるのは届いたデータだけです。

### Logs > Device がグレー表示になっている { #logs-device-is-greyed-out }

App の Device Monitoring は macOS でのみ利用できます。Linux と Windows では、このメニュー項目は無効になっています。

### Load Dashboard でエラーが表示される { #load-dashboard-shows-an-error }

| メッセージ | 対処方法 |
|---|---|
| **ユーザー名とパスワードの両方を入力してください。** | 両方のフィールドを入力します。 |
| **保存済みのGrafana認証情報が見つかりません。先にユーザー名とパスワードを入力してください。** | ダッシュボードのログインがまだ存在しません。ユーザー名とパスワードを入力し、**ダッシュボードを読み込む** をクリックします。 |
| **保存済みのGrafanaレコードが不完全です。ユーザー名とパスワードを入力して、もう一度お試しください。** | ユーザー名とパスワードを入力し、もう一度 **ダッシュボードを読み込む** をクリックします。 |

### 再学習またはリセットが反映されない { #retrain-or-reset-has-no-effect }

エージェントが Autonomous Edge にリクエストを渡せるのは、デバイス上で Autonomous Edge が動作している間だけです。上記の手順でサービスを確認してから、もう一度リクエストを送信してください。
