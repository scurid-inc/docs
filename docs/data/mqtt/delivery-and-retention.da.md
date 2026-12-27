---
hide:
  - navigation
  - toc
---

<div class="sg" markdown>

# Levering og opbevaring { #delivery-and-retention }

Hvordan Scurid Server leverer poster til en abonnent, og hvordan du angiver, hvor længe poster venter på en abonnent, der ikke er forbundet.

1. **Åbn de generelle indstillinger.** Åbn **Indstillinger > Generelt**.
2. **Indtast antallet af dage.** Indtast antallet af dage, fra 1 til 90, i **Dataopbevaring**.
3. **Gem.** Klik på **Gem**.

</div>
<script type="application/json" class="sg-data">
{"phone": false, "screens": [
  {"nav": "General", "title": "Generelt", "body": [
    {"t": "rows", "chevron": false, "items": [
      {"label": "Adresse til kundedata", "value": "mqtts://scurid.example.com:8883"}]},
    {"t": "field", "label": "Dataopbevaring", "value": "7"},
    {"t": "rows", "chevron": false, "items": [
      {"label": "Abonnenter", "action": "Administrer"}]},
    {"t": "buttons", "items": [{"label": "Gem", "primary": true}]}]},
  {"nav": "General", "title": "Generelt", "body": [
    {"t": "rows", "chevron": false, "items": [
      {"label": "Adresse til kundedata", "value": "mqtts://scurid.example.com:8883"}]},
    {"t": "field", "label": "Dataopbevaring", "value": "30", "hl": true},
    {"t": "rows", "chevron": false, "items": [
      {"label": "Abonnenter", "action": "Administrer"}]},
    {"t": "buttons", "items": [{"label": "Gem", "primary": true}]}]},
  {"nav": "General", "title": "Generelt", "body": [
    {"t": "rows", "chevron": false, "items": [
      {"label": "Adresse til kundedata", "value": "mqtts://scurid.example.com:8883"}]},
    {"t": "field", "label": "Dataopbevaring", "value": "30"},
    {"t": "rows", "chevron": false, "items": [
      {"label": "Abonnenter", "action": "Administrer"}]},
    {"t": "buttons", "items": [{"label": "Gem", "primary": true, "hl": true}]}]}
]}
</script>

!!! warning "Beta"
    Tilgængelig i betabuilds af v26.1.3. Detaljer kan ændre sig inden den generelle udgivelse.

Trinnene ovenfor angiver opbevaringsperioden. Se [Opbevaring](#retention) for, hvad den gør.

## Leveringsgarantier { #delivery-guarantees }

- **Mindst én gang.** Abonnér med QoS 1. En post, du ikke kvitterer for, leveres igen, senest ved næste forbindelse.
- **I rækkefølge pr. strøm.** En strøm er én agents poster for én version af en datastruktur. Posterne i en strøm ankommer i `seq`-rækkefølge. Poster fra forskellige strømme flettes ind mellem hinanden.
- **Dubletter.** Fjern dubletter ud fra agent, strøm og `seq`.
- **Positionen gemmes på serveren.** Serveren husker den sidste post, du har kvitteret for i hver strøm. Efter en afbrydelse, en genstart af dit system eller en genstart af serveren fortsætter leveringen efter den post. Det afhænger ikke af en MQTT-session, så forbind med en clean session.
- **Strømme uden abonnement venter.** Poster på topics, du ikke har abonneret på, bliver på serveren inden for opbevaringsperioden, indtil du abonnerer.

Hvis du abonnerer med QoS 0, sker levering højst én gang: En post regnes som leveret, når den er sendt.

Serveren sender op til 1024 poster forud for dine kvitteringer på én forbindelse. Hvis din MQTT 5-klient angiver et lavere Receive Maximum, bruger serveren den værdi.

## Opbevaring { #retention }

Poster venter på abonnenter i en opbevaringsperiode på 1 til 90 dage. Standarden er 7 dage. En post fjernes, når alle abonnenter på dens agent har kvitteret for den, eller når perioden udløber, alt efter hvad der sker først.

En deaktiveret abonnent tæller som en abonnent: Poster bliver ved med at vente på den, indtil de udløber.

Et hul i `seq` betyder, at en post udløb, før den blev leveret, eller blev afvist af serveren, da agenten uploadede den. Betragt et hul som manglende data. Appen viser antallet af sådanne poster for en abonnent som **Sprunget over** og advarer, inden poster udløber. Se [Overvåg dataflow](../monitor-data-flow.md).

## Angiv opbevaringsperioden { #set-the-retention-period }

Du skal være administrator.

Trinnene står i guiden øverst på denne side.

![Data retention in General settings](../../img/v26-1-3/da/settings-data-subscribers-dark.png#only-dark) ![Data retention in General settings](../../img/v26-1-3/da/settings-data-subscribers-light.png#only-light)

Den nye periode gælder for poster, der gemmes fra da af. Poster, der allerede ligger på serveren, beholder den periode, de blev gemt med.

Perioden er én indstilling for hele serveren. Den gælder for alle agenter og abonnenter.

## Nye abonnenter { #new-subscribers }

En ny abonnent modtager de poster, der gemmes, efter at den er oprettet. Poster, der er gemt før det, leveres ikke til den.
