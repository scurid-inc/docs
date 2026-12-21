# Scurid Edge Agent をインストールする { #install-the-scurid-edge-agent }

デバイスに Edge Agent をインストールし、Scurid Server を指定します。完了すると、エージェントは実行中になり、自身のアイデンティティを作成して、App での承認を待つ状態になります。

## 始める前に { #before-you-begin }

- Scurid Server のアドレスとポート (例: `scurid.example.com:443`) が必要です。
- デバイスからサーバーへのアウトバウンド接続を開ける必要があります。[ポート](../reference/ports.md)を参照してください。
- エージェントの起動後に承認するため、Scurid App へのアクセスが必要です。

## サポート対象プラットフォーム { #supported-platforms }

Edge Agent は、自己完結した単一のバイナリです。次のオペレーティングシステムとアーキテクチャ向けのビルドが用意されています。

| オペレーティングシステム | アーキテクチャ |
|---|---|
| Linux | `amd64`, `386`, `arm64`, `arm7`, `arm6`, `arm5`, `ppc64`, `ppc64le`, `mips64`, `mips64le` |
| macOS | `amd64`, `arm64` |
| Windows | `amd64`, `386` |
| FreeBSD | `amd64`, `arm7`, `arm6`, `arm5` |
| NetBSD | `amd64`, `arm7`, `arm6`, `arm5` |
| OpenBSD | `amd64` |
| DragonFly BSD | `amd64` |

バイナリにはターゲットに応じた名前が付いています (例: `scuridedgeagent-linux-arm64`、`scuridedgeagent-windows-amd64.exe`)。Linux `amd64` 向けには、静的リンクされたビルド `scuridedgeagent-linux-amd64-static` もあります。

OTA アップデートは、Linux、macOS、Windows 向けに設計されています。

## エージェントをダウンロードする { #download-the-agent }

