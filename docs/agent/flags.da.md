# Kommandolinjeflag { #command-line-flags }
Flag, der hjælper dig med at konfigurere agenten ved opstart. Flagene kan angives på kommandolinjen, når du starter agenten.

```shell
./<binary name> -spaaddr scurid.example.com:443 -store /var/lib/scurid/store -name line-3-gateway
```

Angiv booleske flag med `=`, for eksempel `-logtofile=true`. Varigheder angives med en enhed, for eksempel `15s` eller `6h`. Brug absolutte stier, når agenten kører som en tjeneste; relative stier fortolkes ud fra arbejdsmappen.

Kun én agent kan køre mod en `-store`-mappe ad gangen. En anden agent, der startes med samme `-store`, afslutter.

## Forbindelse { #connection }

| Flag | Type | Standard | Beskrivelse |
|---|---|---|---|
| -spaaddr | string | localhost:443 | Adressen på Scurid Server som `host:port`. Værten skal være et navn eller en IP-adresse i servercertifikatet. |
| -syncrate | duration | 10s | Synkroniserings-/heartbeat-interval (f.eks. 15s). |
| -name | string | "" | Agentens navn. Hvis det ikke er angivet, tildeler serveren et navn. |
| -insecure-platform-tls | bool | false | Hvis true, verificerer agenten ikke servercertifikatet på gRPC-forbindelser til Scurid Server. Se advarslen nedenfor. |

!!! danger "Brug ikke `-insecure-platform-tls` i produktion"
    Med `-insecure-platform-tls=true` accepterer agenten ethvert servercertifikat, så den kan ikke skelne din Scurid Server fra en bedrager på netværket. Lad det stå på `false`. Hvis agenten ikke kan verificere serveren, skal du i stedet tilføje det værtsnavn eller den IP-adresse, du bruger i `-spaaddr`, til [servercertifikatet](../reference/server-config.md).

## Lokalt API { #local-api }

| Flag | Type | Standard | Beskrivelse |
|---|---|---|---|
| -port | string | :4040 | Den port, agenten lytter på. |
| -address | string | localhost | Den adresse, agenten lytter på. |

## Lagring { #storage }

| Flag | Type | Standard | Beskrivelse |
|---|---|---|---|
| -store | string | ./store | Sti, hvor enhedens nøgler/nøglelager og agentens tilstand gemmes. Bevar denne mappe på tværs af genstarter og opdateringer; den indeholder enhedens identitet. |
| -pkg | string | ./pkg/ | Sti, hvor enhedspakken gemmes. Det er standardstien, som filer hentes til, når du bruger DownloadFile-API'et. Bemærk: filer, som agenten henter automatisk (f.eks. opdateringer eller konfigurationsfiler), gemmes i en separat sti, som ikke styres af dette flag. |

## Logge { #logs }

| Flag | Type | Standard | Beskrivelse |
|---|---|---|---|
| -log | string | ./log | Mappe, hvor logge gemmes (oprettes, hvis den mangler). |
| -logtofile | bool | false | Hvis true, skrives logge kun til fil. |
| -logupload | bool | false | Hvis true, uploader agenten sine logge til Scurid Server uanset indstillingen i appen. Hvis false, afgør indstillingen i appen det. Se [Agentlogge](../operations/agent-logs.md). |
| -loguploadinterval | duration | 6h | Intervallet mellem uploads af logge. |
| -loguploadbacktrack | int | 2 | Antallet af tidligere logfiler, der uploades, når agenten starter. Skal være nul eller positivt. |

## SSH { #ssh }

| Flag | Type | Standard | Beskrivelse |
|---|---|---|---|
| -sshport | int | 2200 | Scurid Servers SSH-port. Hvis porten ændres på serveren, skal den også opdateres her. |
| -localssh | string | localhost:22 | Lokal SSH-adresse for agenten. |

## Tilstand og opdateringer { #mode-and-updates }

Disse flag styrer, hvordan agenten anvender [over-the-air-opdateringer](../operations/ota-updates.md).

| Flag | Type | Standard | Beskrivelse |
|---|---|---|---|
| -mode | string | auto | Kørselstilstand. `auto` kører agenten og starter en separat upgrade manager-proces ved siden af. `agent` kører kun agenten. `upgrade-manager` kører kun upgrade manageren. |
| -otainagent | bool | true | Hvis true, søger agenten selv efter opdateringer og anvender dem. Gælder for `-mode agent`. I `auto`-tilstand sætter agenten selv dette: fra, når upgrade manageren kører, og til, når den ikke kunne startes. |
| -managedbin | string | `<pkg>/managed/<binary name>` | Sti til den agentbinærfil, som opdateringer erstatter og ruller tilbage. |
| -agentpidfile | string | `<store>/agent.pid` | PID-fil for den kørende agent. |
| -managerpidfile | string | `<store>/upgrade-manager.pid` | PID-fil for upgrade manageren. |

## Autonomous Edge { #autonomous-edge }

Disse flag sætter starttilstanden for [Autonomous Edge](../operations/device-monitoring.md) på enheden. Når agenten har oprettet forbindelse, erstatter indstillingerne fra Scurid Server dem.

| Flag | Type | Standard | Beskrivelse |
|---|---|---|---|
| -enable_ae | bool | false | Hvis true, er Autonomous Edge aktiveret. |
| -retrain_ae | bool | false | Hvis true, gentrænes Autonomous Edge. |
| -reset_ae | bool | false | Hvis true, nulstilles Autonomous Edge. |
| -reset_method | string | None | Den nulstillingsmetode, der bruges, når Autonomous Edge nulstilles. |

## Lokation { #site }

Valgfri placering af enheden. Agenten rapporterer den til Scurid Server sammen med sine forbindelser.

| Flag | Type | Standard | Beskrivelse |
|---|---|---|---|
| -site_name | string | "" | Navnet på den lokation, hvor enheden er installeret. |
| -site_latitude | float | 0 | Lokationens breddegrad, fra -90 til 90. |
| -site_longitude | float | 0 | Lokationens længdegrad, fra -180 til 180. |

Lokationen rapporteres kun, når breddegrad og længdegrad ligger inden for intervallet og ikke begge er `0`.
