---
hide:
  - navigation
  - toc
---

<div class="sg" markdown>

# Roller { #roles }

Opret en tilpasset rolle, og angiv, hvad dens brugere kan læse, skrive, opdatere og slette.

1. **Åbn Roller.** Gå til **Roller** i menuen **Indstillinger**.
2. **Åbn listen.** Klik på rullelisten **Roller**.
3. **Navngiv rollen.** Skriv et navn i feltet **Tilføj en ny rolle** nederst på listen.
4. **Tilføj den.** Klik på knappen **+** ved siden af feltet.
5. **Vælg rollen.** Vælg den nye rolle i rullelisten **Roller**.
6. **Angiv adgangsrettighederne.** Vælg **Læs**, **Skriv**, **Opdater** eller **Slet** efter behov under **Enheder**, **Data**, **Logge** og **Indstillinger**.

</div>
<script type="application/json" class="sg-data">
{"phone": false, "screens": [
  {"nav": "Roles", "title": "Roller", "body": [
    {"t": "text", "text": "Administrer dine brugerroller.", "muted": true},
    {"t": "select", "label": "Roller", "value": "ADMINISTRATOR"},
    {"t": "text", "text": "Enheder"},
    {"t": "check", "label": "Læs", "on": true},
    {"t": "check", "label": "Skriv", "on": true}]},
  {"nav": "Roles", "title": "Roller", "body": [
    {"t": "text", "text": "Administrer dine brugerroller.", "muted": true},
    {"t": "select", "label": "Roller", "value": "ADMINISTRATOR", "hl": true},
    {"t": "text", "text": "Enheder"},
    {"t": "check", "label": "Læs", "on": true},
    {"t": "check", "label": "Skriv", "on": true}]},
  {"nav": "Roles", "title": "Roller", "body": [
    {"t": "text", "text": "Roller", "muted": true},
    {"t": "rows", "chevron": false, "items": [
      {"label": "ADMINISTRATOR", "bold": true},
      {"label": "GUEST"},
      {"label": "STANDARD"}]},
    {"t": "field", "value": "MY CUSTOM ROLE", "placeholder": "Tilføj en ny rolle", "hl": true},
    {"t": "buttons", "items": [{"label": "+"}]}]},
  {"nav": "Roles", "title": "Roller", "body": [
    {"t": "text", "text": "Roller", "muted": true},
    {"t": "rows", "chevron": false, "items": [
      {"label": "ADMINISTRATOR", "bold": true},
      {"label": "GUEST"},
      {"label": "STANDARD"}]},
    {"t": "field", "value": "MY CUSTOM ROLE", "placeholder": "Tilføj en ny rolle"},
    {"t": "buttons", "items": [{"label": "+", "hl": true}]}]},
  {"nav": "Roles", "title": "Roller", "body": [
    {"t": "text", "text": "Roller", "muted": true},
    {"t": "rows", "chevron": false, "items": [
      {"label": "ADMINISTRATOR", "bold": true},
      {"label": "GUEST"},
      {"label": "MY CUSTOM ROLE", "hl": true},
      {"label": "STANDARD"}]},
    {"t": "field", "placeholder": "Tilføj en ny rolle"}]},
  {"nav": "Roles", "title": "Roller", "body": [
    {"t": "select", "label": "Roller", "value": "MY CUSTOM ROLE"},
    {"t": "text", "text": "Enheder"},
    {"t": "check", "label": "Læs", "on": true},
    {"t": "check", "label": "Skriv", "on": true, "hl": true},
    {"t": "check", "label": "Opdater", "on": false},
    {"t": "check", "label": "Slet", "on": false}]}
]}
</script>

## Standardroller { #default-roles }

1. Log ind i Scurid App.
2. Gå til **Roller** i menuen **Indstillinger**.
3. Se standardrollerne og deres tilladelser.  
   ![standardroller](../img/v26-1-3/da/roles-default-dark.png#only-dark) ![standardroller](../img/v26-1-3/da/roles-default-light.png#only-light)

## Opret en ny rolle { #creating-a-new-role }

Trinnene står i guiden øverst på denne side.

![tilføj ny rolle](../img/v26-1-3/da/roles-dropdown-dark.png#only-dark) ![tilføj ny rolle](../img/v26-1-3/da/roles-dropdown-light.png#only-light)

En ny rolle starter med **Læs** valgt for **Enheder**, **Data**, **Logge** og **Indstillinger**. Hver ændring af en adgangsrettighed gemmes, når du foretager den.

!!! info
    
    Standardroller kan ikke slettes.


## Slet en rolle { #deleting-a-role }
1. Vælg den rolle, du vil slette, i rullelisten.
2. Klik på knappen **Slet rolle**.  
   ![slet rolle](../img/v26-1-3/da/roles-custom-dark.png#only-dark) ![slet rolle](../img/v26-1-3/da/roles-custom-light.png#only-light)
3. Klik på **Bekræft**.
