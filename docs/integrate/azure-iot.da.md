# Microsoft Azure IoT { #microsoft-azure-iot }

Lad Scurid udstede enhedscertifikater, som Azure Device Provisioning Service har tillid til.

## Sådan fungerer det { #how-it-works }

Azure Device Provisioning Service (DPS) kan tilmelde enheder, der præsenterer et X.509-certifikat signeret af et CA-certifikat, du har registreret i DPS. Med denne integration signerer Scurid Server et certifikat til hver enhed med den CA, og Edge Agent gemmer det på enheden.

1. En administrator uploader CA-certifikatet og dets private nøgle til Scurid Server. Det skal være det samme CA-certifikat, som er registreret i Azure DPS.
2. For hver agent angiver du certifikatets subject (common name, organisation og så videre) og aktiverer Azure.
3. Edge Agent opretter et 4096-bit RSA-nøglepar på enheden og en certifikatsigneringsanmodning (CSR) med det subject. Den private nøgle forlader ikke enheden.
4. Agenten sender CSR'en til Scurid Server. Serveren signerer den med den uploadede CA og returnerer enhedscertifikatet.
5. Agenten gemmer den private nøgle, CSR'en og certifikatet på enheden.

Enhedscertifikater er gyldige i et år fra det tidspunkt, de signeres. Når certifikatet på enheden ikke længere er gyldigt, opretter agenten et nyt nøglepar og en ny CSR og anmoder om et nyt certifikat.

## Før du begynder { #before-you-begin }

- En Azure IoT Hub Device Provisioning Service-instans.
- Et CA-certifikat, der er registreret og verificeret i DPS, samt dets private nøgle. Begge filer skal være PEM-kodede.
- En Scurid-administratorkonto. Kun administratorer kan gemme integrationsindstillinger.
- En [godkendt agent](../devices/approve-devices.md).

Den private nøgle kan være i et af disse PEM-formater:

| PEM-header | Nøgletype |
|---|---|
| `-----BEGIN RSA PRIVATE KEY-----` | RSA (PKCS #1) |
| `-----BEGIN PRIVATE KEY-----` | RSA eller ECDSA (PKCS #8) |
| `-----BEGIN EC PRIVATE KEY-----` | ECDSA (SEC 1) |

!!! warning
    Den private nøgle, du uploader, kan signere certifikater, som Azure DPS accepterer. Brug en CA, der er dedikeret til enhedscertifikater, ikke din organisations rod-CA.

## Upload CA-certifikatet og nøglen { #upload-the-ca-certificate-and-key }

1. Gå til **Settings > Integrations** i Scurid App.
2. Klik på **Configure** på kortet **Microsoft Azure**.
3. Klik på **Upload CA Certificate** under **Azure certificate**, og vælg CA-certifikatfilen.
4. Klik på **Upload Private Key** under **Private Key**, og vælg filen med den private nøgle.

Filvælgeren accepterer `.pem`-, `.cer`-, `.crt`- og `.key`-filer. Hver fil gemmes, så snart du vælger den. Der er ikke noget separat gemmetrin.

Klik på redigeringsikonet ved siden af en fil for at erstatte den. Klik på sletteikonet for at fjerne den.

## Aktivér Azure for en agent { #enable-azure-for-an-agent }

!!! note "Kladde"
    Dette afsnit er ved at blive skrevet.

## Verificér { #verify }

Åbn mappen `azuredevicecerts` i agentens store-mappe på enheden (`-store`, som standard `./store`). Den indeholder:

| Fil | Indhold |
|---|---|
| `privatekey.pem` | Enhedens private nøgle |
| `csr.pem` | Certifikatsigneringsanmodningen |
| `cert.pem` | Enhedscertifikatet signeret af din CA |

Kontrollér, at certifikatet er udstedt af din CA:

```shell
openssl x509 -in store/azuredevicecerts/cert.pem -noout -subject -issuer -dates
```

Udstederen er subject i det CA-certifikat, du uploadede. Din Azure IoT-enhedsklient kan nu bruge `cert.pem` og `privatekey.pem` til at provisionere enheden gennem DPS.
