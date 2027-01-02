# 認証 { #authentication }

Scurid Server にログインし、認証付きのリクエストを送信する方法を説明します。

サーバー API はトークンを使用します。`auth.v1.Auth` サービスの `Login` を呼び出してトークンを受け取り、以降のすべての呼び出しで、そのトークンを gRPC メタデータとして送信します。すべての呼び出しは、ポート 443 で TLS を使用します。サーバー証明書を信頼する方法については、[API の概要](index.md#endpoints)を参照してください。

## ログインする { #log-in }

`LoginReq` を指定して `Login` を呼び出します。身元を示す方法は 2 つあります。

| 対象 | `user` フィールド | `password` フィールド |
|---|---|---|
| Scurid App のユーザー | `user.username`: ユーザーのメールアドレス | ユーザーのパスワード |
| プラットフォームアイデンティティ | `user.userDID`: サーバーのプラットフォーム DID | `SetInitialPassphrase` で設定したパスフレーズ |

レスポンスは `LoginRes` です。

| フィールド | 説明 |
|---|---|
| `token` | セッショントークン。パスワードと同様に扱ってください |
| `mqtt` | サーバーの MQTT イベントブローカー用の認証情報。24 時間有効です。Scurid App とエージェントが使用します。独自のクライアントでは無視してかまいません |
| `challenge` | エージェントのログインでのみ設定されます。[エージェントの認証](#agent-authentication)を参照 |

パスワードまたはパスフレーズが間違っている場合や、アイデンティティが承認されていない場合、`Login` は `PERMISSION_DENIED` を返します。

**プラットフォームアイデンティティ**

プラットフォーム DID は、Scurid Server とその管理者を識別します。`scuridplatformagentapi.v1.ScuridPlatformAgentAPI` の `GetPlatformDID` で取得できます。このメソッドにトークンは必要ありません。

パスフレーズは、オンボーディング中に `SetInitialPassphrase` で 1 回だけ設定します。14 文字以上でなければなりません。2 回目の呼び出しは `ALREADY_EXISTS` を返します。

**例**

次の Python の例では、ユーザーとしてログインし、認証付きの呼び出しを行います。`grpcio` パッケージと、`auth.proto` から生成したコードを使用します。

```python
import os

import grpc

import auth_pb2
import auth_pb2_grpc

# The Scurid CA certificate, downloaded from the App under Settings > General.
with open("scurid-ca.pem", "rb") as f:
    credentials = grpc.ssl_channel_credentials(root_certificates=f.read())

with grpc.secure_channel("scurid.example.com:443", credentials) as channel:
    auth = auth_pb2_grpc.AuthStub(channel)

    # 1. Log in.
    login = auth.Login(
        auth_pb2.LoginReq(
            user=auth_pb2.UserStruct(username="operator@example.com"),
            password=os.environ["SCURID_PASSWORD"],
        )
    )

    # 2. Send the token with every later call.
    metadata = (("authorization", login.token),)
    result = auth.VerifyToken(
        auth_pb2.VerifyTokenReq(token=login.token),
        metadata=metadata,
    )
    print("token valid:", result.res)
```

## トークンを送信する { #send-the-token }

トークンは、gRPC メタデータキー `authorization` で送信します。値はトークンそのもので、`Bearer` プレフィックスは付けません。

```python
metadata = (("authorization", token),)
response = stub.SomeMethod(request, metadata=metadata)
```

ストリーミング呼び出しでも同じです。ストリームを開くときにメタデータを付加します。

一部のメソッドは、呼び出し元がまだトークンを持てないため、トークンを必要としません。`auth.v1.Auth` の `Login` と `SetInitialPassphrase`、`scuridplatformagentapi.v1.ScuridPlatformAgentAPI` の `GetPlatformDID` などです。これらのメソッドにトークンを送信した場合でも、トークンは検証されます。

トークンで何ができるかは、そのユーザーのロールによって決まります。

- 各メソッドは、サービスに対する読み取り、書き込み、更新、削除のいずれかの操作です。ロールがその操作を許可している必要があります。許可していない場合、呼び出しは `PERMISSION_DENIED` を返します。[ロール](../app/user_group_mgmt.md)を参照してください。
- 連携、ストレージ構成、サーバーのキャパシティなど、一部の設定は管理者だけが変更できます。

## トークンを更新する { #refresh-a-token }

トークンの有効期限が切れる前に `RefreshToken` を呼び出すと、再度ログインすることなく新しいトークンを取得できます。

1. 現在のトークンを `RefreshTokenReq.oldToken` に設定します。
2. ほかの呼び出しと同様に、現在のトークンを `authorization` メタデータで送信します。
3. 以降の呼び出しには `RefreshTokenRes.newToken` を使用します。

```python
refreshed = auth.RefreshToken(
    auth_pb2.RefreshTokenReq(oldToken=token),
    metadata=(("authorization", token),),
)
token = refreshed.newToken
```

新しいトークンは、更新した時点から数えて有効期間いっぱいまで有効です。ユーザー、ロール、権限は古いトークンと同じです。

更新できるのは、まだ有効なトークンだけです。有効期限が切れているか失効している場合、`RefreshToken` は `UNAUTHENTICATED` を返し、再度ログインする必要があります。更新しても、古いトークンは失効しません。有効期限が切れるか、ログアウトするまで有効なままです。

## ログアウトする { #log-out }

空の `LogoutReq` を指定し、`authorization` メタデータにトークンを設定して `Logout` を呼び出します。サーバーはそのトークンを失効させます。

```python
auth.Logout(auth_pb2.LogoutReq(), metadata=(("authorization", token),))
```

失効したトークンを使った以降の呼び出しは、`UNAUTHENTICATED` を返します。`Logout` が失効させるのは、送信したトークンだけです。同じユーザーのほかのトークンは、`RefreshToken` で取得したトークンも含めて有効なままです。

別の呼び出しを行わずにトークンを確認するには、`VerifyToken` を使用します。有効なトークンに対しては `res: true` を返し、有効期限切れ、失効済み、または不明なトークンに対しては `UNAUTHENTICATED` を返します。

## エージェントの認証 { #agent-authentication }

Edge Agent はパスワードを使用しません。エージェントは、自身の DID の秘密鍵でチャレンジに署名することで、身元を証明します。この処理はエージェントが行うため、実装する必要はありません。

1. エージェントが、`user.userDID` に自身の DID を設定し、`request_challenge` を `true` にして `Login` を呼び出します。
2. サーバーが `challenge` で応答します。これには、ランダムな 32 バイトのノンス、サーバーのプラットフォーム DID、有効期限が含まれます。チャレンジに応答できるのは 1 分間です。
3. エージェントが、`challenge` にそのノンス、`client_nonce` に自身のランダムな 32 バイトのノンス、`password` に署名を設定して、再び `Login` を呼び出します。署名の対象は、両方のノンス、サーバーのプラットフォーム DID、エージェントの DID です。
4. サーバーが、エージェントの DID に対して署名を検証し、トークンを返します。

各チャレンジは 1 回だけ、発行先の DID だけが使用できます。ログインできるのは、承認済みのエージェントだけです。

エージェントのトークンは、エージェントが行う呼び出しに対してのみ有効です。ほかの呼び出しに使用すると、`PERMISSION_DENIED` が返されます。

v26.1.3.0 より古いエージェントは、この方法ではログインしません。サーバーは猶予期間中、これらのエージェントを受け入れます。[サーバーフラグ](../server/flags.md)の **Agents** セクションを参照してください。

**デバイス上のソフトウェア**

エージェントと並行して動作するソフトウェアは、自分でサーバーにログインしません。[エージェントのローカル API](index.md#agent-local-api) の `GetToken` を、`username` にデバイスの DID を設定して呼び出します。エージェントがログインに署名し、トークンを返します。

## トークンの有効期限 { #token-expiry }

| | |
|---|---|
| 有効期間 | `Login` または `RefreshToken` によってトークンが発行されてから 8 時間 |
| 設定変更 | 不可。有効期間はサーバーによって固定されています |
| サーバーの再起動後 | トークンは、有効期限が切れるか取り消されるまで有効なままです。v26.1.3.0 より前のサーバーでは、再起動前に発行されたトークンはすべて無効になります。再度ログインしてください |
| `Logout` の後 | トークンはただちに失効します |

有効期限切れまたは無効なトークンを使った呼び出しは、`UNAUTHENTICATED` を返します。再度ログインして対処してください。[エラー](errors.md)を参照してください。

!!! note
    Scurid App の **Settings > General** にある **Token Expiry** フィールドは読み取り専用です。サーバーのトークンの有効期間は変わりません。

管理者がロールの権限を変更すると、変更前にそのロールに対して発行されたトークンは機能しなくなり、呼び出しは `NOT_FOUND` を返します。新しい権限を持つトークンを取得するには、再度ログインしてください。更新したトークンは古い権限を引き継ぐため、更新では解決しません。
