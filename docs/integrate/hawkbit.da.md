# Eclipse hawkBit { #eclipse-hawkbit }

Forbind Scurid med hawkBit, så godkendte enheder modtager en hawkBit-targetnøgle.

## Sådan fungerer det { #how-it-works }

[Eclipse hawkBit](https://eclipse.dev/hawkbit/) udruller softwareopdateringer til enheder, som det kalder targets. Hvert target autentificerer sig med sit eget sikkerhedstoken. Scurid opretter targetet for dig og leverer tokenet til enheden, så du ikke skal kopiere tokens til enheder manuelt.

1. Du gemmer hawkBit-URL'en og loginoplysningerne i Scurid App. Scurid Server slår derefter autentificering med target-token til i hawkBit.
2. Du aktiverer hawkBit for en agent. Scurid Server opretter et target til den gennem hawkBit Management API.
3. hawkBit returnerer det nye targets sikkerhedstoken. Scurid Server gemmer det sammen med agenten.
4. Edge Agent modtager tokenet, næste gang den synkroniserer med serveren, og gemmer det på enheden.

Det target, Scurid opretter, har disse værdier:

| hawkBit-felt | Værdi |
|---|---|
| Controller ID | Agentens identitet, for eksempel `did:scurid:0x…` |
| Name | Agentens identitet med `:` erstattet af `_` |
| Description | `created from scurid platform` |

## Før du begynder { #before-you-begin }

- En kørende hawkBit-opdateringsserver, som Scurid Server kan nå over netværket.
- En hawkBit-bruger, der kan oprette targets og ændre systemkonfigurationen.
- En Scurid-administratorkonto. Kun administratorer kan gemme integrationsindstillinger.
- En [godkendt agent](../devices/approve-devices.md).

## Konfigurér hawkBit i appen { #configure-hawkbit-in-the-app }

1. Gå til **Settings > Integrations** i Scurid App.
2. Klik på **Configure** på kortet **Hawkbit**.
3. Angiv basis-URL'en til din hawkBit-server i **Hawkbit URL**, afsluttet med et `/`. For eksempel `https://hawkbit.example.com/`.
4. Angiv **Username** og **Password** til hawkBit.
5. Klik på **Save**.

!!! note
    Afslut URL'en med `/`. Serveren tilføjer hawkBit-API-stien direkte efter den værdi, du angiver.

Når du gemmer, sætter Scurid Server `authentication.targettoken.enabled` til `true` i hawkBit, så targets kan autentificere sig med deres sikkerhedstoken.

## Aktivér hawkBit for en agent { #enable-hawkbit-for-an-agent }

1. Gå til **Agents**, og åbn agenten.
2. Åbn fanen **Integrations**.
3. Slå kontakten **Hawkbit** til.

Scurid Server opretter targetet i hawkBit og gemmer dets sikkerhedstoken. Agenten modtager tokenet ved sin næste synkronisering, som sker hvert 10. sekund som standard (se `-syncrate` i [Agentflag](../agent/flags.md)).

## Verificér { #verify }

1. Åbn listen over targets i hawkBit Management UI. Et target, hvis controller-id er agentens identitet, står på listen.
2. Åbn `config.yaml` i agentens store-mappe på enheden (`-store`, som standard `./store`). Tokenet er gemt som `HawkbitTargetSecretKey` under `IntegrationDetails`:

    ```yaml
    IntegrationDetails:
      HawkbitTargetSecretKey: <security token>
      IntegrationStatus:
        HawkbitEnabled: true
    ```

Din hawkBit-klient på enheden kan nu bruge controller-id'et og sikkerhedstokenet til at forbinde til hawkBit.

Hvis der ikke dukker noget target op, skal du kontrollere, at URL'en slutter med `/`, at Scurid Server kan nå hawkBit, og at hawkBit-brugeren har tilladelse til at oprette targets.
