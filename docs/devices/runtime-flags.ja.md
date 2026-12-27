---
hide:
  - navigation
  - toc
---

<div class="sg" markdown>

# ランタイムフラグを表示する { #view-an-agents-runtime-flags }

承認済みの Edge Agent がどのように起動されたかを、デバイスにサインインせずに確認します。

1. **エージェントを開く.** **エージェント** で、承認済みリストから Line 01 Rover を選択します。
2. **フラグを探す.** エージェント名の下にある **フラグ** を<span class="sg-d">クリック</span><span class="sg-p">タップ</span>して、最後に報告された設定を表示します。
3. **間隔を確認.** **syncrate** を確認します。この例では、エージェントは 10 秒ごとにチェックインします。

</div>
<script type="application/json" class="sg-data">
{"screens": [
  {"nav": "Agents", "title": "エージェント", "body": [
    {"t": "chips", "items": ["承認済み: 3", "保留中: 0", "失効済み: 0"], "on": 0},
    {"t": "cards", "items": [
      {"name": "Line 01 Rover", "sub": "Assembly floor", "hl": true},
      {"name": "Inspection arm", "sub": "Assembly floor"},
      {"name": "Ground station", "sub": "Test site"}]}],
   "phone": {"body": [
    {"t": "chips", "items": ["保留中 0", "承認済み 3"], "on": 1},
    {"t": "cards", "items": [
      {"name": "Line 01 Rover", "sub": "Assembly floor", "hl": true},
      {"name": "Inspection arm", "sub": "Assembly floor"},
      {"name": "Ground station", "sub": "Test site"}]}]}},
  {"nav": "Agents", "crumb": "エージェント", "title": "Line 01 Rover", "status": "承認済み", "body": [
    {"t": "buttons", "items": [{"label": "フラグ", "icon": "flag", "hl": true}], "note": "Scurid Edge Agent"},
    {"t": "rows", "items": [{"label": "概要", "bold": true}, {"label": "一般情報"}, {"label": "コンテキスト"}]}]},
  {"nav": "Agents", "crumb": "エージェント   /   Line 01 Rover", "title": "ランタイムフラグ", "body": [
    {"t": "table", "head": ["フラグ", "値"], "rows": [["address", "localhost"], ["name", "line01-rover"], ["port", ":4040"], ["syncrate", "10s"]], "hl": 3}],
   "stamp": "最終レポート   09:40 UTC"}
]}
</script>

!!! warning "ベータ"
    v26.1.3 ベータビルドで利用できます。一般提供までに詳細が変更される場合があります。

フラグはエージェント自身が報告するため、デバイスがどのように起動されたかを確認できます。

## 始める前に { #before-you-begin }

- エージェントが承認済みである必要があります。エージェントは承認後にのみフラグを報告します。
- エージェントがサーバーの MQTT ポート (デフォルトは `8883`) に到達できる必要があります。[ポート](../reference/ports.md)を参照してください。

## ランタイムフラグを開く { #open-the-runtime-flags }

1. **エージェント** に移動し、エージェントを開きます。
2. ヘッダーのエージェント名の下にある **フラグ** をクリックします。

**ランタイムフラグ** パネルが開き、**フラグ** と **値** の表がフラグ名順に表示されます。パネルは読み取り専用です。フラグを変更するには、デバイス上で新しい値を指定してエージェントを再起動します。

パネルを閉じるには、もう一度 **フラグ** をクリックするか、閉じるボタンをクリックします。

iPhone と iPad では、**エージェント** タブからエージェントを開き、**フラグ** をタップします。

![Agent details](../img/v26-1-3/ios-agent-detail-dark.png#only-dark){ width=260 }![Agent details](../img/v26-1-3/ios-agent-detail-light.png#only-light){ width=260 }
![Runtime flags](../img/v26-1-3/ios-agent-flags-dark.png#only-dark){ width=260 }![Runtime flags](../img/v26-1-3/ios-agent-flags-light.png#only-light){ width=260 }

## 報告される内容 { #what-is-reported }

エージェントは、受け付けるすべてのコマンドラインフラグを、有効になっている値とともに報告します。設定しなかったフラグは、デフォルト値で表示されます。空の値は `""` と表示されます。

例:

| フラグ | 値 |
|---|---|
| `address` | `localhost` |
| `name` | `gateway01` |
| `port` | `:4040` |
| `spaaddr` | `scurid.example.com:443` |
| `syncrate` | `10s` |

値は、エージェントの起動時に指定されたとおりに表示されます。`mode` と `otainagent` は、コマンドラインで渡された内容を示すもので、その時点でどのプロセスが OTA アップデートを処理しているかを示すものではありません。

各フラグの役割については、[エージェントフラグ](../agent/flags.md)を参照してください。

パネル下部の行には、エージェントが最後に報告した日時が UTC で表示されます。

| パネルの表示 | 意味 |
|---|---|
| **最終レポート** と日時 | 値はエージェントの最新の報告によるものです。 |
| **フラグのレポートはまだありません** と **最初のレポートを待機中** | サーバーにこのエージェントからの報告がありません。エージェントがオフラインであるか、まだ承認されていないか、フラグを報告しないバージョンを実行している可能性があります。 |
| **フラグは定義されていません** | エージェントが空のリストを報告しました。 |

## 値が更新されるタイミング { #when-the-values-update }

エージェントは次のタイミングで報告を送信します。

- 承認された後
- 起動するたび
- サーバーに再接続するたび

サーバーは各エージェントの最新の報告を保持するため、現在オフラインのエージェントのフラグも確認できます。

パネルを開いている間に報告が届くと、表はその場で更新され、追加または変更された行が数秒間ハイライト表示されます。
