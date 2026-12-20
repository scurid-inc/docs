Denne side beskriver, hvordan Scurid integrerer med, udvider og understøtter den indbyggede autentificerings- og autorisationsmekanisme i PTC's ThingWorx, en IIoT-platform.

Det er ligetil at integrere Scurids distribuerede digitale identitet med ThingWorx. Det kræver hverken import af eksterne plugins eller udvikling af nogen form for udvidelse til ThingWorx.

!!! tip "Ingen udskiftning"
    Scurids integration fjerner og erstatter ikke ThingWorx' standardfunktionalitet, men lægger sig som et sikkerhedslag oven på den eksisterende mekanisme for digital identitet i ThingWorx.

## De vigtigste fordele { #key-highlights }
* Reducér drastisk den tid, det tager at onboarde nye enheder. 
* Sikkert med minimal manuel indsats og få konfigurationskrav.
* Reducerer/fjerner angrebsvektoren "man-in-the-middle".
* Fjerner brugen af faste loginoplysninger, hvis du bygger en egen mekanisme (f.eks. `bash`-scripts) til at distribuere Application Key til edge-enhederne. 
* Fjerner det manuelle arbejde, der skal til for at levere ThingWorx' primære autentificeringsmekanisme, [Application Key](https://support.ptc.com/help/thingworx/platform/r9/en/index.html#page/ThingWorx/Help/Composer/Security/ApplicationKeys/ApplicationKeys.html), til edge-enhederne.
* Scurid opretter/tildeler ikke adgangsrettigheder/tilladelser i ThingWorx, så du har fuld kontrol over, hvilke adgangsrettigheder disse nye brugere og applikationsnøgler får.
* Al kommunikation foregår over TLS.


## Omfang og anvendelse { #scope-and-use } 

Denne integration er til brugere, der:

* Allerede har eller planlægger at udrulle ThingWorx IIoT Platform.
* Bruger ThingWorx' Edge SDK, f.eks. `ThingWorx Edge Java SDK` , `ThingWorx Edge C SDK` osv., til at forbinde til og indsamle data fra IoT-edge-enheder. Integrationen understøtter også egne connectorer, f.eks. en REST-baseret connector skrevet i `Python` osv. 
* Opretter og leverer ThingWorx-baserede `Application Keys` til IoT-edge-enhederne for at identificere og autentificere enheder over for ThingWorx Server.

## Forudsætninger { #pre-requisites }

* Hav en kørende ThingWorx Server, og hav følgende klar:
  * Oplysninger om ThingWorx Server og port, f.eks. `https://localhost:443/Thingworx`
  * En oprettet `Application Key` i ThingWorx med tilstrækkelige rettigheder til at oprette følgende entiteter i ThingWorx
    * [Things](https://support.ptc.com/help/thingworx/platform/r9/en/index.html#page/ThingWorx/Help/Composer/Things/Things.html)
    * [User](https://support.ptc.com/help/thingworx/platform/r9/en/index.html#page/ThingWorx/Help/Composer/Security/Users/Users.html)
    * [Application Key](https://support.ptc.com/help/thingworx/platform/r9/en/index.html#page/ThingWorx/Help/Composer/Security/ApplicationKeys/ApplicationKeys.html)
* Hav gennemført installation og onboarding af Scurid, se vejledningen [Hurtig start](../quickstart/quickstart-on-premise.md)

## Aktivér ThingWorx med Scurids digitale identitet { #enabling-thingworx-with-scurids-digital-identity }

### Trin 1: Konfigurér ThingWorx-serveroplysninger i Scurid { #step-1-configure-thingworx-server-information-in-scurid } 
Angiv serveradresse med port samt Application Key i din lokalt installerede Scurid App. Med disse opretter Scurid en REST API-forbindelse for at oprette User og Application Key, når en ny enhedsidentitet godkendes i Scurid.

### Trin 2: Installér og kør Scurid Edge Agent { #step-2-install-and-run-scurid-edge-agent } 
Scurid Edge Agent er en lille klient, der er designet til at fungere på en række forskellige edge-platforme. Kør Scurid Edge Agent, og peg den mod din Scurid Server.

```shell
$ ./scuridedgeagent-linux-arm7 -spaaddr <scuridServerAddress>:443
```

Åbn derefter agenten i Scurid App, og slå ThingWorx til på dens fane **Integrations**.

!!! note
    Tidligere agentversioner aktiverede ThingWorx med flaget `-twxreg`. Det flag er fjernet. ThingWorx aktiveres nu pr. agent fra appen.

Scurid Edge Agent udfører følgende automatiserede opgaver

   1. Opretter en ny wallet til digital identitet på enheden 
   2. Opretter en ny distribueret digital identitet
   3. Krypterer og gemmer sin private nøgle på enheden 
   4. Indsamler den nødvendige enhedskontekst, som består af forskellige slags hardwareoplysninger, f.eks.
      1. Oplysninger om OS og RAM
      2. MAC-adresser osv. 
      3. Denne enhedskontekst pakkes sammen med den offentlige nøgle, der blev oprettet i trin 2, og sendes til Scurid App. Den kan ses under `Home > Agents > Pending` ![se](../img/pendingagent_twx.png)
        a. Klik på den ventende identitet for at se Public ID, ![se](../img/pendingagent_publicid_twx.png)  
        b. Skift til `Device Context` for at se hardwareoplysninger ![se](../img/pendingagent_dc_twx.png)
      4. Scurid Edge Agent venter på brugerens godkendelse i Scurid App
   5. For at godkende en agents identitet skal du gå til `Home > Agents > Pending > Click on the Pending Agent > Click Approve` ![se](../img/approvedagent_twx.png). 

      Når agentens/enhedens identitet godkendes, udløses følgende automatiserede hændelser:

      * Registrering af en identitet i Scurid udløser en transaktion på den Scurid-hostede distribuerede ledger under Scurid SSI Service.
      * Generering af godkendelsessignaturen ved at signere anmodningen fra Scurid Edge Agent, dens enhedskontekst og tidsstempler
      * Derefter sender Scurid Server en anmodning til ThingWorx om at:
        * Oprette en ny User ud fra Scurid Edge Agents offentlige nøgle/Public ID ![se](../img/twx-usercreation.png)
        * Oprette en ny Application Key, der refererer til brugeren fra forrige trin ![se](../img/applicationkey_twx.png)
   6. Godkendelsesnøgle fra `Parent identity`, som tilhører dig, fra da du installerede Scurid-stakken – den oprettes automatisk 
   7. Agentens egen identitet og visse andre kontekstoplysninger som godkendelsesdato osv. 

### Trin 3: Få adgang til ThingWorx Application Key på edge-enheden { #step-3-access-thingworx-application-key-on-the-edge } 

Til sidst pakker Scurid Server `Approval Signature` og ThingWorx' `Application Key` og sender dem til den Scurid Edge Agent, der kører på din IoT-edge-enhed. Dermed er onboardingen af enhedens digitale identitet gennemført, og ThingWorx' `Application Key` er overført til enheden, klar til brug for den ThingWorx Edge SDK-software, der kører på enheden.
    