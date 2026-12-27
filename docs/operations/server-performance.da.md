---
hide:
  - navigation
  - toc
---

<div class="sg" markdown>

# Overvåg og begræns serverbelastningen { #monitor-and-limit-server-load }

Se tilstanden for serverens maskine, hukommelse, forbindelser og kapacitet, og sæt grænser for, hvor mange data agenter kan sende på én gang.

1. **Åbn serverindstillingerne.** Gå til **Indstillinger > Server** i appen.
2. **Åbn Kapacitet.** Klik på **Kapacitet**.
3. **Redigér grænserne.** Klik på **Rediger grænser**.
4. **Angiv grænserne.** Angiv grænserne. Lad et felt stå tomt for ingen grænse.
5. **Gem.** Klik på **Gem**. Grænserne gælder med det samme.

</div>
<script type="application/json" class="sg-data">
{"phone": false, "screens": [
  {"nav": "Server", "title": "Server", "status": "Sund", "body": [
    {"t": "rows", "chevron": false, "items": [
      {"label": "CPU", "value": "12%"},
      {"label": "Forbindelser", "value": "5"}]},
    {"t": "text", "text": "Kapacitet · agenter, der uploader enhedsdata"},
    {"t": "buttons", "items": [{"label": "Kapacitet"}]}]},
  {"nav": "Server", "title": "Server", "status": "Sund", "body": [
    {"t": "rows", "chevron": false, "items": [
      {"label": "CPU", "value": "12%"},
      {"label": "Forbindelser", "value": "5"}]},
    {"t": "text", "text": "Kapacitet · agenter, der uploader enhedsdata"},
    {"t": "buttons", "items": [{"label": "Kapacitet", "hl": true}]}]},
  {"nav": "Server", "crumb": "Server", "title": "Kapacitet", "body": [
    {"t": "text", "text": "Ydelsesgrænser på denne server"},
    {"t": "buttons", "items": [{"label": "Rediger grænser", "hl": true}]},
    {"t": "table", "mono": false, "head": ["Grænse", "Indstillet til", "Nu"], "rows": [
      ["Agenter, der uploader samtidigt", "Ingen grænse", "3"],
      ["Agenter, der afvikler efterslæb samtidigt", "16", ""],
      ["Normal kapacitet", "Ikke angivet", ""]]}]},
  {"nav": "Server", "crumb": "Kapacitet", "title": "Ydelsesgrænser", "body": [
    {"t": "field", "label": "Normal kapacitet", "value": "40", "hl": true},
    {"t": "field", "label": "Agenter, der uploader samtidigt", "value": "50"},
    {"t": "field", "label": "Poster pr. sekund"},
    {"t": "field", "label": "Andel til afvikling af efterslæb"}]},
  {"nav": "Server", "crumb": "Kapacitet", "title": "Ydelsesgrænser", "body": [
    {"t": "field", "label": "Andel til afvikling af efterslæb"},
    {"t": "field", "label": "Agenter, der afvikler efterslæb samtidigt"},
    {"t": "buttons", "items": [{"label": "Annuller"}, {"label": "Gem", "primary": true, "hl": true}]}]}
]}
</script>

!!! warning "Beta"
    Tilgængelig i betabuilds af v26.1.3. Detaljer kan ændre sig inden den generelle udgivelse.

## Før du begynder { #before-you-begin }

- Du er logget ind i appen som administrator. Andre brugere ser **For administratorer** i stedet for siden.

## Åbn serverindstillingerne { #open-server-settings }

1. Gå til **Indstillinger > Server** i appen.

Siden åbner med oversigten. Sidehovedet viser serverens værtsnavn, dens CPU, hukommelse, disk, operativsystem og Scurid Server-version, hvor længe den har kørt, og en tilstandsstatus.

| Status | Betydning |
|---|---|
| **Sund** | CPU, hukommelse og disk ligger alle under deres advarselstærskler. |
| **Kræver opmærksomhed** | CPU er over 70 %, hukommelsen er over 90 %, eller disken er mere end 85 % fuld. |
| **Ingen data endnu** | Appen har ikke modtaget en måling fra serveren. |

Under sidehovedet viser fire felter den seneste måling. Serveren tager en måling hvert 10. sekund.

| Felt | Viser |
|---|---|
| **CPU** | CPU-forbrug, antallet af CPU'er og den gennemsnitlige belastning (load average). |
| **Hukommelse** | Hukommelse i brug, samlet hukommelse og den hukommelse, Scurid Server-processen bruger. |
| **Disk** | Diskplads i brug, samlet størrelse, procent fuld og den aktuelle skrivehastighed. |
| **Forbindelser** | Forbundne agenter, abonnenter og apps. |

### Læs historikken { #read-the-history }

Diagrammet nederst i oversigten viser, hvordan én måling har ændret sig over tid.

1. Vælg en måling: **CPU**, **Hukommelse**, **Disk** eller **Poster/s**.
2. Vælg en periode: **1 time**, **24 timer** eller **30 dage**.

