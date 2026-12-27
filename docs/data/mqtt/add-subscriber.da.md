---
hide:
  - navigation
  - toc
---

<div class="sg" markdown>

# Tilføj en abonnent { #add-a-subscriber }

Opret en abonnent for hvert system, der skal modtage enhedsdata, og udsted et klientcertifikat til den.

1. **Åbn de generelle indstillinger.** Åbn **Indstillinger > Generelt**.
2. **Administrér abonnenter.** Klik på **Administrer** i rækken **Abonnenter**.
3. **Tilføj en abonnent.** Klik på **Tilføj abonnent**.
4. **Giv den et navn.** Indtast et **Navn** på op til 100 tegn, for eksempel navnet på det modtagende system.
5. **Vælg organisationen.** Vælg **Organisation**. Vælg **Ingen organisation** for agenter, der ikke tilhører nogen.
6. **Vælg agenterne.** Vælg under **Agenter** alle de agenter, hvis data abonnenten skal modtage.
7. **Vælg formatet.** Vælg **Meddelelsesformat**.
8. **Fortsæt.** Klik på **Fortsæt**. Appen opretter abonnenten og åbner trinnet **Klientcertifikat**.

</div>
<script type="application/json" class="sg-data">
{"phone": false, "screens": [
  {"nav": "General", "title": "Generelt", "body": [
    {"t": "rows", "chevron": false, "items": [{"label": "Adresse til kundedata", "value": "mqtts://scurid.example.com:8883"}]},
    {"t": "field", "label": "Dataopbevaring", "value": "7"},
    {"t": "rows", "chevron": false, "items": [{"label": "Abonnenter", "action": "Administrer"}]}]},
  {"nav": "General", "title": "Generelt", "body": [
    {"t": "rows", "chevron": false, "items": [{"label": "Adresse til kundedata", "value": "mqtts://scurid.example.com:8883"}]},
    {"t": "field", "label": "Dataopbevaring", "value": "7"},
    {"t": "rows", "chevron": false, "items": [{"label": "Abonnenter", "action": "Administrer", "hl": true}]}]},
  {"nav": "General", "crumb": "Generelt", "title": "Abonnenter", "body": [
    {"t": "buttons", "items": [{"label": "Tilføj abonnent", "hl": true}]},
    {"t": "rows", "chevron": false, "items": [{"label": "Plant historian", "value": "Assembly floor · 2 agenter"}]}]},
  {"nav": "General", "crumb": "Generelt   /   Abonnenter", "title": "Tilføj abonnent", "body": [
    {"t": "field", "label": "Navn", "value": "my-system", "hl": true},
    {"t": "select", "label": "Organisation", "placeholder": "Vælg"},
    {"t": "select", "label": "Meddelelsesformat", "value": "Protobuf"}]},
  {"nav": "General", "crumb": "Generelt   /   Abonnenter", "title": "Tilføj abonnent", "body": [
    {"t": "field", "label": "Navn", "value": "my-system"},
    {"t": "select", "label": "Organisation", "value": "Assembly floor", "hl": true},
    {"t": "select", "label": "Meddelelsesformat", "value": "Protobuf"}]},
  {"nav": "General", "crumb": "Generelt   /   Abonnenter", "title": "Tilføj abonnent", "body": [
    {"t": "select", "label": "Organisation", "value": "Assembly floor"},
    {"t": "text", "text": "Agenter", "muted": true},
    {"t": "check", "label": "Line 01 Rover", "on": true, "hl": true},
    {"t": "check", "label": "Inspection arm", "on": true},
    {"t": "check", "label": "Ground station", "on": false}]},
  {"nav": "General", "crumb": "Generelt   /   Abonnenter", "title": "Tilføj abonnent", "body": [
    {"t": "field", "label": "Navn", "value": "my-system"},
    {"t": "select", "label": "Organisation", "value": "Assembly floor"},
    {"t": "select", "label": "Meddelelsesformat", "value": "Protobuf", "hl": true}]},
  {"nav": "General", "crumb": "Generelt   /   Abonnenter", "title": "Tilføj abonnent", "body": [
    {"t": "select", "label": "Organisation", "value": "Assembly floor"},
    {"t": "select", "label": "Meddelelsesformat", "value": "Protobuf"},
    {"t": "buttons", "items": [{"label": "Fortsæt", "primary": true, "hl": true}]}]}
]}
</script>

