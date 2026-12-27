---
hide:
  - navigation
  - toc
---

<div class="sg" markdown>

# ログの検索と絞り込み { #search-and-filter-logs }

App ログをログレベルと期間で絞り込み、検索します。

1. **アプリログを開く.** App を起動し、左側の **ログ** メニューで **アプリ** をクリックします。
2. **ログレベルを選ぶ.** **種類で並べ替え** でログレベルを選択します: **All**、**Info**、**Warn**、**Debug**、**Trace**、**Error**。
3. **期間を調整.** ログは直近 7 日間の移動ウィンドウで絞り込まれます。**時間を編集** をクリックして調整します。
4. **ログを検索.** **ログメッセージを検索** に入力して、フリーテキストで検索します。

</div>
<script type="application/json" class="sg-data">
{"phone": false, "screens": [
  {"nav": "App", "title": "アプリ", "body": [{"t": "buttons", "items": [{"label": "時間を編集  2026-12-19 - 2026-12-26  (UTC)"}]}, {"t": "select", "label": "種類で並べ替え", "value": "All"}, {"t": "table", "mono": false, "head": ["種類", "日付", "メッセージ"], "rows": [["Info", "2026-12-26 09:40:12 UTC", "Agent connected"], ["Warn", "2026-12-26 09:38:51 UTC", "Connection restored"]]}]},
  {"nav": "App", "title": "アプリ", "body": [{"t": "buttons", "items": [{"label": "時間を編集  2026-12-19 - 2026-12-26  (UTC)"}]}, {"t": "select", "label": "種類で並べ替え", "value": "Error", "hl": true}, {"t": "table", "mono": false, "head": ["種類", "日付", "メッセージ"], "rows": [["Error", "2026-12-26 09:38:02 UTC", "Connection lost"]]}]},
  {"nav": "App", "title": "アプリ", "body": [{"t": "buttons", "items": [{"label": "時間を編集  2026-12-19 - 2026-12-26  (UTC)", "hl": true}]}, {"t": "select", "label": "種類で並べ替え", "value": "All"}, {"t": "table", "mono": false, "head": ["種類", "日付", "メッセージ"], "rows": [["Info", "2026-12-26 09:40:12 UTC", "Agent connected"], ["Warn", "2026-12-26 09:38:51 UTC", "Connection restored"]]}]},
  {"nav": "App", "title": "アプリ", "body": [{"t": "buttons", "items": [{"label": "時間を編集  2026-12-19 - 2026-12-26  (UTC)"}]}, {"t": "field", "value": "connection", "hl": true}, {"t": "table", "mono": false, "head": ["種類", "日付", "メッセージ"], "rows": [["Warn", "2026-12-26 09:38:51 UTC", "Connection restored"], ["Error", "2026-12-26 09:38:02 UTC", "Connection lost"]]}]}
]}
</script>

他のアプリケーションと同様に、ログ記録は Scurid に欠かせない要素です。アイデンティティの承認や拒否など、アイデンティティに対する重要な操作のログ記録には、特に注意が払われています  

ログは App 内で直接確認でき、Scurid Backend に保存されます。重要な操作を記録するだけでなく、ログには署名も付与され、必要に応じて検証することで、あらゆる改ざんを防ぎます。

ログは大きく 2 つのカテゴリに分かれます :

* アプリケーション (App) ログ。Scurid Platform App アプリケーションの運用記録です
* アイデンティティログ。ユーザーまたはバックエンドがアイデンティティワークフローを処理する際に記録されます


## App ログにアクセスする { #access-app-logs }
手順は、このページ上部のガイドにあります。

左側の **ログ** メニュー:

![ログ](../img/v26-1-3/ja/logs-menu-dark.png#only-dark) ![ログ](../img/v26-1-3/ja/logs-menu-light.png#only-light)

**アプリ** ログ:

![App ログ](../img/v26-1-3/ja/app-log-dark.png#only-dark) ![App ログ](../img/v26-1-3/ja/app-log-light.png#only-light)

App ログは、次のログレベルに分類されます:

![ログレベル](../img/v26-1-3/ja/app-log-levels-dark.png#only-dark) ![ログレベル](../img/v26-1-3/ja/app-log-levels-light.png#only-light)

ログは直近 7 日間の移動ウィンドウで自動的に絞り込まれます。この範囲は日時ウィジェットで調整できます:

![ウィジェット](../img/v26-1-3/ja/log-edit-time-dark.png#only-dark) ![ウィジェット](../img/v26-1-3/ja/log-edit-time-light.png#only-light)

フリーテキストの検索バーで検索します:

![検索](../img/v26-1-3/ja/log-search-dark.png#only-dark) ![検索](../img/v26-1-3/ja/log-search-light.png#only-light)

## アイデンティティログにアクセスする { #access-identity-logs }
1. **ログ** メニューの **アイデンティティ** オプションをクリックすると、過去 14 日間のアイデンティティログが一覧表示されます ![アイデンティティログ](../img/v26-1-3/ja/identity-log-dark.png#only-dark) ![アイデンティティログ](../img/v26-1-3/ja/identity-log-light.png#only-light)
2. アイデンティティログには、アイデンティティに対して実行されたすべてのアイデンティティワークフローアクションが含まれます。各アクションは、Platform アイデンティティを使って署名されます。これは、各お客様の Scurid バックエンドのデプロイに紐づく一意のアイデンティティです。ログは次の検索ボックスで検索します ![検索ボックス](../img/v26-1-3/ja/identity-log-search-dark.png#only-dark) ![検索ボックス](../img/v26-1-3/ja/identity-log-search-light.png#only-light)
3. より大きいページサイズを選ばない限り、各ページには 100 件が表示されます。続きを見るには、次のページに移動します ![ページ](../img/v26-1-3/ja/log-pagination-dark.png#only-dark) ![ページ](../img/v26-1-3/ja/log-pagination-light.png#only-light) 
