---
hide:
  - navigation
  - toc
---

<div class="sg" markdown>

# Søg og filtrér i logge { #search-and-filter-logs }

Filtrér App-loggen efter niveau og tidsinterval, og søg i den.

1. **Åbn App-loggen.** Start appen, og klik på **App** i menuen **Logge** i venstre side.
2. **Vælg et logniveau.** Vælg et logniveau i **Sortér efter Type**: **All**, **Info**, **Warn**, **Debug**, **Trace** eller **Error**.
3. **Justér tidsintervallet.** Loggen filtreres med et glidende vindue på 7 dage. Klik på **Rediger tid** for at justere det.
4. **Søg i loggen.** Skriv i **Søg efter logmeddelelse** for at søge med fritekst.

</div>
<script type="application/json" class="sg-data">
{"phone": false, "screens": [
  {"nav": "App", "title": "App", "body": [{"t": "buttons", "items": [{"label": "Rediger tid  2026-12-19 - 2026-12-26  (UTC)"}]}, {"t": "select", "label": "Sortér efter Type", "value": "All"}, {"t": "table", "mono": false, "head": ["Type", "Dato", "Meddelelse"], "rows": [["Info", "2026-12-26 09:40:12 UTC", "Agent connected"], ["Warn", "2026-12-26 09:38:51 UTC", "Connection restored"]]}]},
  {"nav": "App", "title": "App", "body": [{"t": "buttons", "items": [{"label": "Rediger tid  2026-12-19 - 2026-12-26  (UTC)"}]}, {"t": "select", "label": "Sortér efter Type", "value": "Error", "hl": true}, {"t": "table", "mono": false, "head": ["Type", "Dato", "Meddelelse"], "rows": [["Error", "2026-12-26 09:38:02 UTC", "Connection lost"]]}]},
  {"nav": "App", "title": "App", "body": [{"t": "buttons", "items": [{"label": "Rediger tid  2026-12-19 - 2026-12-26  (UTC)", "hl": true}]}, {"t": "select", "label": "Sortér efter Type", "value": "All"}, {"t": "table", "mono": false, "head": ["Type", "Dato", "Meddelelse"], "rows": [["Info", "2026-12-26 09:40:12 UTC", "Agent connected"], ["Warn", "2026-12-26 09:38:51 UTC", "Connection restored"]]}]},
  {"nav": "App", "title": "App", "body": [{"t": "buttons", "items": [{"label": "Rediger tid  2026-12-19 - 2026-12-26  (UTC)"}]}, {"t": "field", "value": "connection", "hl": true}, {"t": "table", "mono": false, "head": ["Type", "Dato", "Meddelelse"], "rows": [["Warn", "2026-12-26 09:38:51 UTC", "Connection restored"], ["Error", "2026-12-26 09:38:02 UTC", "Connection lost"]]}]}
]}
</script>

Som i enhver anden applikation er logning en væsentlig del af Scurid. Der lægges desuden særlig vægt på at logge kritiske handlinger på identiteten, f.eks. godkendelse, afvisning osv. af en identitet  

Logge vises direkte i appen og gemmes i Scurid Backend. Ud over at kritiske handlinger logges, bliver loggene også signeret og kan verificeres efter behov for at forhindre enhver form for manipulation.

Logge er opdelt i to hovedkategorier :

* Applikationslog (App), som grundlæggende er et sæt driftsposter fra Scurid Platform App-applikationen
* Identitetslog, som registreres specifikt, når en bruger eller backenden behandler identitetsworkflowet


## Få adgang til App-logge { #access-app-logs }

Trinnene står i guiden øverst på denne side.

Menuen Logge i venstre side:

![Logge](../img/v26-1-3/da/logs-menu-dark.png#only-dark) ![Logge](../img/v26-1-3/da/logs-menu-light.png#only-light)

Loggen **App**:

![AppLogge](../img/v26-1-3/da/app-log-dark.png#only-dark) ![AppLogge](../img/v26-1-3/da/app-log-light.png#only-light)

App-logge er kategoriseret under følgende logniveauer:

![Logniveauer](../img/v26-1-3/da/app-log-levels-dark.png#only-dark) ![Logniveauer](../img/v26-1-3/da/app-log-levels-light.png#only-light)

Logge filtreres automatisk med et glidende vindue på 7 dage, som kan justeres i dato- og tidswidgetten:

![widget](../img/v26-1-3/da/log-edit-time-dark.png#only-dark) ![widget](../img/v26-1-3/da/log-edit-time-light.png#only-light)

Søg med fritekstsøgefeltet:

![søgning](../img/v26-1-3/da/log-search-dark.png#only-dark) ![søgning](../img/v26-1-3/da/log-search-light.png#only-light)

## Få adgang til identitetslogge { #access-identity-logs }
1. Klik på Identitet under menuen Logge for at få vist identitetslogge fra de seneste 14 dage ![Identitetslog](../img/v26-1-3/da/identity-log-dark.png#only-dark) ![Identitetslog](../img/v26-1-3/da/identity-log-light.png#only-light)
2. Identitetsloggen indeholder alle de workflowhandlinger, der er udført på identiteten. Hver af disse handlinger er signeret med platformsidentiteten, som er den unikke identitet, der er bundet til hver kundes installation af Scurid-backenden. Søg i loggen med ![Søgefelt](../img/v26-1-3/da/identity-log-search-dark.png#only-dark) ![Søgefelt](../img/v26-1-3/da/identity-log-search-light.png#only-light)
3. Hver side viser 100 poster, medmindre du vælger en større sidestørrelse. Se flere ved at gå til den næste ![side](../img/v26-1-3/da/log-pagination-dark.png#only-dark) ![side](../img/v26-1-3/da/log-pagination-light.png#only-light) 
