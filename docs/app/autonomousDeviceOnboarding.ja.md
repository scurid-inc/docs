---
hide:
  - navigation
  - toc
---

<div class="sg" markdown>

# デバイスを自動的にオンボーディングする { #onboard-devices-automatically }

App で新しい Edge Agent を承認し、そのエージェントが登録するアイデンティティをサーバーに承認させます。

1. **保留中を表示.** デバイスでエージェントが起動したら、**エージェント** に移動して **保留中** を選択します。
2. **エージェントを開く.** 確認するエージェントを選択します。エージェントはアイデンティティとともに、関連するハードウェアの詳細も送信します。
3. **エージェントを承認.** <span class="sg-d">**承認** をクリックします。</span><span class="sg-p">**エージェントの操作**、**承認** の順にタップします。</span> 承認されたエージェントは、**承認済み** リストから利用できるようになります。
4. **アイデンティティ設定を開く.** <span class="sg-d">**設定 > アイデンティティ** に移動します。</span><span class="sg-p">**設定** タブを開き、**アイデンティティの承認** をタップします。</span>
5. **自動承認をオン.** **自動承認** をオンにします。以降、承認済みエージェントから届く新しいアイデンティティは、手動で確認しなくても承認されます。

</div>
<script type="application/json" class="sg-data">
{"screens": [
  {"nav": "Agents", "title": "エージェント", "body": [
    {"t": "chips", "items": ["承認済み: 2", "保留中: 1", "失効済み: 0"], "on": 0, "hl": 1},
    {"t": "cards", "items": [
      {"name": "Inspection arm", "sub": "Assembly floor"},
      {"name": "Ground station", "sub": "Test site"}]}],
   "phone": {"body": [
    {"t": "chips", "items": ["保留中 1", "承認済み 2"], "on": 1, "hl": 0},
    {"t": "cards", "items": [
      {"name": "Inspection arm", "sub": "0x4c1D07e2…9aE25 · 承認済み"},
      {"name": "Ground station", "sub": "0x90bF3a6C…d17B0 · 承認済み"}]}]}},
  {"nav": "Agents", "title": "エージェント", "body": [
    {"t": "chips", "items": ["承認済み: 2", "保留中: 1", "失効済み: 0"], "on": 1},
    {"t": "cards", "items": [
      {"name": "Line 01 Rover", "sub": "組織なし", "hl": true}]}],
   "phone": {"body": [
    {"t": "chips", "items": ["保留中 1", "承認済み 2"], "on": 0},
    {"t": "cards", "items": [
      {"name": "Line 01 Rover", "sub": "0x7b3E90aC…41f2D · 保留中", "hl": true}]}]}},
  {"nav": "Agents", "crumb": "エージェント", "title": "Line 01 Rover", "status": "保留中", "body": [
    {"t": "buttons", "items": [{"label": "承認", "primary": true, "hl": true}]},
    {"t": "tabs", "items": ["概要", "一般情報", "コンテキスト"], "on": 0}],
   "phone": {"crumb": "エージェント   /   Line 01 Rover", "title": "エージェントの操作", "status": "", "body": [
    {"t": "rows", "chevron": false, "items": [{"label": "承認", "hl": true}]}]}},
  {"nav": "Identity", "title": "アイデンティティ", "body": [
    {"t": "switch", "label": "自動承認", "on": false}],
   "phone": {"title": "設定", "body": [
    {"t": "rows", "items": [{"label": "サーバー接続"}, {"label": "アイデンティティの承認", "hl": true}, {"label": "サーバー"}]}]}},
  {"nav": "Identity", "title": "アイデンティティ", "body": [
    {"t": "switch", "label": "自動承認", "on": true, "hl": true}],
   "phone": {"crumb": "設定", "title": "アイデンティティの承認"}}
]}
</script>

エージェントフレームワークは、中核機能の一部として、デバイス自身にアイデンティティを生成させ、アイデンティティワークフローのアクションを要求させることを可能にします。

## 特長 { #features }
1. IoT ネットワークにデプロイされたすべてのエージェントの追跡を簡素化します
2. デバイスアイデンティティの追跡を、各デバイスだけでなく各エージェントにも拡張します
3. 信頼済みのエージェントから届いたアイデンティティを自動承認でき、個々のアイデンティティワークフローをさらに簡素化します

## ステップ 1 - IoT デバイスで Scurid Edge Agent を実行する { #step-1-executing-scurid-edge-agent-on-iot-device }
1. エージェント `./scuridedgeagent` を実行します 
   1. エージェントは `-syncrate` フラグを公開しています `./scuridedgeagent -syncrate 90s`
   2. `-syncrate` は、Edge Agent が Scurid バックエンドに対して、保留中のエージェントのステータスを確認する頻度を定義します
   3. エージェントは起動時に `-syncrate` を使い始めます。エージェントのステータスが確定した後も、サーバーへのハートビートの間隔として `-syncrate` を使い続けます
