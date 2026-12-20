# Modtag enhedsdata via MQTT { #receive-device-data-over-mqtt }

!!! warning "Beta"
    Tilgængelig i betabuilds af v26.1.3. Detaljer kan ændre sig inden den generelle udgivelse.

Scurid kan levere enhedsdata direkte til dine egne systemer via MQTT. Hvert system, der modtager data, er en **abonnent**. En abonnent forbinder til Scurid Server med et klientcertifikat og modtager posterne fra de agenter, den har fået tildelt, i rækkefølge. Hver post er signeret af agenten på enheden, medmindre du slår signering fra for den agent.

## Sådan fungerer det { #how-it-works }

1. Et program på enheden sender data til Scurid Edge Agent på samme enhed.
2. Agenten signerer hver post, gemmer den på disken og uploader den til Scurid Server.
3. Serveren beholder posten, indtil alle abonnenter på den agent har kvitteret for den, eller indtil opbevaringsperioden udløber, alt efter hvad der sker først.
4. Din MQTT-klient modtager posten på et topic under `scurid/v1/data/<organization>/`.

Levering sker mindst én gang og i rækkefølge for hver agent og datastruktur. En abonnent, der er væk længere end opbevaringsperioden, går glip af de poster, der er udløbet i mellemtiden. Se [Levering og opbevaring](delivery-and-retention.md).

## Det skal du bruge { #what-you-need }

- En Scurid Server og Edge Agents, der understøtter MQTT-levering.
- En agent, hvis datadestination er **MQTT**. En agent har én destination: Dens data sendes til en database eller til MQTT-abonnenter, ikke begge dele.
- En MQTT 3.1.1- eller MQTT 5-klient, der understøtter TLS med klientcertifikat.

## Sæt det op { #set-it-up }

<div class="grid cards" markdown>

-   **Vælg MQTT som destination**

    ---

    Sæt en agents datadestination til MQTT.

    [Vælg MQTT som destination](../storage-destinations.md)

-   **Tilføj en abonnent**

    ---

    Opret en abonnent, og udsted dens certifikat.

    [Tilføj en abonnent](add-subscriber.md)

-   **Forbind en klient**

    ---

    Abonnér, og modtag din første post.

    [Forbind en klient](connect-client.md)

-   **Meddelelsesformat**

    ---

    Felterne i en datapost.

    [Meddelelsesformat](message-format.md)

-   **Verificér signaturer**

    ---

    Kontrollér, at en post kom fra enheden.

    [Verificér signaturer](verify-signatures.md)

-   **Levering og opbevaring**

    ---

    Rækkefølge, dubletter og hvor længe data venter.

    [Levering og opbevaring](delivery-and-retention.md)

</div>
