---
hide:
  - navigation
  - toc
---

<div class="sg" markdown>

# Organisationer { #organizations }

Opret en organisation for at gruppere enheder og begrænse, hvor mange identiteter hver agent kan have.

1. **Åbn Organisationer.** <span class="sg-d">Klik på **Organisationer** i menuen **Indstillinger**.</span><span class="sg-p">Tryk på **Organisationer** på fanen **Administrer**.</span>
2. **Tilføj en organisation.** <span class="sg-d">Klik på **Tilføj organisation**.</span><span class="sg-p">Tryk på **Ny organisation**.</span>
3. **Giv den et navn.** Indtast <span class="sg-d">**Organisationsnavn**</span><span class="sg-p">**Navn**</span>. Brug kun bogstaver og tal.
4. **Begræns hver agent.** Indtast i <span class="sg-d">**Maks. identiteter pr. agent**</span><span class="sg-p">**Maks. identiteter pr. agent**</span> det maksimale antal identiteter, der kan oprettes for en enkelt agent.
5. **Begræns organisationen.** Indtast i **Maks. antal identiteter** det maksimale antal identiteter, der kan oprettes i denne organisation.
6. **Opret den.** <span class="sg-d">Klik på **Opret organisation**.</span><span class="sg-p">Tryk på **Opret organisation**.</span> Organisationen er oprettet og kan ses på listen over eksisterende organisationer.

