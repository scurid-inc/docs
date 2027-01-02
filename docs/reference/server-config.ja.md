# サーバー設定ファイル { #server-configuration-file }

サーバーの `config.yaml` のリファレンスです。

Scurid Server は、起動時に一度だけこのファイルを読み込みます。ファイルには 2 つのセクションがあります。`ServerCert` は、サーバーが自身のために要求する TLS 証明書を記述し、`Monitoring` は、メトリクスを提供する場所を設定します。

サーバーは、作業ディレクトリからの相対パス `config/config.yaml` でファイルを探します。別のパスを使用するには、`-serverconfig` フラグを指定してサーバーを起動します。

```shell
./<binary name> -serverconfig /etc/scurid/config.yaml
```

ファイルが存在しない場合や、必須フィールドが空の場合、サーバーは起動しません。ファイルを変更した後は、サーバーを再起動してください。

その他のサーバー設定はすべて、[コマンドラインフラグ](../server/flags.md)で指定するか、Scurid App で設定します。

## ServerCert { #servercert }

サーバーは、起動時に秘密鍵を作成し、このセクションの値を使用して Scurid SSI サービスに TLS 証明書を要求します。同じ証明書が、サーバーのすべての TLS リスナーを保護します。対象は、ポート 443 の gRPC と MQTT、8883 の MQTT、8888 の TCP エンドポイント、およびオプションの RTSPS リスナーです。[ポート](ports.md)を参照してください。

| フィールド | 必須 | 説明 |
|---|---|---|
| `CommonName` | はい | 証明書のコモンネーム。サーバーの DNS 名を使用します。例: `scurid.example.com`。 |
| `Country` | はい | 2 文字の国コード。例: `DK`。 |
| `Province` | はい | 州または都道府県。 |
| `Locality` | はい | 市区町村。 |
| `Organization` | はい | 組織の名前。 |
| `OrganizationalUnit` | はい | チームまたは部門。 |
| `EmailAddress` | はい | 連絡先のメールアドレス。 |
| `LifetimeDays` | はい | 証明書の有効日数。30 日から 10 年までの値を使用します。 |
| `SubjectAlternativeNames` | はい | 証明書が有効な DNS 名のリスト。エージェント、App、その他のクライアントがサーバーに到達するために使用するホスト名をすべて含めます。`*.example.com` のようなワイルドカードを使用できます。ここに IP アドレスを指定しないでください。 |
| `IPAddresses` | いいえ | 証明書が有効な IPv4 または IPv6 アドレスのリスト。クライアントが IP アドレスでサーバーに接続する場合に設定します。 |
| `CertStorageDirectory` | はい | サーバーが証明書 (`server-ca-cert.pem`) と秘密鍵 (`server-key.pem`) を保存するディレクトリ。存在しない場合は作成されます。 |

クライアントは、接続先のホスト名または IP アドレスに対してサーバー証明書を検証します。`-spaaddr scurid.example.com:443` で起動したエージェントは、`scurid.example.com` が `SubjectAlternativeNames` に含まれている場合にのみ接続します。`-spaaddr 10.10.0.3:443` で起動したエージェントは、`10.10.0.3` が `IPAddresses` に含まれている場合にのみ接続します。

**更新**

- サーバーは証明書を `CertStorageDirectory` に保持し、有効である間は再起動後も再利用します。
- サーバーは 6 時間ごとに証明書をチェックし、残りの有効期間が 7 日未満になると新しい証明書を要求します。リスナーは、再起動なしで新しい証明書を使用するようになります。
- `IPAddresses` を追加または変更すると、サーバーは次回の起動時に新しい証明書を要求します。
- その他のフィールドの変更は、証明書が次に更新されるときに適用されます。すぐに適用するには、サーバーを停止し、`CertStorageDirectory` から `server-ca-cert.pem` と `server-key.pem` を削除して、サーバーを再び起動します。

現在の証明書が対象とする名前とアドレスを確認するには:

```shell
openssl x509 -in certs/server-ca-cert.pem -noout -ext subjectAltName
```

## Monitoring { #monitoring }

`-monitor` フラグが `true` (デフォルト) の場合、サーバーはこのアドレスの `/metrics` で、Prometheus メトリクスを HTTP で提供します。[サーバーメトリクス](../monitoring.md)を参照してください。

| フィールド | 必須 | 説明 |
|---|---|---|
| `Port` | はい | メトリクスエンドポイントのポート。例では `8081` を使用しています。 |
| `Address` | はい | メトリクスエンドポイントが待ち受けるアドレス。`localhost` の場合、メトリクスにはサーバーホストからのみ到達できます。 |

メトリクスエンドポイントには、認証も TLS もありません。Prometheus が別のホストで動作している場合は、`Address` をプライベートネットワーク上のアドレスに設定し、ファイアウォールでアクセスを制限してください。

## 例 { #example }

```yaml
ServerCert:
  CommonName: scurid.example.com
  Country: DK
  Province: Copenhagen
  Locality: Copenhagen
  Organization: Example ApS
  OrganizationalUnit: Operations
  EmailAddress: admin@example.com
  LifetimeDays: 90
  SubjectAlternativeNames:
    - "scurid.example.com"
  # Optional: IP addresses that clients use to reach the server.
  # IPAddresses:
  #   - "10.10.0.3"
  CertStorageDirectory: certs
Monitoring:
  Port: 8081
  Address: localhost
```
