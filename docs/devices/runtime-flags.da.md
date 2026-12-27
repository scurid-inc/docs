---
hide:
  - navigation
  - toc
---

<div class="sg" markdown>

# Se en agents runtime-flag { #view-an-agents-runtime-flags }

Kontrollér, hvordan en godkendt Edge Agent blev startet, uden at logge ind på enheden.

1. **Åbn en agent.** Vælg Line 01 Rover på listen over godkendte agenter i **Agenter**.
2. **Find Flag.** <span class="sg-d">Klik</span><span class="sg-p">Tryk</span> på **Flag** under agentens navn for at se dens senest rapporterede indstillinger.
3. **Kontrollér intervallet.** Aflæs **syncrate**. I dette eksempel checker agenten ind hvert 10. sekund.

</div>
<script type="application/json" class="sg-data">
{"screens": [
  {"nav": "Agents", "title": "Agenter", "body": [
    {"t": "chips", "items": ["Godkendt: 3", "Afventer: 0", "Tilbagekaldt: 0"], "on": 0},
    {"t": "cards", "items": [
      {"name": "Line 01 Rover", "sub": "Assembly floor", "hl": true},
      {"name": "Inspection arm", "sub": "Assembly floor"},
      {"name": "Ground station", "sub": "Test site"}]}],
   "phone": {"body": [
    {"t": "chips", "items": ["Afventer 0", "Godkendt 3"], "on": 1},
    {"t": "cards", "items": [
      {"name": "Line 01 Rover", "sub": "Assembly floor", "hl": true},
      {"name": "Inspection arm", "sub": "Assembly floor"},
      {"name": "Ground station", "sub": "Test site"}]}]}},
  {"nav": "Agents", "crumb": "Agenter", "title": "Line 01 Rover", "status": "Godkendt", "body": [
    {"t": "buttons", "items": [{"label": "Flag", "icon": "flag", "hl": true}], "note": "Scurid Edge Agent"},
    {"t": "rows", "items": [{"label": "Overblik", "bold": true}, {"label": "Generelle oplysninger"}, {"label": "Kontekst"}]}]},
  {"nav": "Agents", "crumb": "Agenter   /   Line 01 Rover", "title": "Runtime-flag", "body": [
    {"t": "table", "head": ["FLAG", "VÆRDI"], "rows": [["address", "localhost"], ["name", "line01-rover"], ["port", ":4040"], ["syncrate", "10s"]], "hl": 3}],
   "stamp": "Senest rapporteret   09:40 UTC"}
]}
</script>

!!! warning "Beta"
    Tilgængelig i v26.1.3 beta-builds. Detaljer kan ændre sig inden den generelle udgivelse.

Flagene rapporteres af agenten selv, så du ser, hvordan enheden blev startet.

## Før du begynder { #before-you-begin }

- Agenten skal være godkendt. En agent rapporterer først sine flag efter godkendelsen.
- Agenten skal kunne nå serverens MQTT-port, som standard `8883`. Se [Porte](../reference/ports.md).

## Åbn runtime-flagene { #open-the-runtime-flags }

1. Gå til **Agenter**, og åbn agenten.
2. Klik på **Flag** i headeren under agentens navn.

Panelet **Runtime-flag** åbnes med en tabel med **FLAG** og **VÆRDI**, sorteret efter flagnavn. Panelet er skrivebeskyttet. Hvis du vil ændre et flag, skal du genstarte agenten på enheden med den nye værdi.

Klik på **Flag** igen eller på lukkeknappen for at lukke panelet.

På iPhone og iPad skal du åbne agenten fra fanen **Agenter** og trykke på **Flag**.

![Agent details](../img/v26-1-3/ios-agent-detail-dark.png#only-dark){ width=260 }![Agent details](../img/v26-1-3/ios-agent-detail-light.png#only-light){ width=260 }
![Runtime flags](../img/v26-1-3/ios-agent-flags-dark.png#only-dark){ width=260 }![Runtime flags](../img/v26-1-3/ios-agent-flags-light.png#only-light){ width=260 }

## Hvad der rapporteres { #what-is-reported }

Agenten rapporterer alle de kommandolinjeflag, den accepterer, med den gældende værdi. Flag, du ikke har sat, vises med deres standardværdi. En tom værdi vises som `""`.

For eksempel:

| FLAG | VALUE |
|---|---|
| `address` | `localhost` |
| `name` | `gateway01` |
| `port` | `:4040` |
| `spaaddr` | `scurid.example.com:443` |
| `syncrate` | `10s` |

Værdierne vises, som agenten blev startet. `mode` og `otainagent` viser, hvad der blev angivet på kommandolinjen, ikke hvilken proces der håndterer over-the-air-opdateringer i øjeblikket.

Se [Agentflag](../agent/flags.md) for, hvad hvert flag gør.

Linjen nederst i panelet viser, hvornår agenten senest rapporterede, i UTC.

| Panelet viser | Betydning |
|---|---|
| **Senest rapporteret** med dato og klokkeslæt | Værdierne stammer fra agentens seneste rapport. |
| **Ingen flagrapport endnu** og **Afventer første rapport** | Serveren har ingen rapport fra denne agent. Agenten kan være offline, endnu ikke godkendt eller køre en version, der ikke rapporterer flag. |
| **Ingen flag defineret** | Agenten rapporterede en tom liste. |

## Hvornår værdierne opdateres { #when-the-values-update }

Agenten sender en rapport:

- efter at den er godkendt
- hver gang den starter
- hver gang den genopretter forbindelsen til serveren

Serveren gemmer den seneste rapport for hver agent, så du kan se flagene for en agent, der aktuelt er offline.

Hvis der kommer en rapport, mens panelet er åbent, opdateres tabellen på stedet, og de rækker, der er tilføjet eller ændret, fremhæves i nogle sekunder.
