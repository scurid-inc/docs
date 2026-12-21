## Scurid App { #scurid-app }

TLS 接続でデータが送信されたら、Scurid App でデバイスを承認できます。

Scurid App にログインし、`Identities` タブを開きます。
`Identities` タブの中で、`Pending` タブを開きます。
サーバーに正しく送信されていれば、登録リクエストが表示されます。

![scurid_app_pending](../img/scurid_app_registry_pending.png)

承認したいデバイスをクリックし、ページ下部の approve をクリックします。

![scurid_app_approve](../img/scurid_app_registry_details.png)

承認処理では、Scurid SSI サービスにトランザクションを登録するのに数秒かかります。このサービスが、データを分散型台帳に登録します。

![scurid_app_approval_process](../img/scurid_app_loading_after_approval.png)

承認が完了すると、Scurid App で該当するアイデンティティの確認メッセージが表示されます。
モーダルの外側をクリックすると閉じます。

![scurid_app_after_approval_done](../img/scurid_app_after_approval_done.png)

承認されたアイデンティティは、`Approved` タブに表示されます。

![scurid_app_approved_tab](../img/scurid_app_approved_tab.png)
