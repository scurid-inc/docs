---
hide:
  - navigation
  - toc
---

<div class="sg" markdown>

# 配信と保持期間 { #delivery-and-retention }

Scurid Server がサブスクライバーにレコードを配信する方法と、接続していないサブスクライバーのためにレコードが待機する期間の設定方法について説明します。

1. **一般設定を開く.** **設定 > 一般** を開きます。
2. **日数を入力.** **データ保持期間** に、1 ～ 90 の日数を入力します。
3. **保存する.** **保存** をクリックします。

</div>
<script type="application/json" class="sg-data">
{"phone": false, "screens": [
  {"nav": "General", "title": "一般", "body": [
    {"t": "rows", "chevron": false, "items": [
      {"label": "顧客データアドレス", "value": "mqtts://scurid.example.com:8883"}]},
    {"t": "field", "label": "データ保持期間", "value": "7"},
    {"t": "rows", "chevron": false, "items": [
      {"label": "サブスクライバー", "action": "管理"}]},
    {"t": "buttons", "items": [{"label": "保存", "primary": true}]}]},
  {"nav": "General", "title": "一般", "body": [
    {"t": "rows", "chevron": false, "items": [
      {"label": "顧客データアドレス", "value": "mqtts://scurid.example.com:8883"}]},
    {"t": "field", "label": "データ保持期間", "value": "30", "hl": true},
    {"t": "rows", "chevron": false, "items": [
      {"label": "サブスクライバー", "action": "管理"}]},
    {"t": "buttons", "items": [{"label": "保存", "primary": true}]}]},
  {"nav": "General", "title": "一般", "body": [
    {"t": "rows", "chevron": false, "items": [
      {"label": "顧客データアドレス", "value": "mqtts://scurid.example.com:8883"}]},
    {"t": "field", "label": "データ保持期間", "value": "30"},
    {"t": "rows", "chevron": false, "items": [
      {"label": "サブスクライバー", "action": "管理"}]},
    {"t": "buttons", "items": [{"label": "保存", "primary": true, "hl": true}]}]}
]}
</script>

上の手順で保持期間を設定します。保持期間の働きについては、[保持期間](#retention)を参照してください。

## 配信の保証 { #delivery-guarantees }

- **少なくとも 1 回。** QoS 1 でサブスクライブしてください。確認応答が返されなかったレコードは、遅くとも次回の接続時に再配信されます。
- **ストリームごとに順序を保証。** ストリームとは、1 つのエージェントが、データ構造の 1 つのバージョンについて送信するレコードのことです。ストリームのレコードは `seq` の順に届きます。異なるストリームのレコードは混在して届きます。
- **重複。** エージェント、ストリーム、`seq` を基準に重複を排除してください。
- **位置はサーバーで保持。** サーバーは、各ストリームで最後に確認応答が返されたレコードを記憶しています。切断、システムの再起動、サーバーの再起動の後も、配信はそのレコードの次から続行されます。これは MQTT セッションに依存しないため、クリーンセッションで接続してください。
- **サブスクライブしていないストリームは待機。** サブスクライブしていないトピックのレコードは、保持期間の範囲内で、サブスクライブするまでサーバーに残ります。

QoS 0 でサブスクライブした場合、配信は最大 1 回になります。レコードは、送信された時点で配信済みと見なされます。

サーバーは 1 つの接続で、確認応答を待たずに最大 1024 件のレコードを先行して送信します。MQTT 5 クライアントがより小さい Receive Maximum を通知した場合、サーバーはその値を使用します。

## 保持期間 { #retention }

レコードは、1 ～ 90 日の保持期間の間、サブスクライバーを待ちます。デフォルトは 7 日です。レコードは、そのエージェントのすべてのサブスクライバーが確認応答を返すか、期間が終了するか、いずれか早いほうの時点で削除されます。

無効化されたサブスクライバーも、サブスクライバーとして数えられます。レコードは期限切れになるまで、そのサブスクライバーを待ち続けます。

`seq` に欠番がある場合、レコードが配信前に期限切れになったか、エージェントがアップロードしたときにサーバーに拒否されたことを意味します。欠番は、データの欠落として扱ってください。App は、サブスクライバーごとにこのようなレコードの数を **スキップ** として表示し、レコードが期限切れになる前に警告します。[データフローを監視する](../monitor-data-flow.md)を参照してください。

## 保持期間を設定する { #set-the-retention-period }

管理者である必要があります。

手順は、このページ上部のガイドにあります。

![Data retention in General settings](../../img/v26-1-3/ja/settings-data-subscribers-dark.png#only-dark) ![Data retention in General settings](../../img/v26-1-3/ja/settings-data-subscribers-light.png#only-light)

新しい期間は、それ以降に保存されるレコードに適用されます。すでにサーバーにあるレコードには、保存時の期間がそのまま適用されます。

保持期間は、サーバー全体で 1 つの設定です。すべてのエージェントとサブスクライバーに適用されます。

## 新しいサブスクライバー { #new-subscribers }

新しいサブスクライバーは、作成された後に保存されたレコードを受信します。それより前に保存されたレコードは配信されません。
