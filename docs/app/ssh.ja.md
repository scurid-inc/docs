# Scurid の SSH 機能 { #ssh-feature-in-scurid }

Scurid には、エージェントから直接開始できる SSH 機能が組み込まれています。この機能は Scurid ネイティブのもので、サードパーティとの連携に依存しないため、安全でスムーズに利用できます。


!!! info "接続と認証の詳細"
    - ポートは動的に管理されるため、どのポートが選ばれるかをユーザーが気にする必要はありません。Scurid App が自動的に処理し、シームレスに接続します。
    - SSH アクセスの認証は、Scurid App に現在ログインしているユーザーに基づいて行われます。
    - エージェントと Scurid Server の間の認証は、Scurid Identity と、エージェントが生成した SSH 鍵ペアによって管理されます。これにより、認可され承認されたエージェントだけが SSH 接続を確立できます。

## SSH の状態遷移 { #ssh-state-flow }
SSH を要求または停止すると、次の状態を遷移します。

### 開始時 { #when-started }
- **Requested**: エージェントが SSH 接続の開始リクエストを受け取ったことを示します。
- **Starting**: Scurid Server とエージェントの間で、ポートの決定とリバース SSH のセットアップのためのネゴシエーションが始まります。
- **Tunnel ready**: ネゴシエーションが完了し、SSH 接続が正常に確立されました。

### 停止時 { #when-stopping }
- **Closing**: ユーザーが SSH 接続の終了を要求すると、内部のワークフローと状態更新によって終了処理が開始されます。
- **Disconnected**: SSH 接続が完全に閉じられました。

## セキュリティと制御 { #security-and-control }
SSH リクエストはユーザーがエージェントから開始しますが、サーバーとのリバース SSH 接続を確立するのはエージェントです。この方式では、デバイスの IP がインターネット上に公開されることがないため、完全な制御とセキュリティが確保されます。

## SSH トンネルを開始する方法 { #how-to-start-an-ssh-tunnel }
1. Scurid App を起動します。
2. エージェントカードに移動します ![page4](../img/v26-1-3/agents-card-dark.png#only-dark) ![page4](../img/v26-1-3/agents-card-light.png#only-light)
3. エージェントがオンラインで、Scurid Server に接続されていることを確認します。これは、最後の接続状態を表示するエージェントカードで確認できます。
4. 上部の SSH アイコンをクリックします。App が SSH 接続を開始し、現在の状態を示すダイアログが開きます。 ![page5](../img/v25-1-2-x/img5.png)
5. SSH トンネルの準備ができると、CLI が表示されます。 ![page6](../img/v25-1-2-x/img6.png)
6. SSH 接続を閉じずに、エージェントカードを閉じたり開き直したりできます。
7. SSH 接続を正しく閉じるには、**Disconnect** をクリックします。![page7](../img/v25-1-2-x/img7.png)

## 追加の設定と通知 { #additional-configuration-and-notifications }

### 通知 { #notification }
- ベルの通知アイコンをクリックすると、SSH トンネルの状態に関するライブ通知を確認できます。サイドバーが開き、すべての接続状態がリアルタイムで更新されます。 ![page7](../img/v25-1-2-x/img8.png)

### 文字サイズの調整 { #text-size-adjustment }
* 組み込みの SSH ターミナルでは、文字サイズを拡大または縮小できます。
* SSH ウィンドウ上部のパネルを使用します ![page7](../img/v25-1-2-x/img9.png)

## SSH 接続のトラブルシューティング { #troubleshooting-ssh-connections }
- SSH の確立に時間がかかる場合、エージェントが利用できない、エージェントがオフラインである、ネットワーク接続が不安定である、といった原因が考えられます。
- **Disconnect** をクリックし、接続をやり直してください。
