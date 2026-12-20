# Sådan fungerer Scurid { #how-scurid-works }

Scurid giver hver enhed en decentral identifikator (DID) og bruger den identitet til at godkende enheder, signere deres data og styre adgangen til dem. Denne side introducerer komponenterne, og hvordan de kommunikerer med hinanden.

## Komponenter { #components }

| Komponent | Hvor den kører | Hvad den gør |
|---|---|---|
| Scurid Edge Agent | På hver enhed | Opretter og gemmer enhedens identiteter, stiller et lokalt API til rådighed for din enhedssoftware og holder enheden synkroniseret med serveren. |
| Scurid Server | I din infrastruktur eller hostet for dig af Scurid | Registrerer identiteter og deres status, modtager enhedsdata og betjener appen og agenterne. |
| Scurid App | På din computer (macOS, Linux, Windows) eller på iPhone og iPad | Lader dig godkende og tilbagekalde enheder, administrere brugere og organisationer og konfigurere, hvor enhedsdata sendes hen. |

Til mikrocontrollere, der ikke kan køre Edge Agent, leverer [MicroScurid-C SDK](../microscurid/gettingStartedMicroscurid.md) identitetsfunktioner som et C-bibliotek.

## Scurid Edge Agent { #scurid-edge-agent }

Edge Agent er en enkelt binær fil, der kører på enheden. Første gang den starter, opretter den sin egen identitet, gemmer den i sin store-mappe og beder serveren om at registrere den. Ved senere starter genbruger den den gemte identitet.

Din enhedssoftware kommunikerer med agenten via et lokalt gRPC-API, som standard på `localhost:4040`. Gennem dette API kan den oprette enhedsidentiteter, registrere dem på serveren og sende data. Se [Edge Agent API](../api/grpc/edgeAgent.md).

Se [Installér Edge Agent](../devices/install-edge-agent.md) for at installere den.

## Scurid Server { #scurid-server }

Scurid Server er det centrale register over dine agenter og identiteter. Den holder styr på hver identitets status, gennemfører dine godkendelsesbeslutninger, modtager data og logge fra agenter og leverer data til de destinationer, du konfigurerer.

Hver serverinstans er single-tenant. Du kan køre den selv eller lade Scurid hoste den. Se [Installationsmuligheder](../deployment-options.md).

## Scurid App { #scurid-app }

Scurid App er der, hvor du træffer beslutninger om enheder. I appen kan du:

- gennemgå afventende agenter og identiteter og godkende, afvise eller tilbagekalde dem
- gruppere agenter i organisationer og styre, hvilke brugere der kan nå hvilke enheder
- vælge, hvor hver agents data gemmes
- åbne SSH-sessioner, overføre filer og læse logge

Appen er forbundet til én server ad gangen. Se [Forbind appen til en server](../app/update_app_startup_config.md). Appen findes også til iPhone og iPad som beta. Se [Brug appen på iPhone og iPad](mobile-app.md).

## Sådan bliver en enhed betroet { #how-a-device-becomes-trusted }

En enhed bliver betroet i to trin: først agenten, derefter hver identitet, som agenten opretter.

1. Du starter Edge Agent på enheden og peger den mod din server med `-spaaddr`.
2. Agenten opretter sin identitet, en DID som f.eks. `did:scurid:0xe8051e21cBaD5E4BdcaA86D20d06DF2667E098b0`, og sender en registreringsanmodning til serveren sammen med oplysninger om enheden.
3. Agenten vises i appen under **Agents** på listen **Pending**.
4. Du gennemgår agenten og klikker på **Approve**. Agenten får besked om godkendelsen, næste gang den checker ind. Hvor ofte den checker ind, bestemmes af dens flag `-syncrate`.
5. Din enhedssoftware beder agenten om at oprette en enhedsidentitet og registrere den. Identiteten vises under **Identities** på listen **Pending**.
6. Du godkender identiteten, eller serveren godkender den for dig, hvis **Auto Approve** er slået til under **Settings > Identity**.

Du kan til enhver tid trække tilliden tilbage ved at tilbagekalde en agent eller en identitet. Se [Godkend, tilbagekald og genverificér enheder](../devices/approve-devices.md) og [Identitetens livscyklus](../devices/identity-lifecycle.md).

## Sådan bevæger data sig { #how-data-moves }

1. Din enhedssoftware sender data til Edge Agent gennem det lokale API.
2. Agenten signerer dataene med sin identitet og sender dem til serveren.
3. Serveren kontrollerer signaturen og sender dataene videre til den destination, du har valgt for den pågældende agent: en database eller MQTT-abonnenter.

Se [Data](../data/index.md) for detaljer om hvert trin.

## Porte og protokoller { #ports-and-protocols }

Forbindelser åbnes fra enheden eller appen mod serveren. Agentens lokale API lytter på `localhost`, medmindre du ændrer dens flag `-address`.

| Standardport | Protokol | Åbnes af | Formål |
|---|---|---|---|
| `443` | gRPC over TLS | Edge Agent, App | Registrering, synkronisering, data og app-handlinger. |
| `8883` | MQTT over TLS | Edge Agent, efter at den er godkendt | Tilstand og hændelser, der udveksles mellem agenten og serveren. |
| `2200` | SSH | Edge Agent | Fjernadgangssessioner, som du starter fra appen. |
| `2201` | SSH | App | Appens side af en fjernadgangssession. |
| `4040` | gRPC | Din enhedssoftware, på enheden | Edge Agents lokale API. |

Se [Porte](../reference/ports.md) for den fulde liste.

Agenten verificerer serverens TLS-certifikat. Certifikatet skal være udstedt til den vært, du angiver i `-spaaddr`.

## Næste trin { #next-steps }

- [Hurtig start: on-premise](../quickstart/quickstart-on-premise.md) eller [Hurtig start: administreret](../quickstart/quickstart-for-managed.md)
- [Installér Edge Agent](../devices/install-edge-agent.md)
- [Godkend, tilbagekald og genverificér enheder](../devices/approve-devices.md)