1. Scurid の Web サイトの [Getting Started](https://www.scurid.com/get-started) に移動します。
2. デバイスのオペレーティングシステムとアーキテクチャに合った Edge Agent ビルドをダウンロードします。
3. バイナリをデバイスにコピーします。

Scurid ソフトウェアをダウンロードすると、[サービス契約](https://www.scurid.com/service-agreement)に同意したことになります。

## バイナリを実行する { #run-the-binary }

1. Linux と macOS では、バイナリを実行可能にします。

    ```shell
    chmod +x scuridedgeagent-linux-arm64
    ```

2. エージェントを起動し、`-spaaddr` でサーバーアドレスを渡します。

    === "Linux"

        ```shell
        ./scuridedgeagent-linux-arm64 -spaaddr scurid.example.com:443 -name gateway01
        ```

    === "macOS"

        ```shell
        ./scuridedgeagent-darwin-arm64 -spaaddr scurid.example.com:443 -name gateway01
        ```

    === "Windows"

        ```powershell
        .\scuridedgeagent-windows-amd64.exe -spaaddr scurid.example.com:443 -name gateway01
        ```

3. ターミナルは開いたままにします。サービスとして実行していない限り、ターミナルを閉じるとエージェントは停止します。

設定することの多いフラグは次のとおりです。その他のフラグについては、[エージェントフラグ](../agent/flags.md)を参照してください。

| フラグ | デフォルト | 説明 |
|---|---|---|
| `-spaaddr` | `localhost:443` | Scurid Server のアドレスとポート。 |
| `-name` | 空 | App でエージェントに表示される名前。空のままにすると、サーバーが名前を割り当てます。 |
| `-store` | `./store` | エージェントがアイデンティティ、鍵、設定を保持するディレクトリ。 |
| `-pkg` | `./pkg/` | ダウンロードしたファイルとアップデートパッケージ用のディレクトリ。 |
| `-log` | `./log` | ログファイル用のディレクトリ。 |
| `-syncrate` | `10s` | エージェントがサーバーにチェックインする頻度。 |
| `-port` | `:4040` | エージェントのローカル API のポート。 |
| `-address` | `localhost` | ローカル API が待ち受けるアドレス。 |

!!! warning "ストアディレクトリを保持する"
    ストアディレクトリには、エージェントのアイデンティティが格納されています。エージェントは起動のたびにこれを再利用します。削除したり置き換えたりすると、デバイスはアイデンティティを失います。デバイスと一緒にバックアップし、新規登録を強制する目的で鍵ファイルを削除しないでください。

相対パスは、エージェントを起動したディレクトリを基準に解決されます。1 つのストアディレクトリに対して同時に実行できるエージェントは 1 つだけです。同じ `-store` で 2 つ目のエージェントを起動すると、そのエージェントは終了します。

エージェントはサーバーの TLS 証明書を検証します。証明書には、`-spaaddr` で渡すホスト名が記載されている必要があります。`-insecure-platform-tls` フラグを指定すると、このチェックが無効になります。テスト目的でのみ使用してください。

## サービスとしてインストールする (.deb と systemd) { #install-as-a-service-deb-and-systemd }

エージェントにサービスマネージャーは必須ではありませんが、再起動後も動作し続ける必要があるデバイスでは、サービスマネージャーで管理できます。以下の手順では、Linux で systemd サービスとしてセットアップします。

1. バイナリを `/usr/bin/scuridedgeagent` にコピーします。

    ```shell
    sudo install -m 0755 scuridedgeagent-linux-arm64 /usr/bin/scuridedgeagent
    ```

2. ユーザーと、エージェントのデータ用のディレクトリを作成します。

    ```shell
    sudo useradd --system --no-create-home --home /var/lib/scuridedgeagent --shell /usr/sbin/nologin scurid
    sudo mkdir -p /var/lib/scuridedgeagent /var/log/scuridedgeagent
    sudo chown -R scurid:scurid /var/lib/scuridedgeagent /var/log/scuridedgeagent
    sudo chmod -R 750 /var/lib/scuridedgeagent /var/log/scuridedgeagent
    ```

3. `/lib/systemd/system/scuridedgeagent.service` を作成します。サーバーアドレスと名前は、ご自身のものに置き換えてください。絶対パスを使用します。

    ```ini
    [Unit]
    Description=Scurid Edge Agent
    After=network.target

    [Service]
    ExecStart=/usr/bin/scuridedgeagent \
      -spaaddr scurid.example.com:443 \
      -name gateway01 \
      -store /var/lib/scuridedgeagent/store \
      -pkg /var/lib/scuridedgeagent/pkg/ \
      -log /var/log/scuridedgeagent \
      -syncrate 10s
    Restart=always
    RestartSec=5s
    User=scurid
    Group=scurid
    WorkingDirectory=/var/lib/scuridedgeagent/

    [Install]
    WantedBy=multi-user.target
    ```

4. サービスを有効にして起動します。

    ```shell
    sudo systemctl daemon-reload
    sudo systemctl enable scuridedgeagent
    sudo systemctl start scuridedgeagent
    ```

5. 実行中であることを確認します。

    ```shell
    systemctl status scuridedgeagent
    ```

!!! note "ドラフト"
    `.deb` パッケージからのインストールは現在執筆中です。

## Docker で実行する { #run-in-docker }

ダウンロードした Linux バイナリからビルドしたコンテナーで、エージェントを実行できます。

1. バイナリと次の `Dockerfile` を同じディレクトリに置きます。バイナリ名は、ダウンロードしたものに合わせて変更してください。

    ```dockerfile
    FROM debian:bookworm-slim

    RUN apt-get update && apt-get install -y --no-install-recommends ca-certificates && rm -rf /var/lib/apt/lists/*

    COPY scuridedgeagent-linux-amd64 /usr/local/bin/scuridedgeagent
    RUN chmod +x /usr/local/bin/scuridedgeagent

    ENTRYPOINT ["/usr/local/bin/scuridedgeagent"]
    ```

2. イメージをビルドします。

    ```shell
    docker build -t scuridedgeagent .
    ```

3. コンテナーを起動します。コンテナーを置き換えてもエージェントがアイデンティティを保持できるように、ストア、パッケージ、ログの各ディレクトリはボリューム上に置きます。

    ```shell
    docker run -d --name scuridedgeagent --restart unless-stopped \
      -v scurid-agent:/runtime \
      scuridedgeagent \
      -spaaddr scurid.example.com:443 \
      -name gateway01 \
      -store /runtime/store \
      -pkg /runtime/pkg \
      -log /runtime/log
    ```

コンテナーごとに 1 つのボリュームを使用してください。2 つのエージェントでストアディレクトリを共有することはできません。

別のコンテナーからエージェントのローカル API に到達するには、`-address 0.0.0.0` も渡して、API がコンテナー内のすべてのインターフェイスで待ち受けるようにします。

## エージェントが実行中であることを確認する { #verify-the-agent-is-running }

1. エージェントの出力、またはログディレクトリ内のファイルを確認します。起動時に、エージェントはビルドの詳細と、実行中の値を列挙する `Runtime flags:` で始まる行をログに出力します。
2. ストアディレクトリに `config.yaml` が作成されていることを確認します。エージェントは初回起動時に、ここにアイデンティティを書き込みます。
3. Scurid App で **Agents** に移動し、**Pending** を選択します。エージェントは、`-name` で渡した名前で一覧表示されます。
4. エージェントを開き、**Approve** をクリックします。

承認後、エージェントは **Approved** リストに移動します。[デバイスの承認・失効・再検証](approve-devices.md)を参照してください。

エージェントが表示されない場合は、デバイスが `-spaaddr` のアドレスに到達できること、およびサーバー証明書にそのホスト名が記載されていることを確認してください。エージェントは起動のたびに最大 10 回登録を試み、試行の間に `-syncrate` の間隔 1 回分だけ待機します。接続の問題を修正したら、エージェントを再起動してください。同じアイデンティティで再び登録します。

## エージェントをアップグレードする { #upgrade-the-agent }

新しいエージェントバージョンは App から展開できます。[OTA アップデート](../operations/ota-updates.md)を参照してください。

どの方法でアップグレードする場合も、同じ `-store` ディレクトリを使い続けてください。新しいバージョンはそこに保存されたアイデンティティで起動するため、エージェントは承認済みのままです。

!!! note "ドラフト"
    バイナリを手動で置き換える方法は現在執筆中です。

## 関連項目 { #see-also }

- [エージェントフラグ](../agent/flags.md)
- [アイデンティティを作成して登録する](../zero-trusttotrustedIdentityforyourIoTDevice.md)
- [デバイスを自動でオンボーディングする](../app/autonomousDeviceOnboarding.md)
- [エージェントのランタイムフラグを表示する](runtime-flags.md)
