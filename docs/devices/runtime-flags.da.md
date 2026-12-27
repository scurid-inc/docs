# Se en agents runtime-flag { #view-an-agents-runtime-flags }

!!! warning "Beta"
    Tilgængelig i v26.1.3 beta-builds. Detaljer kan ændre sig inden den generelle udgivelse.

Se de flag, en Edge Agent aktuelt kører med, som agenten selv rapporterer dem. Brug det til at bekræfte, hvordan en enhed blev startet, uden at logge ind på den.

## Før du begynder { #before-you-begin }

- Agenten skal være godkendt. En agent rapporterer først sine flag efter godkendelsen.
- Agenten skal kunne nå serverens MQTT-port, som standard `8883`. Se [Porte](../reference/ports.md).

## Åbn runtime-flagene { #open-the-runtime-flags }

1. Gå til **Agents**, og åbn agenten.
2. Klik på **Flags** i headeren under agentens navn.

Panelet **Runtime flags** åbnes med en tabel med **FLAG** og **VALUE**, sorteret efter flagnavn. Panelet er skrivebeskyttet. Hvis du vil ændre et flag, skal du genstarte agenten på enheden med den nye værdi.

Klik på **Flags** igen eller på lukkeknappen for at lukke panelet.

På iPhone og iPad skal du åbne agenten fra fanen **Agents** og trykke på **Flags**.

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
| **Last reported** med dato og klokkeslæt | Værdierne stammer fra agentens seneste rapport. |
| **No flag report yet** og **Awaiting first report** | Serveren har ingen rapport fra denne agent. Agenten kan være offline, endnu ikke godkendt eller køre en version, der ikke rapporterer flag. |
| **No flags defined** | Agenten rapporterede en tom liste. |

## Hvornår værdierne opdateres { #when-the-values-update }

Agenten sender en rapport:

- efter at den er godkendt
- hver gang den starter
- hver gang den genopretter forbindelsen til serveren

Serveren gemmer den seneste rapport for hver agent, så du kan se flagene for en agent, der aktuelt er offline.

Hvis der kommer en rapport, mens panelet er åbent, opdateres tabellen på stedet, og de rækker, der er tilføjet eller ændret, fremhæves i nogle sekunder.