</div>
<script type="application/json" class="sg-data">
{"screens": [
  {"nav": "Organizations", "title": "Organisationer", "status": "BETA", "body": [
    {"t": "text", "text": "Administrer dine organisationer.", "muted": true},
    {"t": "buttons", "items": [{"label": "Tilføj organisation", "primary": true}]},
    {"t": "rows", "chevron": false, "items": [{"label": "TestSite", "value": "Agenter 2/100 · Maks./agent 10"}]}],
   "phone": {"title": "Administrer", "status": null, "body": [
    {"t": "text", "text": "Personer og tilladelser", "muted": true},
    {"t": "rows", "items": [{"label": "Brugere"}, {"label": "Roller"}]},
    {"t": "text", "text": "Arbejdsområde", "muted": true},
    {"t": "rows", "items": [{"label": "Organisationer", "hl": true}]}]}},
  {"nav": "Organizations", "title": "Organisationer", "status": "BETA", "body": [
    {"t": "text", "text": "Administrer dine organisationer.", "muted": true},
    {"t": "buttons", "items": [{"label": "Tilføj organisation", "primary": true, "hl": true}]},
    {"t": "rows", "chevron": false, "items": [{"label": "TestSite", "value": "Agenter 2/100 · Maks./agent 10"}]}],
   "phone": {"crumb": "Administrer", "status": null, "body": [
    {"t": "field", "placeholder": "Søg i organisationer"},
    {"t": "rows", "items": [{"label": "TestSite"}]},
    {"t": "buttons", "items": [{"label": "Ny organisation", "primary": true, "hl": true}]}]}},
  {"nav": "Organizations", "title": "Organisationer", "status": "BETA", "body": [
    {"t": "text", "text": "Administrer dine organisationer.", "muted": true},
    {"t": "buttons", "items": [{"label": "Tilføj organisation", "primary": true}]}],
   "dialog": {"title": "Opret en ny organisation", "body": [
    {"t": "field", "value": "AssemblyFloor", "placeholder": "Organisationsnavn", "hl": true},
    {"t": "field", "placeholder": "Maks. identiteter pr. agent"},
    {"t": "field", "placeholder": "Maks. antal identiteter"}],
    "actions": [{"label": "Annuller"}, {"label": "Opret organisation", "primary": true}]},
   "phone": {"crumb": "Administrer   /   Organisationer", "title": "Ny organisation", "status": null, "dialog": null, "body": [
    {"t": "field", "label": "Navn", "value": "AssemblyFloor", "hl": true},
    {"t": "field", "label": "Maks. identiteter pr. agent"},
    {"t": "field", "label": "Maks. antal identiteter"},
    {"t": "buttons", "items": [{"label": "Opret organisation", "primary": true}]}]}},
  {"nav": "Organizations", "title": "Organisationer", "status": "BETA", "body": [
    {"t": "text", "text": "Administrer dine organisationer.", "muted": true},
    {"t": "buttons", "items": [{"label": "Tilføj organisation", "primary": true}]}],
   "dialog": {"title": "Opret en ny organisation", "body": [
    {"t": "field", "value": "AssemblyFloor", "placeholder": "Organisationsnavn"},
    {"t": "field", "value": "10", "placeholder": "Maks. identiteter pr. agent", "hl": true},
    {"t": "field", "placeholder": "Maks. antal identiteter"}],
    "actions": [{"label": "Annuller"}, {"label": "Opret organisation", "primary": true}]},
   "phone": {"crumb": "Administrer   /   Organisationer", "title": "Ny organisation", "status": null, "dialog": null, "body": [
    {"t": "field", "label": "Navn", "value": "AssemblyFloor"},
    {"t": "field", "label": "Maks. identiteter pr. agent", "value": "10", "hl": true},
    {"t": "field", "label": "Maks. antal identiteter"},
    {"t": "buttons", "items": [{"label": "Opret organisation", "primary": true}]}]}},
  {"nav": "Organizations", "title": "Organisationer", "status": "BETA", "body": [
    {"t": "text", "text": "Administrer dine organisationer.", "muted": true},
    {"t": "buttons", "items": [{"label": "Tilføj organisation", "primary": true}]}],
   "dialog": {"title": "Opret en ny organisation", "body": [
    {"t": "field", "value": "AssemblyFloor", "placeholder": "Organisationsnavn"},
    {"t": "field", "value": "10", "placeholder": "Maks. identiteter pr. agent"},
    {"t": "field", "value": "100", "placeholder": "Maks. antal identiteter", "hl": true}],
    "actions": [{"label": "Annuller"}, {"label": "Opret organisation", "primary": true}]},
   "phone": {"crumb": "Administrer   /   Organisationer", "title": "Ny organisation", "status": null, "dialog": null, "body": [
    {"t": "field", "label": "Navn", "value": "AssemblyFloor"},
    {"t": "field", "label": "Maks. identiteter pr. agent", "value": "10"},
    {"t": "field", "label": "Maks. antal identiteter", "value": "100", "hl": true},
    {"t": "buttons", "items": [{"label": "Opret organisation", "primary": true}]}]}},
  {"nav": "Organizations", "title": "Organisationer", "status": "BETA", "body": [
    {"t": "text", "text": "Administrer dine organisationer.", "muted": true},
    {"t": "buttons", "items": [{"label": "Tilføj organisation", "primary": true}]}],
   "dialog": {"title": "Opret en ny organisation", "body": [
    {"t": "field", "value": "AssemblyFloor", "placeholder": "Organisationsnavn"},
    {"t": "field", "value": "10", "placeholder": "Maks. identiteter pr. agent"},
    {"t": "field", "value": "100", "placeholder": "Maks. antal identiteter"}],
    "actions": [{"label": "Annuller"}, {"label": "Opret organisation", "primary": true, "hl": true}]},
   "phone": {"crumb": "Administrer   /   Organisationer", "title": "Ny organisation", "status": null, "dialog": null, "body": [
    {"t": "field", "label": "Navn", "value": "AssemblyFloor"},
    {"t": "field", "label": "Maks. identiteter pr. agent", "value": "10"},
    {"t": "field", "label": "Maks. antal identiteter", "value": "100"},
    {"t": "buttons", "items": [{"label": "Opret organisation", "primary": true, "hl": true}]}]}}
]}
</script>

