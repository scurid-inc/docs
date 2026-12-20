# Scurid Appliance { #scurid-appliance }

!!! warning "ベータ"
    v26.1.3 のベータビルドで利用できます。一般提供までに詳細が変更される場合があります。

Scurid Appliance は、Edge Agent を内蔵した、堅牢化された Linux イメージです。

独自のオペレーティングシステムにエージェントをインストールするのではなく、最初から Edge Agent が動作するデバイスが必要な場合に使用します。アプライアンスは、ほかのエージェントと同じように Scurid Server に接続します。初回起動時にアイデンティティを作成し、[承認](../devices/approve-devices.md)を待ちます。

## サポートされるハードウェア { #supported-hardware }

| ハードウェア | 備考 |
|---|---|
| LattePanda Delta 3 | x86-64 シングルボードコンピューター |
| Raspberry Pi Compute Module 5 | Compute Module 5 IO Board 上の eMMC モデル。16 GB 以上のストレージが必要です。USB または NVMe からの起動はサポートされません |

## 含まれるもの { #what-is-included }

**Edge Agent**

- Edge Agent はシステムサービスとして動作します。アプライアンスの起動時に開始し、停止した場合は再起動します。
- エージェントのアイデンティティ、鍵、ダウンロードしたファイルは、独立したデータパーティションの `/data/edgeagent/store` と `/data/edgeagent/pkg` に保持されます。これらは、オペレーティングシステムをアップデートまたはロールバックしても保持されます。
- エージェントの設定は `/var/lib/scuridedgeagent/edgeagent.conf` にあります。各設定は[エージェントフラグ](../agent/flags.md)に対応しており、たとえば `SPA_ADDR` は `-spaaddr` に対応します。このファイルを変更すると、エージェントが再起動します。

アプライアンスの運用を開始する前に、`SPA_ADDR` に Scurid Server のアドレスを設定してください。

```shell
SPA_ADDR="scurid.example.com:443"
```

**ネットワーク**

- イーサネット、Wi-Fi、セルラーモデムをサポートします。
- すべての受信接続を破棄するファイアウォール。アプライアンスは送信接続だけを開くため、受信ポートを開放しなくても、Scurid App からの[デバイスへの SSH 接続](../app/ssh.md)が機能します。

**セキュリティ**

| | LattePanda Delta 3 | Raspberry Pi Compute Module 5 |
|---|---|---|
| 署名付きブート | ブートイメージは UEFI Secure Boot 用に署名されています | ブートイメージとカーネルイメージが署名されています。カーネルイメージは起動のたびに検証されます |
| 署名付きアップデート | 各アップデートに含まれるブートイメージが署名されています | アップデートバンドルが署名されており、インストール前に検証されます |
| データパーティション | 暗号化なし | 暗号化あり (LUKS2、AES-XTS) |

!!! note
    ベータ版では、データパーティションの暗号鍵はハードウェアセキュリティモジュールや TPM に保持されません。Compute Module 5 でファームウェア署名を強制するには、デバイスの追加のプロビジョニングが必要です。

**デバイス監視**

- LattePanda Delta 3 のイメージには [Autonomous Edge](../operations/device-monitoring.md) が含まれています。

## アップデート { #updates }

アプライアンスには、オペレーティングシステムのコピーが 2 つ (スロット A とスロット B) あります。一方がアクティブで、もう一方が予備です。

1. アップデートは予備のスロットに書き込まれます。実行中のシステムは変更されません。
2. アプライアンスが、アップデートされたスロットで再起動します。
3. アップデートされたスロットが正常に起動すると、そのスロットがアクティブなスロットになります。Compute Module 5 では、起動しなかった場合、アプライアンスは以前のスロットにフォールバックします。

データパーティションはアップデートの影響を受けないため、エージェントのアイデンティティは維持されます。

| | LattePanda Delta 3 | Raspberry Pi Compute Module 5 |
|---|---|---|
| アップデートツール | `systemd-sysupdate` | RAUC |
| 現在のバージョンを確認する | `cat /etc/os-release` | `cat /etc/os-release` |
| スロットを確認する | `bootctl status` | `rauc status` |

ベータ版では、オペレーティングシステムのアップデートはデバイス上で手動で開始します。

## アプライアンスをリクエストする { #request-an-appliance }

お使いのマシンと構成について、[scurid.com/request-appliance](https://www.scurid.com/request-appliance) からお知らせください。適切なアプライアンス構成について、折り返しご連絡します。