Under diagrammet ser du spidsværdien og gennemsnittet for perioden.

## Kapacitetstilstand { #capacity-health }

Kortet **Kapacitet · agenter, der uploader enhedsdata** sammenligner de agenter, der uploader enhedsdata lige nu, med det, serveren er sat op til at håndtere.

| Tal | Viser |
|---|---|
| **Udrullet** | Agenter, der uploader enhedsdata nu, og antallet af poster, der gemmes pr. sekund. |
| **Normal kapacitet** | Det antal agenter, serveren håndterer uden problemer, og hvor mange flere der er plads til. **Ikke angivet**, indtil du angiver det. |
| **Maksimum** | Grænsen for agenter, der uploader på én gang, og hvor mange flere der er plads til. **Ingen grænse**, indtil du sætter en. |

Klik på **Kapacitet** for at se detaljerne. Visningen **Kapacitet** viser den ledige kapacitet målt i agenter og en tabel, **Ydelsesgrænser på denne server**, med hver grænse, hvad den er sat til, og den aktuelle værdi.

**Normal kapacitet** er et tal, du selv angiver, ikke et tal, serveren beregner. Sæt det til det antal agenter, hvor din server holder sin CPU under 70 % og gemmer 99 % af posterne inden for 2 sekunder.

## Ydelsesgrænser { #performance-limits }

Ydelsesgrænser beskytter serveren. De har ikke noget med din licens at gøre. De gemmes på serveren og gælder for alle agenter.

Som standard er der ikke sat nogen grænse, bortset fra de 16 agenter, der kan sende en backlog samtidig.

Trinnene står i guiden øverst på denne side. Lad et felt stå tomt for ingen grænse.

| Felt | Betydning | Når feltet er tomt |
|---|---|---|
| **Normal kapacitet** | Det antal agenter, der vises som normalt i appen. Serveren rejser en advarsel, når flere agenter uploader. | Ikke sat, ingen advarsel |
| **Agenter, der uploader samtidigt** | Det højeste antal agenter, der uploader enhedsdata samtidig. | Ingen grænse |
| **Poster pr. sekund** | Det højeste antal poster, serveren gemmer pr. sekund, for alle agenter tilsammen. | Ingen grænse |
| **Andel til afvikling af efterslæb** | Den procentdel af **Poster pr. sekund**, som agenter, der sender en backlog, kan bruge tilsammen. | 50 % |
| **Agenter, der afvikler efterslæb samtidigt** | Det højeste antal agenter, der sender en backlog samtidig. Højst 10000. | 16 |

Grænserne gælder med det samme. Visningen **Kapacitet** viser, hvem der sidst ændrede dem, og hvornår.

Når **Agenter, der uploader samtidigt** er sat, kan **Normal kapacitet** ikke være højere end den.

### Backlogs { #backlogs }

En agent, der har været afbrudt, beholder sine poster og sender dem, når den genopretter forbindelsen. Serveren behandler en batch som en backlog, når dens ældste post blev registreret for mere end et minut siden.

**Andel til afvikling af efterslæb** og **Agenter, der afvikler efterslæb samtidigt** forhindrer disse agenter i at bruge hele posthastigheden, så agenter, der sender aktuelle data, ikke bliver holdt tilbage efter et udfald. **Andel til afvikling af efterslæb** har kun effekt, når **Poster pr. sekund** er sat. **Agenter, der afvikler efterslæb samtidigt** gælder altid.

## Hvad agenter gør, når en grænse nås { #what-agents-do-when-a-limit-is-reached }

Serveren kasserer aldrig data på grund af en grænse.

| Nået grænse | Hvad der sker |
|---|---|
| **Agenter, der uploader samtidigt** | Serveren afviser upload fra enhver yderligere agent. Agenten beholder sine poster og prøver igen senere. |
| **Poster pr. sekund** | Serveren udskyder bekræftelsen af batches. Agenten beholder posterne, indtil serveren bekræfter dem. |
| **Agenter, der afvikler efterslæb samtidigt** | Yderligere agenter med en backlog venter på deres tur. |

Se [Overvåg dataflow](../data/monitor-data-flow.md) for at følge hver agents uploads.

## Serveradvarsler { #server-alerts }

Serveren rejser en advarsel, når den overskrider en af disse tærskler, og sender en ny besked, når den er tilbage ved det normale.

| Advarsel | Rejses når |
|---|---|
| Disk | Disken er mere end 85 % fuld. |
| Hukommelse | Hukommelsesforbruget er over 90 %. Rejses kun af servere, der kører på Linux. |
| CPU | CPU-forbruget ligger over 70 % i 5 minutter. |
| Kapacitet | Flere agenter uploader enhedsdata end **Normal kapacitet**. Rejses kun, når **Normal kapacitet** er sat. |

Administratorer modtager advarsler som [notifikationer](notifications.md) i appen.

## Relateret { #related }

- [Servermetrikker](../monitoring.md) for Prometheus og Grafana
