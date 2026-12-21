# Overvåg og begræns serverbelastningen { #monitor-and-limit-server-load }

!!! warning "Beta"
    Tilgængelig i betabuilds af v26.1.3. Detaljer kan ændre sig inden den generelle udgivelse.

Se tilstanden for serverens maskine, hukommelse, forbindelser og kapacitet, og sæt grænser for, hvor mange data agenter kan sende på én gang.

## Før du begynder { #before-you-begin }

- Du er logget ind i appen som administrator. Andre brugere ser **For administrators** i stedet for siden.

## Åbn serverindstillingerne { #open-server-settings }

1. Gå til **Settings > Server** i appen.

Siden åbner med oversigten. Sidehovedet viser serverens værtsnavn, dens CPU, hukommelse, disk, operativsystem og Scurid Server-version, hvor længe den har kørt, og en tilstandsstatus.

| Status | Betydning |
|---|---|
| **Healthy** | CPU, hukommelse og disk ligger alle under deres advarselstærskler. |
| **Needs attention** | CPU er over 70 %, hukommelsen er over 90 %, eller disken er mere end 85 % fuld. |
| **No data yet** | Appen har ikke modtaget en måling fra serveren. |

Under sidehovedet viser fire felter den seneste måling. Serveren tager en måling hvert 10. sekund.

| Felt | Viser |
|---|---|
| **CPU** | CPU-forbrug, antallet af CPU'er og den gennemsnitlige belastning (load average). |
| **Memory** | Hukommelse i brug, samlet hukommelse og den hukommelse, Scurid Server-processen bruger. |
| **Disk** | Diskplads i brug, samlet størrelse, procent fuld og den aktuelle skrivehastighed. |
| **Connections** | Forbundne agenter, abonnenter og apps. |

### Læs historikken { #read-the-history }

Diagrammet nederst i oversigten viser, hvordan én måling har ændret sig over tid.

1. Vælg en måling: **CPU**, **Memory**, **Disk** eller **Records/s**.
2. Vælg en periode: **1 hour**, **24 hours** eller **30 days**.

Under diagrammet ser du spidsværdien og gennemsnittet for perioden.

## Kapacitetstilstand { #capacity-health }

Kortet **Capacity · agents uploading device data** sammenligner de agenter, der uploader enhedsdata lige nu, med det, serveren er sat op til at håndtere.

| Tal | Viser |
|---|---|
| **Deployed** | Agenter, der uploader enhedsdata nu, og antallet af poster, der gemmes pr. sekund. |
| **Normal capacity** | Det antal agenter, serveren håndterer uden problemer, og hvor mange flere der er plads til. **Not set**, indtil du angiver det. |
| **Maximum** | Grænsen for agenter, der uploader på én gang, og hvor mange flere der er plads til. **No limit**, indtil du sætter en. |

Klik på **Capacity** for at se detaljerne. Visningen **Capacity** viser den ledige kapacitet målt i agenter og en tabel, **Performance limits on this server**, med hver grænse, hvad den er sat til, og den aktuelle værdi.

**Normal capacity** er et tal, du selv angiver, ikke et tal, serveren beregner. Sæt det til det antal agenter, hvor din server holder sin CPU under 70 % og gemmer 99 % af posterne inden for 2 sekunder.

## Ydelsesgrænser { #performance-limits }

Ydelsesgrænser beskytter serveren. De har ikke noget med din licens at gøre. De gemmes på serveren og gælder for alle agenter.

Som standard er der ikke sat nogen grænse, bortset fra de 16 agenter, der kan sende en backlog samtidig.

1. Gå til **Settings > Server**, og klik på **Capacity**.
2. Klik på **Edit limits**.
3. Angiv grænserne. Lad et felt stå tomt for ingen grænse.

    | Felt | Betydning | Når feltet er tomt |
    |---|---|---|
    | **Normal capacity** | Det antal agenter, der vises som normalt i appen. Serveren rejser en advarsel, når flere agenter uploader. | Ikke sat, ingen advarsel |
    | **Agents uploading at once** | Det højeste antal agenter, der uploader enhedsdata samtidig. | Ingen grænse |
    | **Records per second** | Det højeste antal poster, serveren gemmer pr. sekund, for alle agenter tilsammen. | Ingen grænse |
    | **Share for draining backlogs** | Den procentdel af **Records per second**, som agenter, der sender en backlog, kan bruge tilsammen. | 50 % |
    | **Agents draining at once** | Det højeste antal agenter, der sender en backlog samtidig. Højst 10000. | 16 |

4. Klik på **Save**.

Grænserne gælder med det samme. Visningen **Capacity** viser, hvem der sidst ændrede dem, og hvornår.

Når **Agents uploading at once** er sat, kan **Normal capacity** ikke være højere end den.

### Backlogs { #backlogs }

En agent, der har været afbrudt, beholder sine poster og sender dem, når den genopretter forbindelsen. Serveren behandler en batch som en backlog, når dens ældste post blev registreret for mere end et minut siden.

**Share for draining backlogs** og **Agents draining at once** forhindrer disse agenter i at bruge hele posthastigheden, så agenter, der sender aktuelle data, ikke bliver holdt tilbage efter et udfald. **Share for draining backlogs** har kun effekt, når **Records per second** er sat. **Agents draining at once** gælder altid.

## Hvad agenter gør, når en grænse nås { #what-agents-do-when-a-limit-is-reached }

Serveren kasserer aldrig data på grund af en grænse.

| Nået grænse | Hvad der sker |
|---|---|
| **Agents uploading at once** | Serveren afviser upload fra enhver yderligere agent. Agenten beholder sine poster og prøver igen senere. |
| **Records per second** | Serveren udskyder bekræftelsen af batches. Agenten beholder posterne, indtil serveren bekræfter dem. |
| **Agents draining at once** | Yderligere agenter med en backlog venter på deres tur. |

Se [Overvåg dataflow](../data/monitor-data-flow.md) for at følge hver agents uploads.

## Serveradvarsler { #server-alerts }

Serveren rejser en advarsel, når den overskrider en af disse tærskler, og sender en ny besked, når den er tilbage ved det normale.

| Advarsel | Rejses når |
|---|---|
| Disk | Disken er mere end 85 % fuld. |
| Hukommelse | Hukommelsesforbruget er over 90 %. Rejses kun af servere, der kører på Linux. |
| CPU | CPU-forbruget ligger over 70 % i 5 minutter. |
| Kapacitet | Flere agenter uploader enhedsdata end **Normal capacity**. Rejses kun, når **Normal capacity** er sat. |

Administratorer modtager advarsler som [notifikationer](notifications.md) i appen.

## Relateret { #related }

- [Servermetrikker](../monitoring.md) for Prometheus og Grafana
