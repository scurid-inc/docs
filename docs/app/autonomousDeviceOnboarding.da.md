---
hide:
  - navigation
  - toc
---

<div class="sg" markdown>

# Onboard enheder automatisk { #onboard-devices-automatically }

Godkend en ny Edge Agent i appen, og lad derefter serveren godkende de identiteter, som agenten registrerer.

1. **Vis afventende agenter.** Når agenten er startet på enheden, skal du gå til **Agenter** og vælge **Afventer**.
2. **Åbn agenten.** Vælg den agent, der skal gennemgås. Sammen med sin identitet sender agenten også de tilhørende hardwareoplysninger.
3. **Godkend agenten.** <span class="sg-d">Klik på **Godkend**.</span><span class="sg-p">Tryk på **Agenthandlinger** og derefter på **Godkend**.</span> Agenten findes derefter på listen **Godkendt**.
4. **Åbn identitetsindstillingerne.** <span class="sg-d">Gå til **Indstillinger > Identitet**.</span><span class="sg-p">Åbn fanen **Indstillinger**, og tryk på **Identitetsgodkendelse**.</span>
5. **Slå Automatisk godkendelse til.** Slå **Automatisk godkendelse** til. Nye identiteter fra godkendte agenter godkendes derefter uden manuel gennemgang.

</div>
<script type="application/json" class="sg-data">
{"screens": [
  {"nav": "Agents", "title": "Agenter", "body": [
    {"t": "chips", "items": ["Godkendt: 2", "Afventer: 1", "Tilbagekaldt: 0"], "on": 0, "hl": 1},
    {"t": "cards", "items": [
      {"name": "Inspection arm", "sub": "Assembly floor"},
      {"name": "Ground station", "sub": "Test site"}]}],
   "phone": {"body": [
    {"t": "chips", "items": ["Afventer 1", "Godkendt 2"], "on": 1, "hl": 0},
    {"t": "cards", "items": [
      {"name": "Inspection arm", "sub": "0x4c1D07e2…9aE25 · Godkendt"},
      {"name": "Ground station", "sub": "0x90bF3a6C…d17B0 · Godkendt"}]}]}},
  {"nav": "Agents", "title": "Agenter", "body": [
    {"t": "chips", "items": ["Godkendt: 2", "Afventer: 1", "Tilbagekaldt: 0"], "on": 1},
    {"t": "cards", "items": [
      {"name": "Line 01 Rover", "sub": "Ingen organisation", "hl": true}]}],
   "phone": {"body": [
    {"t": "chips", "items": ["Afventer 1", "Godkendt 2"], "on": 0},
    {"t": "cards", "items": [
      {"name": "Line 01 Rover", "sub": "0x7b3E90aC…41f2D · Afventer", "hl": true}]}]}},
  {"nav": "Agents", "crumb": "Agenter", "title": "Line 01 Rover", "status": "Afventer", "body": [
    {"t": "buttons", "items": [{"label": "Godkend", "primary": true, "hl": true}]},
    {"t": "tabs", "items": ["Overblik", "Generelle oplysninger", "Kontekst"], "on": 0}],
   "phone": {"crumb": "Agenter   /   Line 01 Rover", "title": "Agenthandlinger", "status": "", "body": [
    {"t": "rows", "chevron": false, "items": [{"label": "Godkend", "hl": true}]}]}},
  {"nav": "Identity", "title": "Identitet", "body": [
    {"t": "switch", "label": "Automatisk godkendelse", "on": false}],
   "phone": {"title": "Indstillinger", "body": [
    {"t": "rows", "items": [{"label": "Serverforbindelse"}, {"label": "Identitetsgodkendelse", "hl": true}, {"label": "Server"}]}]}},
  {"nav": "Identity", "title": "Identitet", "body": [
    {"t": "switch", "label": "Automatisk godkendelse", "on": true, "hl": true}],
   "phone": {"crumb": "Indstillinger", "title": "Identitetsgodkendelse"}}
]}
</script>

Agent-frameworket gør det som en del af kernefunktionaliteten muligt for dine enheder selv at generere en identitet og anmode om handlinger i identitetsworkflowet.

## Funktioner { #features }
1. Gør det nemmere at holde styr på alle agenter, der er udrullet i dit IoT-netværk
2. Udvider sporingen af enhedsidentiteter, så den ikke kun omfatter hver enhed, men også hver agent
3. Mulighed for automatisk at godkende en identitet, når den kommer fra betroede agenter, hvilket forenkler workflowet for den enkelte identitet yderligere

## Trin 1 – Kør Scurid Edge Agent på IoT-enheden { #step-1-executing-scurid-edge-agent-on-iot-device }
1. Kør agenten `./scuridedgeagent` 
   1. Den har flaget `-syncrate` `./scuridedgeagent -syncrate 90s`
   2. `-syncrate` bestemmer, hvor ofte Edge Agent kontrollerer den afventende agents status hos Scurid-backenden
   3. Agenten begynder at bruge `-syncrate` ved opstart. Når agentens status er bekræftet, bruger den fortsat `-syncrate` som intervallet for sit heartbeat til serveren
