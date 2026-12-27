他のアプリケーションと同様に、ログ記録は Scurid に欠かせない要素です。アイデンティティの承認や拒否など、アイデンティティに対する重要な操作のログ記録には、特に注意が払われています  

ログは App 内で直接確認でき、Scurid Backend に保存されます。重要な操作を記録するだけでなく、ログには署名も付与され、必要に応じて検証することで、あらゆる改ざんを防ぎます。

ログは大きく 2 つのカテゴリに分かれます :

* アプリケーション (App) ログ。Scurid Platform App アプリケーションの運用記録です
* アイデンティティログ。ユーザーまたはバックエンドがアイデンティティワークフローを処理する際に記録されます


## App ログにアクセスする { #access-app-logs }

1. App を起動し、左側から Logs メニューにアクセスします ![ログ](../img/v26-1-3/logs-menu-dark.png#only-dark) ![ログ](../img/v26-1-3/logs-menu-light.png#only-light)
2. **App** をクリックします ![App ログ](../img/v26-1-3/app-log-dark.png#only-dark) ![App ログ](../img/v26-1-3/app-log-light.png#only-light)
3. App ログは、次のログレベルに分類されます ![ログレベル](../img/v26-1-3/app-log-levels-dark.png#only-dark) ![ログレベル](../img/v26-1-3/app-log-levels-light.png#only-light)
4. ログは直近 7 日間の移動ウィンドウで自動的に絞り込まれます。この範囲は日時ウィジェットで調整できます ![ウィジェット](../img/v26-1-3/log-edit-time-dark.png#only-dark) ![ウィジェット](../img/v26-1-3/log-edit-time-light.png#only-light)
5. フリーテキストの検索バーで検索します ![検索](../img/v26-1-3/log-search-dark.png#only-dark) ![検索](../img/v26-1-3/log-search-light.png#only-light)

## アイデンティティログにアクセスする { #access-identity-logs }
1. Logs メニューの Identity オプションをクリックすると、過去 14 日間のアイデンティティログが一覧表示されます ![アイデンティティログ](../img/v26-1-3/identity-log-dark.png#only-dark) ![アイデンティティログ](../img/v26-1-3/identity-log-light.png#only-light)
2. アイデンティティログには、アイデンティティに対して実行されたすべてのアイデンティティワークフローアクションが含まれます。各アクションは、Platform アイデンティティを使って署名されます。これは、各お客様の Scurid バックエンドのデプロイに紐づく一意のアイデンティティです。ログは次の検索ボックスで検索します ![検索ボックス](../img/v26-1-3/identity-log-search-dark.png#only-dark) ![検索ボックス](../img/v26-1-3/identity-log-search-light.png#only-light)
3. より大きいページサイズを選ばない限り、各ページには 100 件が表示されます。続きを見るには、次のページに移動します ![ページ](../img/v26-1-3/log-pagination-dark.png#only-dark) ![ページ](../img/v26-1-3/log-pagination-light.png#only-light) 
