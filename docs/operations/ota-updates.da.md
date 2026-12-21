# Opdatér agenter over the air { #update-agents-over-the-air }

!!! warning "Eksperimentel"
    Denne funktion er eksperimentel og kan ændre sig uden varsel.

Udrul en ny Edge Agent-udgivelse til enheder fra appen. Du vælger agenterne og måludgivelsen, og hver agent henter udgivelsen, erstatter sin egen binærfil og genstarter.

## Før du begynder { #before-you-begin }

- Agenterne kører i standardtilstanden, `-mode auto`. I denne tilstand starter agenten en upgrade manager ved siden af sig selv, som udfører opdateringen.
- Agentens `-store`-, `-pkg`- og `-log`-stier ligger på et lager, der er skrivbart og overlever en genstart.
- Agenterne er forbundet til serveren. En agent, der er offline, modtager opdateringen, næste gang den synkroniserer.

## Sådan fungerer over-the-air-opdateringer { #how-over-the-air-updates-work }

1. I appen tildeler du en måludgivelse til en eller flere agenter. Serveren gemmer den som agentens opdateringskonfiguration.
2. Agenten læser opdateringskonfigurationen, når den synkroniserer med serveren.
3. Hvis du har planlagt udrulningen, venter agenten til det tidspunkt.
4. Agenten henter udgivelsen gennem Scurid Server og klargør den under sin `-pkg`-sti.
5. Agenten sikkerhedskopierer sit datalager, sine logge og sine opdateringsfiler til en `upgrade-backups`-mappe ved siden af `-store`-stien.
6. Agenten stopper, arkiverer sin nuværende binærfil, lægger den nye binærfil på plads og starter igen.
7. Agenten rapporterer sin status til serveren, og appen viser den.

Hvis opdateringen mislykkes, mens den bliver anvendt, forsøger agenten at gå tilbage til den binærfil, den arkiverede i trin 6.

Hvis en opdatering ikke bliver gennemført, forsøger agenten igen, når den synkroniserer. Den venter mellem forsøgene: 1 minut efter det første forsøg, derefter 2, 5, 15 og 30 minutter. Herefter venter den 30 minutter mellem forsøgene.

Efter den første opdatering kører agenten fra `<pkg>/managed/<binary name>`. Start agenten med `-managedbin` for at bruge en anden placering.

Den fil, du installerede agenten med, bliver ikke erstattet. På alle operativsystemer undtagen Windows skifter agenten til den administrerede binærfil, når enheden starter den installerede fil igen, for eksempel efter en genstart, hvis en opdatering har lagt en nyere version dér.

## Kontrollér agentversioner { #check-agent-versions }

1. Gå til **Settings > Over the air update** i appen.

    **Latest Agent Release** øverst viser den nyeste udgivelse, serveren kender til. Klik på **Refresh** for at indlæse udgivelseslisten igen.

2. Læs tabellen. Hver række er én agent.

    | Kolonne | Viser |
    |---|---|
    | **Agent Name** | Agentens navn. |
    | **Organization** | Den organisation, agenten tilhører. |
    | **Version** | Den version, agenten kører nu, og den version, den registrerede sig med. |
    | **Last Seen** | Hvornår agenten sidst var forbundet. |
    | **Target Version** | De udgivelser, du kan udrulle til denne agent, eller dens opdateringsstatus. |

3. Brug **Find and Scope** for at indsnævre listen. Skriv i **Search by agent, DID, organization or version**, eller filtrér efter **Organizations**. Klik på **Reset filters** for at fjerne alle filtre.

**Target Version** viser et af følgende:

| Værdi | Betydning |
|---|---|
| **Up to date** | Der findes ingen nyere udgivelse til denne agent. |
| En liste over versioner | Nyere udgivelser, der passer til agentens operativsystem og arkitektur. |
| **Configured** | En opdatering er tildelt, og agenten har endnu ikke startet den. |
| **OTA in progress** | Agenten er ved at anvende en opdatering eller gå tilbage til den forrige version. |

Et statusmærke i rækken viser, hvad agenten senest har rapporteret: **OTA configured**, **OTA applying**, **OTA applied**, **OTA rolling back**, **OTA rolled back** eller **OTA failed**. Hold markøren over **OTA failed** for at læse fejlen.

Hvis appen ikke kan afgøre, hvilket operativsystem og hvilken arkitektur en agent kører på, viser den alle nyere udgivelser og beder dig selv vælge den rigtige. **Select all** vælger ikke en sådan agent.

## Udrul en udgivelse { #deploy-a-release }

1. Gå til **Settings > Over the air update**.
2. Markér afkrydsningsfeltet for hver agent, der skal opdateres. Klik på **Select all** for at vælge alle agenter på listen.
3. Valgfrit: vælg udgivelsen til en agent i **Target Version**. Hvis du ikke vælger, bruger appen den nyeste udgivelse, der passer til agenten. For en agent, hvis operativsystem og arkitektur appen ikke kan afgøre, skal du selv vælge udgivelsen.
4. Klik på **Apply**.

Appen bekræfter med **OTA configuration applied to N agent(s).** og rapporterer derefter status, efterhånden som agenterne starter, bliver færdige eller fejler.

Agenter, der allerede har fået tildelt en opdatering eller er midt i en, springes over. Agenter uden en passende udgivelse springes også over, og det samme gælder agenter, hvis operativsystem og arkitektur appen ikke kan afgøre, når du ikke har valgt en udgivelse til dem. Appen melder dem med **Skipped N agent(s) due to binary mismatch.**

Når en agent er færdig, viser dens række **OTA applied**, og **Version** viser den nye version.

## Planlæg en udrulning { #schedule-a-deployment }

Som standard viser **Deployment Workflow** **Deployment: Immediate**, og agenterne starter opdateringen, så snart de læser den.

1. Klik på **Schedule** i **Deployment Workflow**.
2. Vælg en dato og derefter et klokkeslæt.
3. Vælg agenterne, og klik på **Apply**.

Agenterne modtager opdateringskonfigurationen nu og starter opdateringen på det planlagte tidspunkt.

Klik på **Clear** ved siden af **Schedule** for at gå tilbage til en øjeblikkelig udrulning, før du klikker på **Apply**.

## Ryd en opdateringskonfiguration { #clear-an-update-configuration }

Du kan trække en opdatering tilbage, som en agent ikke har startet. Rækken viser **Configured**.

1. Klik på rydningsikonet ved siden af **Configured** i agentens række.
2. Klik på **Clear** i **Clear OTA Configuration**.

Agenten modtager ikke længere opdateringsinstruktionen. Du kan ikke rydde en opdatering, mens rækken viser **OTA in progress**.

## Rollback { #rollback }

**Rollback to Previous Version** vises i **Deployment Workflow**, men er midlertidigt utilgængelig. Du kan ikke starte et rollback fra appen.

En agent går stadig tilbage af sig selv, når en opdatering mislykkes, mens den bliver anvendt. Rækken viser derefter **OTA rolled back** eller **OTA failed**.

Hvis du selv vil flytte en agent til en ældre udgivelse, skal du installere den udgivelse på enheden. Se [Installér Edge Agent](../devices/install-edge-agent.md).

## Relateret { #related }

- [Agentflag](../agent/flags.md)