### Forudsætninger { #pre-requisites }
1. Sørg for, at du har installeret og konfigureret Scurid Server og App.
2. Sørg for, at brugeren er onboardet.

## Opret en organisation { #creating-an-organization }

Trinnene står i guiden øverst på denne side. Før du går i gang, skal du åbne Scurid App og logge ind med den passphrase, du oprettede under onboardingen.

![onboarding-proces](../img/v23-0-2/login.png)

![onboarding-proces](../img/v26-1-3/da/orgs-list-dark.png#only-dark) ![onboarding-proces](../img/v26-1-3/da/orgs-list-light.png#only-light)

![organisation](../img/v26-1-3/da/org-add-dialog-dark.png#only-dark) ![organisation](../img/v26-1-3/da/org-add-dialog-light.png#only-light)

| Felt | Accepteret værdi |
|---|---|
| **Organisationsnavn** | Kun bogstaver og tal, uden mellemrum. |
| **Maks. identiteter pr. agent** | Et helt tal større end 0 og ikke større end **Maks. antal identiteter**. |
| **Maks. antal identiteter** | Et helt tal større end 0 og ikke mindre end **Maks. identiteter pr. agent**. |

## Føj en enhed til en organisation { #add-device-to-organization }
1. Vælg en organisation på listen over organisationer. ![organisation](../img/v26-1-3/da/orgs-list-dark.png#only-dark) ![organisation](../img/v26-1-3/da/orgs-list-light.png#only-light)
2. Klik på `Tilføj enhed` ![organisation](../img/v26-1-3/da/org-devices-dark.png#only-dark) ![organisation](../img/v26-1-3/da/org-devices-light.png#only-light)
3. Søg efter den enhed, der skal tilføjes, i søgefeltet.
4. Vælg enheden, og klik på `Tilføj valgte`. ![organisation](../img/v26-1-3/da/org-add-device-dark.png#only-dark) ![organisation](../img/v26-1-3/da/org-add-device-light.png#only-light)
5. Enheden er nu føjet til organisationen. ![organisation](../img/v26-1-3/da/org-devices-dark.png#only-dark) ![organisation](../img/v26-1-3/da/org-devices-light.png#only-light)!

## Se status for tildeling af identiteter { #check-identities-allotment-status }
1. Vælg en organisation på listen over organisationer. ![organisation](../img/v26-1-3/da/orgs-list-dark.png#only-dark) ![organisation](../img/v26-1-3/da/orgs-list-light.png#only-light).
2. Klik på `Identitetsoversigt` ![organisation](../img/v26-1-3/da/org-identities-dark.png#only-dark) ![organisation](../img/v26-1-3/da/org-identities-light.png#only-light)

## Opdatér grænsen for antal identiteter pr. agent { #update-maximum-identities-limit-for-each-agent }
1. Vælg en organisation på listen over organisationer. ![organisation](../img/v26-1-3/da/orgs-list-dark.png#only-dark) ![organisation](../img/v26-1-3/da/orgs-list-light.png#only-light).
2. Klik på `Indstillinger` ![organisation](../img/v26-1-3/da/org-settings-dark.png#only-dark) ![organisation](../img/v26-1-3/da/org-settings-light.png#only-light)
3. Opdatér antallet.
4. Klik på knappen  `Gem` nederst til højre.
5. Grænsen for identiteter pr. agent er nu opdateret!

## Slet en organisation { #delete-organization }
1. Vælg en organisation på listen over organisationer. ![organisation](../img/v26-1-3/da/orgs-list-dark.png#only-dark) ![organisation](../img/v26-1-3/da/orgs-list-light.png#only-light).
2. Klik på `Indstillinger` ![organisation](../img/v26-1-3/da/org-settings-dark.png#only-dark) ![organisation](../img/v26-1-3/da/org-settings-light.png#only-light)
3. Klik på knappen `Slet organisation`.
4. Klik på knappen `Slet`.
5. Organisationen er slettet!