2. エージェントの実行に成功すると、まだ作成されていない場合は、`-store` フラグで定義された場所に、新しいエージェントアイデンティティを含む `config.yaml` ファイルが自動的にセットアップされます。続いて、`-spaaddr` フラグでエージェントに渡されたサーバーへの接続を試み、新しいエージェントのアイデンティティをサーバーに通知します
3. ユーザーがアイデンティティを確認した後、その判断 (承認 / 失効) に応じて、エージェントは承認キーをダウンロードし、`config.yaml` に追記します

## ステップ 2 - Scurid App または API によるエージェントワークフロー { #step-2-agent-workflow-via-scurid-app-or-apis }

エージェントが IoT ハードウェアにインストールされ、正常に実行されると、オンボーディングリクエストが送信されます。このリクエストは `Scurid App` または `Scurid Backend's APIs` のいずれかで確認できます  

### Scurid App { #scurid-app }
手順は、このページ上部のガイドにあります。

![保留中のエージェント](../img/v26-1-3/ja/agents-pending-dark.png#only-dark){ width=800 } ![保留中のエージェント](../img/v26-1-3/ja/agents-pending-light.png#only-light){ width=800 }

![保留中のエージェント](../img/pendingAgentDetails.png){ width=800 }

![保留中のエージェント](../img/v26-1-3/ja/agents-card-dark.png#only-dark){ width=800 } ![保留中のエージェント](../img/v26-1-3/ja/agents-card-light.png#only-light){ width=800 }

### Scurid バックエンドの API { #scurid-backends-apis }
バックエンドは、`PlatformAPIv2` の下に、エージェント ID に関連する次のワークフロー API 群を公開しています。これらは、お客様自身の IoT プラットフォームや分析プラットフォームに統合できます 

#### 関連 API { #related-apis }
1. `GetAgentsList` : バックエンドサーバー上の、エージェント関連のすべてのアイデンティティの一覧を返します

2. `GetAgentInfo` : エージェントの詳細情報を返します

3. `RegisterAgent` : 保留中のエージェントアイデンティティの承認に使用します。SSI で管理される DLT 上のデータを適切に処理するため、Scurid SSI サービスの呼び出しが内部にラップされています

4. `RevokeAgent`: エージェントのアクセスを失効させます。これはエージェントのアイデンティティに対するグローバルな失効です。SSI で管理される DLT 上のデータを適切に処理するため、Scurid SSI サービスの呼び出しが内部にラップされています

5. `VerifyAgent` : 承認済みのエージェントアイデンティティを再検証します。SSI で管理される DLT 上のデータを適切に処理するため、Scurid SSI サービスの呼び出しが内部にラップされています

## デバイスアイデンティティの自動化 { #automating-device-identity }
エージェントのセットアップが正常に完了したら、承認済みエージェントから届くデバイスアイデンティティの自動承認を有効にできます。
デフォルトでは無効になっており、アイデンティティを手動で承認する必要があります。 

アイデンティティの自動承認を有効にするには、ID サブシステムで必要な設定を有効にします。この設定には次の方法でアクセスできます 
#### オプション 1 : App の UI で有効にする { #option-1-enable-via-apps-ui }
手順は、このページ上部のガイドにあります。

![一般設定](../img/v26-1-3/ja/settings-general-dark.png#only-dark){ width=800 } ![一般設定](../img/v26-1-3/ja/settings-general-light.png#only-light){ width=800 }

![ID 設定](../img/v26-1-3/ja/settings-identity-dark.png#only-dark){ width=800 } ![ID 設定](../img/v26-1-3/ja/settings-identity-light.png#only-light){ width=800 }

#### オプション 2 : バックエンド API で有効にする { #option-2-enable-via-backend-apis }
1. `Subsystems` という名前の API エンドポイントグループに、2 つの API が含まれています
2. `GetIDSettings` : 呼び出し元は、`Subsystem` で現在設定可能な項目を取得できます
   1. `autoApproveDeviceID` は、デバイスアイデンティティの自動承認機能を有効または無効にします
   2. ユーザーが完全に制御できるように、この設定はデフォルトで `false` になっています。つまり、承認済みのエージェントが作成したアイデンティティであっても、ユーザーは各アイデンティティを個別に確認することを選べます。
   3. `SetIDSettings` : 呼び出し元は、`autoApproveDeviceID` のような設定可能な項目を目的の状態に設定できます

エージェントが承認され、`autoApproveDeviceID` が有効になっている間は、承認済みエージェントから届く新しいアイデンティティはすべて自動承認されます。
