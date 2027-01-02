# Serverens konfigurationsfil { #server-configuration-file }

Reference til serverens `config.yaml`.

Scurid Server læser denne fil én gang, ved opstart. Den har to sektioner: `ServerCert` beskriver det TLS-certifikat, serveren anmoder om til sig selv, og `Monitoring` angiver, hvor metrikker udstilles.

Serveren leder efter filen i `config/config.yaml`, relativt til sin arbejdsmappe. Hvis du vil bruge en anden sti, skal du starte serveren med flaget `-serverconfig`:

```shell
./<binary name> -serverconfig /etc/scurid/config.yaml
```

Serveren starter ikke, hvis filen mangler, eller et påkrævet felt er tomt. Genstart serveren, når du har ændret filen.

Alle andre serverindstillinger er [kommandolinjeflag](../server/flags.md) eller angives i Scurid App.

## ServerCert { #servercert }

Ved opstart opretter serveren en privat nøgle og anmoder om et TLS-certifikat fra Scurid SSI-tjenesten med værdierne i denne sektion. Det samme certifikat sikrer alle serverens TLS-listenere: gRPC og MQTT på port 443, MQTT på 8883, TCP-endpointet på 8888 og den valgfri RTSPS-listener. Se [Porte](ports.md).

| Felt | Påkrævet | Beskrivelse |
|---|---|---|
| `CommonName` | Ja | Certifikatets common name. Brug serverens DNS-navn, for eksempel `scurid.example.com`. |
| `Country` | Ja | Landekode på to bogstaver, for eksempel `DK`. |
| `Province` | Ja | Stat eller provins. |
| `Locality` | Ja | By. |
| `Organization` | Ja | Navnet på din organisation. |
| `OrganizationalUnit` | Ja | Team eller afdeling. |
| `EmailAddress` | Ja | Kontakt-e-mailadresse. |
| `LifetimeDays` | Ja | Antal dage, certifikatet er gyldigt. Brug en værdi fra 30 dage til 10 år. |
| `SubjectAlternativeNames` | Ja | Liste over DNS-navne, certifikatet er gyldigt for. Medtag alle værtsnavne, som agenter, appen og andre klienter bruger til at nå serveren. Wildcards såsom `*.example.com` er tilladt. Angiv ikke IP-adresser her. |
| `IPAddresses` | Nej | Liste over IPv4- eller IPv6-adresser, certifikatet er gyldigt for. Angiv den, når klienter forbinder til serveren via IP-adresse. |
| `CertStorageDirectory` | Ja | Den mappe, hvor serveren gemmer certifikatet (`server-ca-cert.pem`) og dets private nøgle (`server-key.pem`). Oprettes, hvis den ikke findes. |

Klienter verificerer servercertifikatet mod det værtsnavn eller den IP-adresse, de forbinder til. En agent, der er startet med `-spaaddr scurid.example.com:443`, forbinder kun, hvis `scurid.example.com` står i `SubjectAlternativeNames`. En agent, der er startet med `-spaaddr 10.10.0.3:443`, forbinder kun, hvis `10.10.0.3` står i `IPAddresses`.

**Fornyelse**

- Serveren opbevarer certifikatet i `CertStorageDirectory` og genbruger det efter en genstart, så længe det er gyldigt.
- Serveren kontrollerer certifikatet hver 6. time og anmoder om et nyt, når der er mindre end 7 dages gyldighed tilbage. Listenerne tager det nye certifikat i brug uden genstart.
- Hvis du tilføjer eller ændrer `IPAddresses`, anmoder serveren om et nyt certifikat ved næste start.
- En ændring af et hvilket som helst andet felt træder i kraft, næste gang certifikatet fornyes. Hvis den skal træde i kraft nu, skal du stoppe serveren, slette `server-ca-cert.pem` og `server-key.pem` fra `CertStorageDirectory` og starte serveren igen.

Sådan ser du, hvilke navne og adresser det aktuelle certifikat dækker:

```shell
openssl x509 -in certs/server-ca-cert.pem -noout -ext subjectAltName
```

## Monitoring { #monitoring }

Når flaget `-monitor` er `true` (standarden), udstiller serveren Prometheus-metrikker over HTTP på `/metrics` på denne adresse. Se [Servermetrikker](../monitoring.md).

| Felt | Påkrævet | Beskrivelse |
|---|---|---|
| `Port` | Ja | Metrik-endpointets port. Eksemplet bruger `8081`. |
| `Address` | Ja | Den adresse, metrik-endpointet lytter på. Med `localhost` kan metrikkerne kun nås fra serverværten. |

Metrik-endpointet har ingen autentificering og ingen TLS. Hvis Prometheus kører på en anden vært, skal du sætte `Address` til en adresse på et privat netværk og begrænse adgangen med din firewall.

## Eksempel { #example }

```yaml
ServerCert:
  CommonName: scurid.example.com
  Country: DK
  Province: Copenhagen
  Locality: Copenhagen
  Organization: Example ApS
  OrganizationalUnit: Operations
  EmailAddress: admin@example.com
  LifetimeDays: 90
  SubjectAlternativeNames:
    - "scurid.example.com"
  # Optional: IP addresses that clients use to reach the server.
  # IPAddresses:
  #   - "10.10.0.3"
  CertStorageDirectory: certs
Monitoring:
  Port: 8081
  Address: localhost
```