!!! warning "Beta"
    Tilgængelig i betabuilds af v26.1.3. Detaljer kan ændre sig inden den generelle udgivelse.

Til sidst har du de filer og indstillinger, som systemet skal bruge for at forbinde.

## Før du begynder { #before-you-begin }

- Du er logget ind i Scurid App som administrator. Andre brugere ser ikke disse indstillinger.
- Mindst én godkendt agent har **MQTT** som datadestination. Se [Vælg hvor enhedsdata sendes hen](../storage-destinations.md).
- Agenterne er i den organisation, som abonnenten er til. Se [Føj en enhed til en organisation](../../app/organisation.md#add-device-to-organization).
- **Indstillinger > Generelt** viser rækken **Adresse til kundedata**. Hvis ikke, tilbyder serveren ikke MQTT-levering.

En abonnent modtager data fra agenter i én organisation. Hvis agenter fra flere organisationer skal leveres til samme system, skal du oprette én abonnent pr. organisation.

## Opret abonnenten { #create-the-subscriber }

Trinnene står i guiden øverst på denne side. I appen ser rækken **Abonnenter** og listen over abonnenter sådan ud:

![Subscribers row in General settings](../../img/v26-1-3/da/settings-data-subscribers-dark.png#only-dark) ![Subscribers row in General settings](../../img/v26-1-3/da/settings-data-subscribers-light.png#only-light)

![Subscribers list](../../img/v26-1-3/da/subscribers-list-dark.png#only-dark) ![Subscribers list](../../img/v26-1-3/da/subscribers-list-light.png#only-light)

Appen navngiver certifikatfilerne efter abonnentens navn: `my-system` giver `my-system.crt`. Listen **Organisation** indeholder de organisationer, der har MQTT-agenter.

Hvis en agent mangler på listen, skal du kontrollere, at dens datadestination er **MQTT**, og at den er i den organisation, du har valgt. Åbn derefter **Enheder > Agenter**, så appen indlæser alle agenter, og tilføj abonnenten igen.

Appen opretter abonnenten og åbner trinnet **Klientcertifikat**.

!!! note
    Appen kan ikke ændre en abonnents agenter eller meddelelsesformat, efter at den er oprettet. Hvis du vil ændre dem, skal du slette abonnenten og tilføje den igen. Agenter, du senere sætter til MQTT, føjes ikke til eksisterende abonnenter.

## Vælg meddelelsesformatet { #choose-the-message-format }

Formatet gælder for alle meddelelser, abonnenten modtager.

| Format | Meddelelsens payload | Vælg det når |
|---|---|---|
| **Protobuf** | Posten i binær Protobuf-kodning. Dette er standarden. | Dit system afkoder Protobuf. Meddelelserne er mindre. |
| **JSON** | Posten som et JSON-objekt. Binære felter er Base64. | Du vil læse meddelelser uden genereret kode. |

Begge formater indeholder den samme signerede post. Se [Meddelelsesformat](message-format.md).

## Udsted et klientcertifikat { #issue-a-client-certificate }

En abonnent autentificerer sig med et klientcertifikat, der er signeret af denne Scurid Server. Der er to måder at få et på.

| Mulighed | Hvor den private nøgle oprettes | Brug den når |
|---|---|---|
| **Upload en CSR** (anbefales) | På det modtagende system. Den forlader det aldrig. | Systemets ejer kan oprette en certifikatsigneringsanmodning. |
| **Generér nøgle og certifikat** | På Scurid Server. Du henter den én gang. | Du har brug for et fungerende certifikat med det samme, for eksempel til en test. |

I begge tilfælde vælger du, hvor længe certifikatet er gyldigt, i **Gyldigt i**: **30 dage**, **90 days**, **1 year**, **2 years** eller **3 years**. Standarden er 1 år.

## Upload en CSR { #upload-a-csr }

1. Opret en privat nøgle og en certifikatsigneringsanmodning (CSR) på det modtagende system:

    ```shell
    openssl req -new -newkey ec -pkeyopt ec_paramgen_curve:P-256 \
      -pkeyopt ec_param_enc:named_curve -nodes \
      -keyout my-system.key -out my-system.csr -subj "/CN=my-system"
    ```

    Serveren erstatter CSR'ens subject, så det navn, du angiver der, er uden betydning. Accepterede nøgler er ECDSA P-256, P-384 og P-521, RSA med 2048 bit eller mere samt Ed25519.

2. Vælg **Upload en CSR** i appen.
3. Klik på **Vælg fil**, og vælg `my-system.csr`, eller indsæt dens indhold.
4. Vælg **Gyldigt i**.
5. Klik på **Udsted certifikat**.
6. Klik på **Gem certifikat** og **Gem Scurid CA**.
7. Klik på **Færdig**.

Send certifikatet og `scurid-ca.pem` til ejeren af det modtagende system. Den private nøgle `my-system.key` bliver der.

## Generér en nøgle og et certifikat { #generate-a-key-and-certificate }

1. Vælg **Generér nøgle og certifikat**.
2. Vælg **Gyldigt i**.
3. Klik på **Udsted certifikat**.
4. Klik på **Gem certifikat**, **Gem privat nøgle** og **Gem Scurid CA**.
5. Klik på **Færdig**.

!!! warning
    Den private nøgle vises én gang. Scurid gemmer ingen kopi. Hvis du mister den, skal du udstede et nyt certifikat.

Overdrag de tre filer til ejeren af det modtagende system via en sikker kanal.

### Det skal det modtagende system bruge { #what-the-receiving-system-needs }

Skærmbilledet **Certifikat udstedt** viser det hele under **Opret forbindelse**:

| Element | Hvor du finder det |
|---|---|
| Adresse | **Adresse** på skærmbilledet og **Adresse til kundedata** i **Indstillinger > Generelt**. |
| Topic | **Emne** på skærmbilledet, for eksempel `scurid/v1/data/<organization>/#`. |
| Scurid CA-certifikat | `scurid-ca.pem`. Du kan også hente det i **Indstillinger > Generelt** i rækken **Scurid CA-certifikat**. |
| Klientcertifikat | Den `.crt`-fil, du gemte. |
| Privat nøgle | `my-system.key` fra CSR-trinnet eller den `.key`-fil, du gemte. |

Fortsæt med [Forbind en MQTT-klient](connect-client.md).

## Forny eller tilbagekald et certifikat { #renew-or-revoke-a-certificate }

Åbn abonnenten fra **Indstillinger > Generelt > Abonnenter**. Kortet **Certifikat** viser status for det aktuelle certifikat, for eksempel **Gyldigt til** en dato, **Udløber om** et antal dage, **Udløbet** eller **Intet certifikat**.

Sådan fornyer du:

1. Klik på **Forny**.
2. Upload en ny CSR, eller generér en ny nøgle, som da du udstedte det første certifikat.
3. Klik på **Udsted certifikat**.

Det tidligere certifikat bliver ved med at virke, indtil det udløber, så det modtagende system kan skifte til det nye uden nedetid.

Hvis du vil tilbagekalde, for eksempel efter at en privat nøgle er gået tabt, skal du forny certifikatet og vælge **Tilbagekald de nuværende certifikater nu**, inden du klikker på **Udsted certifikat**. Forbindelser, der bruger et tilbagekaldt certifikat, lukkes med det samme.

## Deaktivér eller slet en abonnent { #disable-or-delete-a-subscriber }

Åbn abonnenten fra **Indstillinger > Generelt > Abonnenter**.

| Handling | Virkning |
|---|---|
| **Deaktiver** | Abonnenten afbrydes med det samme og kan ikke forbinde. Dens certifikater forbliver gyldige. Poster bliver ved med at vente på den, op til [opbevaringsperioden](delivery-and-retention.md). Klik på **Aktivér** for at lade den forbinde igen. |
| **Slet** | Abonnenten og dens leveringsposition fjernes, og dens certifikater holder op med at virke. Dette kan ikke fortrydes. |

## Se også { #see-also }

- [Forbind en MQTT-klient](connect-client.md)
- [Levering og opbevaring](delivery-and-retention.md)
- [Overvåg dataflow](../monitor-data-flow.md)
