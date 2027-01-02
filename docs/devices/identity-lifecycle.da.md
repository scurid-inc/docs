# Identitetens livscyklus { #identity-lifecycle }

En Scurid-identitet er en W3C DID, der bruger metoden `did:scurid`. Denne side beskriver de tilstande, en identitet gennemløber, og hvad hver af dem betyder.

## Metoden `did:scurid` { #the-didscurid-method }

Hver agent og hver enhedsidentitet er en decentral identifikator (DID) som defineret i [W3C DID Core](https://www.w3.org/TR/did-core/). En Scurid-DID består af tre dele adskilt af kolon:

```text
did:scurid:0xe8051e21cBaD5E4BdcaA86D20d06DF2667E098b0
```

| Del | Værdi | Betydning |
|---|---|---|
| Skema | `did` | Markerer strengen som en DID. |
| Metode | `scurid` | Scurids DID-metode. |
| Identifikator | `0xe8051e21…` | Identificerer ét nøglepar. |

Edge Agent genererer nøgleparret på enheden og opbevarer nøglerne i sin store-mappe.

En DID kan udvides til en DID-URL med en sti og et fragment i formen `did:scurid:<identifier>/<path>#<fragment>`.

## DID-dokumenter { #did-documents }

Et DID-dokument beskriver, hvordan signaturer fra en DID verificeres. Et Scurid-DID-dokument har disse felter:

| Felt | Indhold |
|---|---|
| `id` | Den DID, som dokumentet beskriver. |
| `context` | `https://www.w3.org/2019/did/v1` |
| `publickey` | Verificeringsnøglerne. Hver post har et `id`, en `type`, en `controller` og en `address`. |
| `authentication` | De nøgler, der kan autentificere som denne DID. |
| `service` | Service-endpoints, hver med et `id` og et `serviceEndpoint`. |
| `revoked` | Nøgler, der ikke længere er gyldige. |
| `controller` | Den DID, der kontrollerer denne. For en DID-URL er det DID'en uden sti og fragment. |
| `created`, `updated` | Unix-tidsstempler. |

Nøgletypen er ECDSA på kurven secp256k1 (`EcdsaSecp256k1VerificationKey2018` eller `EcdsaSecp256k1VerificationKey2019`).

## Tilstande { #states }

Serveren registrerer én status for hver identitet.

| Status | Betydning | Vises i appen |
|---|---|---|
| Pending | Registreret af en enhed og afventer en beslutning. | **Pending** |
| Approved | Betroet. | **Approved** |
| Rejected | Afvist, mens den afventede. | **Rejected** |
| Revoked | Tilliden er trukket tilbage efter godkendelse. | **Revoked** for agenter, **Rejected** for identiteter |
| Deactivated | Erstattet af en ny identitet ved en rotation. | **Deactivated** i agentens identitetshistorik |
| Compromised | Markeret som kompromitteret af en administrator. | Vises ikke |
| Inactive, Destroyed | Defineret i API'et. | Vises ikke |

En identitet skifter mellem tilstande på følgende måde:

| Fra | Til | Årsag |
|---|---|---|
| Ny | Pending | Enheden registrerer identiteten. |
| Pending | Approved | Du godkender den, eller **Auto Approve** godkender den. |
| Pending | Rejected | Du afviser den. |
| Approved | Revoked | Du tilbagekalder den. |
| Approved | Deactivated | Agenten roterer til en ny identitet. |
| Approved | Compromised | En administrator markerer den som kompromitteret. |
| Compromised | Revoked | Serveren tilbagekalder en kompromitteret identitet. |

## Fra afventende til godkendt { #pending-to-approved }

En identitet er afventende, fra enheden registrerer den, og indtil nogen træffer en beslutning. Mens den afventer, kan du gennemgå den enhedskontekst, der blev sendt med den.

Du godkender agenter under **Agents** og enhedsidentiteter under **Identities**. Når **Auto Approve** er slået til under **Settings > Identity**, godkendes enhedsidentiteter fra godkendte agenter uden gennemgang. Se [Godkend, tilbagekald og genverificér enheder](approve-devices.md).

Edge Agent kontrollerer sin egen status med det interval, der er angivet med `-syncrate`, så enheden får besked om en godkendelse, kort efter at du har givet den.

## Afvist og tilbagekaldt { #rejected-and-revoked }

En afvisning gælder en afventende identitet. En tilbagekaldelse gælder en godkendt. Begge er endelige: Identiteten kan ikke godkendes igen.

Serveren accepterer ikke signaturer fra en afvist identitet.

I appen vises en tilbagekaldt agent under **Revoked**. En tilbagekaldt enhedsidentitet vises under **Rejected**.

## Deaktiveret og kompromitteret { #deactivated-and-compromised }

**Deactivated** er den normale afslutning for en identitet, der er blevet erstattet planmæssigt. Når en agent roterer, deaktiverer serveren den identitet, der erstattes, og godkender den nye. Se [Rotér enhedsidentiteter](identity-rotation.md).

**Compromised** betyder, at der ikke længere kan stoles på den private nøgle. Tilstanden sættes gennem serverens API, ikke fra appen.

De to tilstande behandler tidligere signaturer anderledes end en afvisning. Når serveren verificerer en signatur fra en deaktiveret eller kompromitteret identitet, afgør signeringstidspunktet resultatet:

| Den signerende identitets status | Signaturen er gyldig, når |
|---|---|
| Deactivated | Dataene blev signeret, før identiteten blev deaktiveret. |
| Compromised | Dataene blev signeret før tidspunktet for kompromitteringen. |

I begge tilfælde skal verificeringsanmodningen indeholde signeringstidspunktet. Uden det accepteres signaturen ikke.

## Hvor status registreres { #where-status-is-recorded }

| Sted | Hvad det indeholder |
|---|---|
| Scurid Server | Den aktuelle status for hver agent og identitet samt tidspunktet for hver ændring. |
| Identitetslog | En post for hver godkendelse og andre identitetshændelser. Se [App- og identitetslogge](../app/logs.md). |
| Scurid SSI-tjenesten | Registreringen og tilbagekaldelsen af hver identitet, medmindre identiteten er markeret med **Store locally**. |

Serverens API returnerer også en DID's aktuelle tilstand og historik gennem `GetDIDStateInfo` og `GetAgentStateTransitionLog`.
