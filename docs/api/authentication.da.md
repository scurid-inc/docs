# Autentificering { #authentication }

Sådan logger du ind på Scurid Server og sender en autentificeret anmodning.

Server-API'et bruger tokens. Du kalder `Login` på tjenesten `auth.v1.Auth`, modtager et token og sender det token som gRPC-metadata med hvert efterfølgende kald. Alle kald bruger TLS på port 443; se [API-oversigt](index.md#endpoints) for, hvordan du får tillid til servercertifikatet.

## Log ind { #log-in }

Kald `Login` med en `LoginReq`. Du kan identificere dig på to måder.

| Hvem | Feltet `user` | Feltet `password` |
|---|---|---|
| En bruger af Scurid App | `user.username`: brugerens e-mailadresse | Brugerens adgangskode |
| Platformsidentiteten | `user.userDID`: serverens platforms-DID | Den adgangssætning, der blev sat med `SetInitialPassphrase` |

Svaret er en `LoginRes`:

| Felt | Beskrivelse |
|---|---|
| `token` | Sessionstokenet. Behandl det som en adgangskode |
| `mqtt` | Legitimationsoplysninger til serverens MQTT-hændelsesbroker, gyldige i 24 timer. Bruges af Scurid App og af agenter. Din klient kan ignorere dem |
| `challenge` | Sættes kun ved agentlogins. Se [Agentautentificering](#agent-authentication) |

`Login` returnerer `PERMISSION_DENIED`, når adgangskoden eller adgangssætningen er forkert, eller når identiteten ikke er godkendt.

**Platformsidentitet**

Platforms-DID'en identificerer Scurid Server og dens administrator. Læs den med `GetPlatformDID` på `scuridplatformagentapi.v1.ScuridPlatformAgentAPI`, som ikke kræver noget token.

Adgangssætningen sættes én gang, under onboarding, med `SetInitialPassphrase`. Den skal være mindst 14 tegn lang. Et nyt kald returnerer `ALREADY_EXISTS`.

**Eksempel**

Dette Python-eksempel logger ind som en bruger og foretager et autentificeret kald. Det bruger pakken `grpcio` og kode genereret fra `auth.proto`.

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

## Send tokenet { #send-the-token }

Send tokenet i gRPC-metadatanøglen `authorization`. Værdien er selve tokenet uden præfikset `Bearer`.

```python
metadata = (("authorization", token),)
response = stub.SomeMethod(request, metadata=metadata)
```

Det samme gælder for streamingkald: vedhæft metadataene, når du åbner streamen.

Nogle få metoder kræver ikke noget token, fordi kalderen endnu ikke kan have et. Det gælder blandt andet `Login` og `SetInitialPassphrase` på `auth.v1.Auth` og `GetPlatformDID` på `scuridplatformagentapi.v1.ScuridPlatformAgentAPI`. Hvis du alligevel sender et token til en af disse metoder, bliver det stadig kontrolleret.

Hvad et token må, afgøres af brugerens rolle:

- Hver metode er en læse-, skrive-, opdaterings- eller sletteoperation på en tjeneste. Rollen skal tillade den operation. Ellers returnerer kaldet `PERMISSION_DENIED`. Se [Roller](../app/user_group_mgmt.md).
- Nogle indstillinger kan kun ændres af en administrator, for eksempel integrationer, lagringskonfiguration og serverkapacitet.

## Forny et token { #refresh-a-token }

Kald `RefreshToken`, før tokenet udløber, for at få et nyt uden at logge ind igen.

1. Sæt det nuværende token i `RefreshTokenReq.oldToken`.
2. Send det nuværende token i `authorization`-metadataene som ved ethvert andet kald.
3. Brug `RefreshTokenRes.newToken` til de efterfølgende kald.

```python
refreshed = auth.RefreshToken(
    auth_pb2.RefreshTokenReq(oldToken=token),
    metadata=(("authorization", token),),
)
token = refreshed.newToken
```

Det nye token er gyldigt i en fuld levetid, regnet fra fornyelsen. Det har samme bruger, rolle og tilladelser som det gamle token.

Du kan kun forny et token, der stadig er gyldigt. Hvis det er udløbet eller tilbagekaldt, returnerer `RefreshToken` `UNAUTHENTICATED`, og du skal logge ind igen. Det gamle token tilbagekaldes ikke ved en fornyelse. Det forbliver gyldigt, indtil det udløber, eller du logger det ud.

## Log ud { #log-out }

Kald `Logout` med en tom `LogoutReq` og tokenet i `authorization`-metadataene. Serveren tilbagekalder det token.

```python
auth.Logout(auth_pb2.LogoutReq(), metadata=(("authorization", token),))
```

Ethvert senere kald med et tilbagekaldt token returnerer `UNAUTHENTICATED`. `Logout` tilbagekalder kun det token, du sender. Andre tokens for samme bruger, herunder tokens, du har fået fra `RefreshToken`, forbliver gyldige.

Brug `VerifyToken` for at kontrollere et token uden at foretage et andet kald. Den returnerer `res: true` for et gyldigt token og `UNAUTHENTICATED` for et udløbet, tilbagekaldt eller ukendt token.

## Agentautentificering { #agent-authentication }

Edge Agents bruger ikke adgangskoder. En agent beviser sin identitet ved at signere en challenge med den private nøgle til sin DID. Agenten gør dette for dig; du skal ikke implementere det.

1. Agenten kalder `Login` med sin DID i `user.userDID` og `request_challenge` sat til `true`.
2. Serveren svarer med en `challenge`: en tilfældig nonce på 32 bytes, serverens platforms-DID og et udløbstidspunkt. En challenge kan besvares i et minut.
3. Agenten kalder `Login` igen med noncen i `challenge`, sin egen tilfældige nonce på 32 bytes i `client_nonce` og sin signatur i `password`. Signaturen dækker begge noncer, serverens platforms-DID og agentens DID.
4. Serveren verificerer signaturen mod agentens DID og returnerer et token.

Hver challenge kan bruges én gang og kun af den DID, den blev udstedt til. Kun godkendte agenter kan logge ind.

En agents token er kun gyldigt til de kald, agenter foretager. Bruges det til et andet kald, returneres `PERMISSION_DENIED`.

Agenter ældre end v26.1.3.0 logger ikke ind på denne måde. Serveren accepterer dem i en varslingsperiode; se afsnittet **Agenter** i [Serverflag](../server/flags.md).

**Software på enheden**

Software, der kører ved siden af agenten, logger ikke selv ind på serveren. Den kalder `GetToken` på [agentens lokale API](index.md#agent-local-api) med enhedens DID i `username`. Agenten signerer loginnet og returnerer tokenet.

## Tokenudløb { #token-expiry }

| | |
|---|---|
| Levetid | 8 timer fra det tidspunkt, tokenet udstedes af `Login` eller `RefreshToken` |
| Kan konfigureres | Nej. Levetiden er fastsat af serveren |
| Efter en servergenstart | Tokens forbliver gyldige, indtil de udløber eller tilbagekaldes. På en server, der er ældre end v26.1.3.0, er alle tokens, der er udstedt før genstarten, ugyldige. Log ind igen |
| Efter `Logout` | Tokenet tilbagekaldes med det samme |

Et kald med et udløbet eller ugyldigt token returnerer `UNAUTHENTICATED`. Håndtér det ved at logge ind igen. Se [Fejl](errors.md).

!!! note
    Feltet **Token Expiry** i Scurid App under **Settings > General** er skrivebeskyttet. Det ændrer ikke, hvor længe serverens tokens er gyldige.

Hvis en administrator ændrer en rolles tilladelser, holder tokens, der blev udstedt til den rolle før ændringen, op med at virke, og kald returnerer `NOT_FOUND`. Log ind igen for at få et token med de nye tilladelser. Fornyelse hjælper ikke, fordi et fornyet token beholder de gamle tilladelser.
