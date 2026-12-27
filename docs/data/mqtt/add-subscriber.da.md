# Tilføj en abonnent { #add-a-subscriber }

!!! warning "Beta"
    Tilgængelig i betabuilds af v26.1.3. Detaljer kan ændre sig inden den generelle udgivelse.

Opret en abonnent for hvert system, der skal modtage enhedsdata, og udsted et klientcertifikat til den. Til sidst har du de filer og indstillinger, som systemet skal bruge for at forbinde.

## Før du begynder { #before-you-begin }

- Du er logget ind i Scurid App som administrator. Andre brugere ser ikke disse indstillinger.
- Mindst én godkendt agent har **MQTT** som datadestination. Se [Vælg hvor enhedsdata sendes hen](../storage-destinations.md).
- **Settings > General** viser rækken **Customer data address**. Hvis ikke, tilbyder serveren ikke MQTT-levering.

En abonnent modtager data fra agenter i én organisation. Hvis agenter fra flere organisationer skal leveres til samme system, skal du oprette én abonnent pr. organisation.

## Opret abonnenten { #create-the-subscriber }

1. Åbn **Settings > General**.
2. Klik på **Manage** i rækken **Subscribers**. ![Subscribers row in General settings](../../img/v26-1-3/settings-data-subscribers-dark.png#only-dark) ![Subscribers row in General settings](../../img/v26-1-3/settings-data-subscribers-light.png#only-light)
3. Klik på **Add subscriber**. ![Subscribers list](../../img/v26-1-3/subscribers-list-dark.png#only-dark) ![Subscribers list](../../img/v26-1-3/subscribers-list-light.png#only-light)
4. Indtast et **Name** på op til 100 tegn, for eksempel navnet på det modtagende system.
5. Vælg **Organisation**. Listen indeholder de organisationer, der har MQTT-agenter. Vælg **No organisation** for agenter, der ikke tilhører nogen.
6. Vælg under **Agents** alle de agenter, hvis data abonnenten skal modtage.
7. Vælg **Message format**.
8. Klik på **Continue**.

Appen opretter abonnenten og åbner trinnet **Client certificate**.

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
| **Upload a CSR** (anbefales) | På det modtagende system. Den forlader det aldrig. | Systemets ejer kan oprette en certifikatsigneringsanmodning. |
| **Generate key and certificate** | På Scurid Server. Du henter den én gang. | Du har brug for et fungerende certifikat med det samme, for eksempel til en test. |

I begge tilfælde vælger du, hvor længe certifikatet er gyldigt, i **Valid for**: **30 days**, **90 days**, **1 year**, **2 years** eller **3 years**. Standarden er 1 år.

## Upload en CSR { #upload-a-csr }

1. Opret en privat nøgle og en certifikatsigneringsanmodning (CSR) på det modtagende system:

    ```shell
    openssl req -new -newkey ec -pkeyopt ec_paramgen_curve:P-256 \
      -pkeyopt ec_param_enc:named_curve -nodes \
      -keyout my-system.key -out my-system.csr -subj "/CN=my-system"
    ```

    Serveren erstatter CSR'ens subject, så det navn, du angiver der, er uden betydning. Accepterede nøgler er ECDSA P-256, P-384 og P-521, RSA med 2048 bit eller mere samt Ed25519.

2. Vælg **Upload a CSR** i appen.
3. Klik på **Choose file**, og vælg `my-system.csr`, eller indsæt dens indhold.
4. Vælg **Valid for**.
5. Klik på **Issue certificate**.
6. Klik på **Save certificate** og **Save Scurid CA**.
7. Klik på **Done**.

Send certifikatet og `scurid-ca.pem` til ejeren af det modtagende system. Den private nøgle `my-system.key` bliver der.

## Generér en nøgle og et certifikat { #generate-a-key-and-certificate }

1. Vælg **Generate key and certificate**.
2. Vælg **Valid for**.
3. Klik på **Issue certificate**.
4. Klik på **Save certificate**, **Save private key** og **Save Scurid CA**.
5. Klik på **Done**.

!!! warning
    Den private nøgle vises én gang. Scurid gemmer ingen kopi. Hvis du mister den, skal du udstede et nyt certifikat.

Overdrag de tre filer til ejeren af det modtagende system via en sikker kanal.

### Det skal det modtagende system bruge { #what-the-receiving-system-needs }

Skærmbilledet **Certificate issued** viser det hele under **Connect**:

| Element | Hvor du finder det |
|---|---|
| Adresse | **Address** på skærmbilledet og **Customer data address** i **Settings > General**. |
| Topic | **Topic** på skærmbilledet, for eksempel `scurid/v1/data/<organization>/#`. |
| Scurid CA-certifikat | `scurid-ca.pem`. Du kan også hente det i **Settings > General** i rækken **Scurid CA certificate**. |
| Klientcertifikat | Den `.crt`-fil, du gemte. |
| Privat nøgle | `my-system.key` fra CSR-trinnet eller den `.key`-fil, du gemte. |

Fortsæt med [Forbind en MQTT-klient](connect-client.md).

## Forny eller tilbagekald et certifikat { #renew-or-revoke-a-certificate }

Åbn abonnenten fra **Settings > General > Subscribers**. Kortet **Certificate** viser status for det aktuelle certifikat, for eksempel **Valid until** en dato, **Expires in** et antal dage, **Expired** eller **No certificate**.

Sådan fornyer du:

1. Klik på **Renew**.
2. Upload en ny CSR, eller generér en ny nøgle, som da du udstedte det første certifikat.
3. Klik på **Issue certificate**.

Det tidligere certifikat bliver ved med at virke, indtil det udløber, så det modtagende system kan skifte til det nye uden nedetid.

Hvis du vil tilbagekalde, for eksempel efter at en privat nøgle er gået tabt, skal du forny certifikatet og vælge **Revoke the current certificates now**, inden du klikker på **Issue certificate**. Forbindelser, der bruger et tilbagekaldt certifikat, lukkes med det samme.

## Deaktivér eller slet en abonnent { #disable-or-delete-a-subscriber }

Åbn abonnenten fra **Settings > General > Subscribers**.

| Handling | Virkning |
|---|---|
| **Disable** | Abonnenten afbrydes med det samme og kan ikke forbinde. Dens certifikater forbliver gyldige. Poster bliver ved med at vente på den, op til [opbevaringsperioden](delivery-and-retention.md). Klik på **Enable** for at lade den forbinde igen. |
| **Delete** | Abonnenten og dens leveringsposition fjernes, og dens certifikater holder op med at virke. Dette kan ikke fortrydes. |

## Se også { #see-also }

- [Forbind en MQTT-klient](connect-client.md)
- [Levering og opbevaring](delivery-and-retention.md)
- [Overvåg dataflow](../monitor-data-flow.md)
