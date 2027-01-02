---
hide:
  - navigation
  - toc
---

<div class="sg" markdown>

# Organisér identiteter med tags { #organize-identities-with-tags }

Opret tags, og tildel dem til identiteter, så du kan finde og gruppere enheder.

1. **Åbn en identitet.** Gå til **Identiteter**, og åbn en vilkårlig identitet.
2. **Åbn tag-menuen.** Klik på tag-ikonet. Dets tooltip er **Tilføj tag**. Vælg derefter **Opret tag**.
3. **Navngiv tagget.** Skriv tagnavnet i dialogboksen **Opret nyt tag**. Hvis du vil oprette flere tags på én gang, skal du adskille dem med kommaer, for eksempel `warehouse,line3`.
4. **Opret tagget.** Klik på **Opret tag**.

</div>
<script type="application/json" class="sg-data">
{"phone": false, "screens": [
  {"nav": "Identities", "title": "Identiteter", "body": [
    {"t": "chips", "items": ["Godkendt: 3", "Afventer: 0", "Afvist: 0"], "on": 0},
    {"t": "cards", "items": [
      {"name": "rover-camera", "sub": "did:scurid:0x3F2a91c7…b81D4", "hl": true},
      {"name": "rover-imu", "sub": "did:scurid:0x8Ac40d1E…7c2F9"},
      {"name": "arm-gripper", "sub": "did:scurid:0xB05e7f33…e64A1"}]}]},
  {"nav": "Identities", "crumb": "Identiteter", "title": "rover-camera", "status": "Godkendt", "body": [
    {"t": "rows", "chevron": false, "items": [{"label": "Opret tag", "hl": true}, {"label": "Tildel tags"}]},
    {"t": "tabs", "items": ["Generelle oplysninger", "Kontekst", "Yderligere oplysninger"], "on": 0}]},
  {"nav": "Identities", "crumb": "Identiteter", "title": "rover-camera", "status": "Godkendt", "body": [
    {"t": "tabs", "items": ["Generelle oplysninger", "Kontekst", "Yderligere oplysninger"], "on": 0},
    {"t": "rows", "chevron": false, "items": [
      {"label": "Enhedsidentitet", "value": "did:scurid:0x3F2a91c7…b81D4"},
      {"label": "Tags", "value": "0 tags fundet"}]}],
   "dialog": {"title": "Opret nyt tag", "body": [
      {"t": "field", "placeholder": "Tags adskilles med ','", "value": "warehouse,line3", "hl": true}],
    "actions": [{"label": "Annuller"}, {"label": "Opret tag", "primary": true}]}},
  {"nav": "Identities", "crumb": "Identiteter", "title": "rover-camera", "status": "Godkendt", "body": [
    {"t": "tabs", "items": ["Generelle oplysninger", "Kontekst", "Yderligere oplysninger"], "on": 0},
    {"t": "rows", "chevron": false, "items": [
      {"label": "Enhedsidentitet", "value": "did:scurid:0x3F2a91c7…b81D4"},
      {"label": "Tags", "value": "0 tags fundet"}]}],
   "dialog": {"title": "Opret nyt tag", "body": [
      {"t": "field", "placeholder": "Tags adskilles med ','", "value": "warehouse,line3"}],
    "actions": [{"label": "Annuller"}, {"label": "Opret tag", "primary": true, "hl": true}]}}
]}
</script>

Et tag er en kort etiket som `warehouse` eller `line3`. Tags deles på tværs af serveren: Når et tag findes, kan du tildele det til enhver identitet. En identitet kan have flere tags.

## Opret et tag { #create-a-tag }

Trinnene står i guiden øverst på denne side.

Brug kun bogstaver og cifre, og ingen mellemrum i et navn. Hvis et navn indeholder andre tegn, viser dialogboksen "Kun bogstaver, tal og komma er tilladt".

Når du opretter et tag, bliver det ikke tildelt. Tagget kan nu tildeles denne eller enhver anden identitet.

## Tildel et tag til en identitet { #assign-a-tag-to-an-identity }

1. Gå til **Identiteter**, og åbn identiteten.
2. Klik på tag-ikonet, og vælg derefter **Tildel tags**.
3. Vælg et eller flere tags på listen i dialogboksen **Tildel tags**. Tags, som identiteten allerede har, er valgt på forhånd.
4. Klik på **Tildel tags**.

De tildelte tags vises i rækken **Tags** på identitetens fane **Generelle oplysninger**. En identitet uden tags viser "0 tags fundet".

## Find identiteter efter tag { #find-identities-by-tag }

1. Gå til **Identiteter**.
2. Vælg den status, du vil søge i: **Godkendt**, **Afventer** eller **Afvist**.
3. Skriv tagnavnet i søgefeltet med teksten **Søg efter identiteter på navn eller tag**.

Listen viser de identiteter, der har det pågældende tag, sammen med identiteter, hvis navn indeholder den tekst, du har skrevet. Skriv hele tagnavnet. En del af et tagnavn giver ikke noget match.

## Slet et tag { #delete-a-tag }

Sådan fjerner du et tag fra en identitet:

1. Gå til **Identiteter**, og åbn identiteten.
2. Find tagget i rækken **Tags** på fanen **Generelle oplysninger**.
3. Klik på slet-ikonet på tagget. Dets tooltip er **Slet**.

Tagget fjernes kun fra denne identitet. Andre identiteter beholder det, og det er fortsat tilgængeligt i dialogboksen **Tildel tags**.

Appen sletter ikke et tag fra serveren.
