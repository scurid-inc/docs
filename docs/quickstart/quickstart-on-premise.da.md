# Hurtig start – on-premise { #quickstart-on-premise }

## Oversigt { #overview }
Denne side gennemgår, hvordan du kommer i gang med Scurid Platform som on-premise-installation.

!!! info
   
      Scurid-platformen består af tre hovedkomponenter:

      1. Scurid [Edge Agent](https://www.scurid.com/products/edge-agent) og [MicroScurid-C SDK](https://www.scurid.com/products/micro-scurid-c)
      2. Scurid [Server](https://www.scurid.com/products/server)
      3. Desktop-[App](https://www.scurid.com/products/app)   


??? tip "Interesseret i en administreret installation?"

    Hvis du er interesseret i en administreret installation, kan du oprette din anmodning her [Support](https://scurid.atlassian.net/servicedesk/customer/portal/){ .md-button }


### Downloads { #downloads }

Gå til [Getting Started](https://www.scurid.com/get-started) for at hente den nyeste version af Scurids softwarekomponenter.

??? info "Serviceaftale"

    Ved at hente Scurid-software accepterer du [serviceaftalen](https://www.scurid.com/service-agreement)

#### Hent Scurid Edge Agent { #download-scurid-edge-agent }

Der findes builds til en række hardware- og OS-platforme. Hent det build, der passer til din platform. Se downloadsiden for de senest understøttede platforme.

#### Hent Scurid App { #download-scurid-app }

Der findes builds til platformene `linux`, `macos` og `windows`. Hent det build, der passer til din platform.

#### Hent Scurid Server { #download-scurid-server }
Hent det build, der passer til din platform, fra downloadsiden. Der findes builds til platformene `linux`, `macos` og `windows`.

1. Opret en config-mappe, og opret i den en config.yaml-fil med følgende indhold
    ```yaml
    ServerCert:
     CommonName: example.com # domain name of the server
     Country: DK # country
     Province: Copenhagen # city
     Locality: Copenhagen # city
     Organization: Example ApS # name of the organization
     OrganizationalUnit: Software Team # name of the team
     EmailAddress: info@example.com # email address
     LifetimeDays: 90 # number of days the certificate is valid
     SubjectAlternativeNames:
        - "*.yourcompany.com" # Wildcard domain
     CertStorageDirectory: certs
    Monitoring:
     Port: 8081 # default, used by prometheus
     Address: localhost # default, used by prometheus
    ```
2. Åbn en terminal, og kør den hentede binære Server-fil. Sørg for, at terminalen ikke lukkes
    ```shell
    ./<binary name> -serverconfig config/config.yaml
    ```
=== "linux"
    ```shell
    ./<binary name-linux> -serverconfig config/config.yaml
    ``` 
=== "macos"
    ```shell
    ./<binary name-darwin> -serverconfig config/config.yaml
    ```

=== "windows"
    ```shell
    .\<binary name-windows> -serverconfig config/config.yaml
    ```

## Trin 2 : Start Scurid Server og App { #step-2-launching-scurid-server-and-app }
I dette trin opsættes serveren og visse konfigurationer, der er nødvendige for at gennemføre onboardingen af brugeren.

1. Start Scurid App ![Start](../img/v23-0-2/scurid-launch.png)  
2. Vælg Create a new instance, indtast din gyldige e-mailadresse, og acceptér servicevilkårene for at tilmelde dig ![Opret ny instans](../img/v23-0-2/create-new-instance.png)
3. Efter trinnet ovenfor får du tilsendt en e-mail med en kode til at bekræfte din e-mailadresse
4. Vælg på næste skærm den prisplan, der passer bedst til dit behov. Scurid tilbyder en gratis plan til ikke-produktionsbrug.
5. Vælg On-Premise, og udfyld serveradresse, port og den lagringsmappe, hvor Scurid Server skal gemme sine data ![Serverkonfiguration](../img/v23-0-2/on-premise-server-details.png)
6. Vælg User type, og klik på next ![Brugertype](../img/v23-0-2/select-user-type.png)
7. Vælg dit land, ![land](../img/v23-0-2/select-country.png)
8. Indtast dit navn, og klik på next ![navn](../img/v23-0-2/first-last-name.png)
9. Indtast den kode, du har fået tilsendt på e-mail, og klik på next ![kode](../img/v23-0-2/verify-code.png)
10. Opret en master passphrase på 13 tegn, og klik på next ![passphrase](../img/v23-0-2/master-passphrase.png)
11. Vi tilbyder indbygget understøttelse af CockroachDB's Managed Serverless (perfekt til PoC'er og begynderprojekter), eller du kan tilslutte din egen CockroachDB-instans. Du kan også springe dette trin over og konfigurere det senere. ![cockroachdb](../img/v23-0-2/db-setup.png)


Det var det. Du er nu klar til at udrulle agenter og begynde at oprette nye identiteter med dem.


## Trin 3 : Udrul Scurid Edge Agent på din IoT-hardware { #step-3-deploying-scurid-edge-agent-on-your-iot-hardware }

Agenten er en enkelt binær fil, som nemt kan konfigureres til at køre som en tjeneste på den ønskede platform. Den er fuldt selvstændig og kræver ingen yderligere komponenter.

Hvis du henter agenten for første gang på `linux` eller en beslægtet platform, kan det være nødvendigt at gøre den binære fil eksekverbar med 

Eksempel : 
```shell
sudo chmod +x scuridedgeagent-linux-arm7 
```

Kør den binære fil, og sørg for, at terminalen ikke lukkes, hvis agenten ikke er konfigureret til at køre som en tjeneste.

Eksempel :
```shell
./scuridedgeagent-linux-xxx -spaaddr 192.168.1.232:443 -syncrate 30s
```