2. Når agenten er startet korrekt, opretter den automatisk filen `config.yaml` på den placering, der er angivet med flaget `-store`, med en ny agentidentitet, hvis der ikke allerede er oprettet en, og forsøger at kontakte den server, der er angivet til agenten med flaget `-spaaddr`, for at informere serveren om den nye agents identitet
3. Når brugeren har gennemgået identiteten, henter agenten afhængigt af beslutningen (dvs. godkendt / tilbagekaldt) godkendelsesnøglen, som tilføjes til `config.yaml`

## Trin 2 – Agent-workflow via Scurid App eller API'er { #step-2-agent-workflow-via-scurid-app-or-apis }

Når agenten er installeret og kører korrekt på IoT-hardware, sender den en onboarding-anmodning, som kan gennemgås enten via `Scurid App` eller `Scurid Backend's APIs`  

### Scurid App { #scurid-app }
Trinnene står i guiden øverst på denne side.

![afventende agenter](../img/v26-1-3/da/agents-pending-dark.png#only-dark){ width=800 } ![afventende agenter](../img/v26-1-3/da/agents-pending-light.png#only-light){ width=800 }

![afventende agenter](../img/pendingAgentDetails.png){ width=800 }

![afventende agenter](../img/v26-1-3/da/agents-card-dark.png#only-dark){ width=800 } ![afventende agenter](../img/v26-1-3/da/agents-card-light.png#only-light){ width=800 }


### Scurid-backendens API'er { #scurid-backends-apis }
Backenden stiller følgende workflow-API'er for agent-id'er til rådighed under `PlatformAPIv2`, som kan integreres i din egen IoT-platform eller analyseplatform 

#### Relaterede API'er { #related-apis }
1. `GetAgentsList` : Returnerer en liste over alle agentrelaterede identiteter på backendserveren

2. `GetAgentInfo` : Returnerer detaljerede oplysninger om en agent

3. `RegisterAgent` : Bruges til at godkende en afventende agentidentitet. Kaldet til Scurid SSI-tjenesten er indkapslet heri, så data på den DLT, der administreres under SSI, håndteres korrekt

4. `RevokeAgent`: Tilbagekalder adgangen for en agent. Det er en global tilbagekaldelse af agentens identitet. Kaldet til Scurid SSI-tjenesten er indkapslet heri, så data på den DLT, der administreres under SSI, håndteres korrekt

5. `VerifyAgent` : Genverificerer en allerede godkendt agentidentitet. Kaldet til Scurid SSI-tjenesten er indkapslet heri, så data på den DLT, der administreres under SSI, håndteres korrekt

## Automatisering af enhedsidentiteter { #automating-device-identity }
Når opsætningen af agenten er gennemført, kan du vælge at slå automatisk godkendelse til for enhedsidentiteter, der kommer fra den godkendte agent.
Som standard er dette slået fra, så identiteterne skal godkendes manuelt. 

For at slå automatisk godkendelse af identiteter til skal du aktivere den nødvendige konfiguration i ID-subsystemet, som kan tilgås via 
#### Mulighed 1 : Aktivér via appens brugerflade { #option-1-enable-via-apps-ui }
Trinnene står i guiden øverst på denne side.

![generelle indstillinger](../img/v26-1-3/da/settings-general-dark.png#only-dark){ width=800 } ![generelle indstillinger](../img/v26-1-3/da/settings-general-light.png#only-light){ width=800 }

![id-indstillinger](../img/v26-1-3/da/settings-identity-dark.png#only-dark){ width=800 } ![id-indstillinger](../img/v26-1-3/da/settings-identity-light.png#only-light){ width=800 }

#### Mulighed 2 : Aktivér via backendens API'er { #option-2-enable-via-backend-apis }
1. API-endpointgruppen `Subsystems`, som indeholder to API'er
2. `GetIDSettings` : Lader kalderen hente de indstillinger, der aktuelt kan konfigureres for `Subsystem`
   1. `autoApproveDeviceID`, som slår automatisk godkendelse af enhedsidentiteter til eller fra
   2. For at give brugerne fuld kontrol er denne indstilling som standard sat til `false`, dvs. brugerne kan vælge at gennemgå hver identitet, selvom det er en godkendt agent, der opretter identiteterne.
   3. `SetIDSettings` : Lader kalderen sætte den ønskede tilstand for konfigurerbare indstillinger som `autoApproveDeviceID`

Når agenten er godkendt, og så længe `autoApproveDeviceID` er slået til, bliver alle kommende nye identiteter fra de godkendte agenter godkendt automatisk!
