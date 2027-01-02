# Udgivelsesnoter { #release-notes }


## August 2025 { #august-2025 }

## Generelle ændringer { #general-changes }
* Forbedret pålidelighed ved upload og hentning af filer i ustabile scenarier eller med persistens slået fra.  
* Forbedringer af SSH-brugervenligheden.  
* Diverse fejlrettelser og stabilitetsforbedringer.  

### Scurid App { #scurid-app }
* Tilføjet konfigurationsmulighed for SSH-skriftstørrelse. 
* Rettet manglende filstier for den første fil i en uploadsekvens.

### Scurid Server { #scurid-server }
* Forbedret logning af upload og hentning af filer.
* Kontrol for tom filsti, som førte til ustabilitet på serveren.

### Scurid Edge Agent { #scurid-edge-agent }
* Løst problemer med delvise hentninger på ustabile netværk med persistens slået fra.  
* Rettet afbrydelse af upload efter genoprettelse af netværksforbindelsen.  

## Juli 2025 { #july-2025 }

## Generelle ændringer { #general-changes_1 }
* Forbedringer af mekanismerne til upload og hentning af filer på tværs af server og agenter.  
* Forbedringer af SSH-tunnelens stabilitet og autentificering.  
* Diverse fejlrettelser og stabilitetsforbedringer.  

### Scurid App { #scurid-app_1 }
* Rettet regression, hvor åbning af SSH-vinduet fik appen til at gå ned.  
* Rettet fejl, hvor opdateringsknappen var deaktiveret trods gyldige stier.  
* Rettet visningen af det samlede antal agenter.  
* Rettet fejl med rollers synlighed efter oprettelse.  
* Genskabt visningen af agentdetaljer på siden About.  

### Scurid Server { #scurid-server_1 }
* Forbedret filuploadproces.  
* Fjernet afhængigheden af GetAgentConfig i server-til-app-logikken.  

### Scurid Edge Agent { #scurid-edge-agent_1 }
* Rettet regression, hvor filhentning gav forkerte navne.  
* Implementeret midlertidig navngivning ved filhentning.  
* Sikret, at agentDownloadPath og userUploadPath håndteres korrekt pr. chunk.  
* Rettet fejl, der forhindrede start af SSH-tunnel ved login med brugernavn/adgangskode.  

Nye udgivelser offentliggøres fremover på siden [Scurid Downloads](https://scurid.com/downloads).

## Maj 2025 { #may-2025 }

## Generelle ændringer { #general-changes_2 }
* Forbedret pålidelighed af filoverførsel på tværs af agenter (rettelser af hentningssti, uploadsti og dublerede hentninger).  
* Tilføjet visning af agentens heartbeat og sidst set.  
* Diverse fejlrettelser og stabilitetsforbedringer.  

### Scurid App { #scurid-app_2 }
* Rettet forkerte data for sidst set på tværs af alle agenter.  
* Løst DLL-nedbrud på Windows, som fik uploads til at mislykkes.  
* Rettet fejl i tælleren for uploadstatus.  
* Undersøgelse og rettelser af højt hukommelsesforbrug på Windows.  

### Scurid Server { #scurid-server_2 }
* Forbedret fejlhåndtering i GetAgentConfig.  
* Udvidet logge for filhentning med agentnavn.  
* Tilføjet validering, der forhindrer ugyldige værdier i filstier.  

### Scurid Edge Agent { #scurid-edge-agent_2 }
* Rettet fejl med dublerede filhentninger.  
* Sikret, at agentDownloadPath og userUploadPath håndteres korrekt pr. chunk.  

Nye udgivelser offentliggøres fremover på siden [Scurid Downloads](https://scurid.com/downloads).

## April 2025 { #april-2025 }

## Generelle ændringer { #general-changes_3 }
* Introduceret filhåndtering på tværs af server og agent (upload, hentning, staging og persistens).  
* Introduceret sikker og sporbar filupload til agenter.  
* Tilføjet understøttelse af SSH-tunneling mellem app, server og Edge Agent (alfa).  
* Fjernet den forældede `scurid_config`-fil og omdefineret onboarding-processen.  
* Diverse fejlrettelser og stabilitetsforbedringer.  

### Scurid App { #scurid-app_3 }
* Tilføjet logning, når en bruger starter SSH.  
* Rettet visningen af ugyldige opdateringer.  
* Forbedret inputvalidering for server og port.  
* Forhindret API-kald, hvis obligatoriske felter er tomme under opsætning af upload.  

### Scurid Server { #scurid-server_3 }
* Forbedret håndtering af mekanismen til staging af filer.  
* Opdateringer modtages fra edge, når der opstår fejl under hentning.  
* Forbedringer af inputvalidering.  
* Håndtering af build-problemer i Codemagic.  

### Scurid Edge Agent { #scurid-edge-agent_3 }
* Tilføjet flag til uploadindstillinger for filhåndtering.  
* Udvidet hentningsmekanismen med automatisk oprettelse af mapper.  
* Korrekt fejlhåndtering, når automatisk oprettelse af mapper er slået fra.  
* Rettet fejlen "table not found" ved åbning af agentkortet.  
* Sikker udveksling af SSH-nøgler med serveren til autentificering.  

Nye udgivelser offentliggøres fremover på siden [Scurid Downloads](https://scurid.com/downloads).

## Juni 2024 { #june-2024 }

## Generelle ændringer { #general-changes_4 }
* Implementeret API til tilknytning mellem enheder og brugere.  
* Enhedsdata udstillet via nye API'er.  
* Diverse fejlrettelser og stabilitetsforbedringer.  

### Scurid App { #scurid-app_4 }
* UI-forbedring af fanen User Access.  
* Rettet fejl i logge, siden About og visningen af DB-loginoplysninger efter opgradering.  
* Forhindret API-kald uden et gyldigt token.  
* Rettet flere onboarding-fejl og problemer med håndtering af tilladelser.  

### Scurid Server { #scurid-server_4 }
* Rettet nedbrud ved onboarding, opgraderinger og dublerede invitationer.  
* Løst servernedbrud og fejlhåndtering ved tilladelsesfejl.  
* Fejlrettelser for rollers synlighed, opdatering af brugerroller og identitetssøgning med tags.  

### Scurid Edge Agent { #scurid-edge-agent_4 }
* Rettet fejl ved upload af data fra edge til databasen.  

Nye udgivelser offentliggøres fremover på siden [Scurid Downloads](https://scurid.com/downloads).

## April 2024 { #april-2024 }

## Generelle ændringer { #general-changes_5 }
* Arbejdet med intern eventing er påbegyndt.  
* Introduceret RBAC-API'er med oprettelse og tildeling af roller.   
* Diverse fejlrettelser og stabilitetsforbedringer.  

### Scurid App { #scurid-app_5 }
* Forbedret flow for brugerinvitationer med rolleoplysninger og krav om adgangssætning.  
* UI/UX-opdatering til at knytte brugere til enheder.  
* Forbedret versionshåndtering i widgetten til softwareopdatering.  
* Aktiveret selvbetjent kontoadministration via Stripe.  

### Scurid Server { #scurid-server_5 }
* Rettet flere panics under onboarding og installation (GetRoles, UpsertRole, RegisterAPI).  
* Tilføjet gRPC GetRoles og autorisationskontrol af API'er.  
* Udvidet TCP-API til signaturverificering.  
* Serveren sender nu agentnavnet til konfigurationen af hensyn til sporbarhed.  

### Scurid Edge Agent { #scurid-edge-agent_5 }
* Fejlrettelser i håndtering af enhedsidentiteter og TLS-forbindelser.  
* Understøttelse af brugerdefinerede agentnavne og device_user-tilknytning.

## 29. oktober 2023 { #october-29-2023 }

## Generelle ændringer { #general-changes_6 }
* Integrationer på tværs af IoT- og OT-platforme som Hawkbit og PTC ThingWorx til automatisering af identitets- og enheds-onboarding. 
* Automatiseret levering af Azure IoT-enhedscertifikater til IoT-enheder, der kører Edge Agent. 
* Forbedret onboarding-proces for brugere.
* Invitér nye brugere til din organisation.
* E-mailverificering og nulstilling af adgangskode.
* Dataindsamling og lagring i selvhostet CockroachDB.
* Fejlrettelser og ydelsesforbedringer.
* Indførelse af konsensusalgoritmen QBFT i Scurid SSI.
* Ydelsesovervågning *(i beta)*
* Nye udgivelser offentliggøres fremover på siden [Scurid Downloads](https://scurid.com/downloads).

### Scurid App { #scurid-app_6 }
* Brugere kan nu konfigurere agenter til at sende data til selvhostet CockroachDB.
* Mulighed for at ændre og forbedre agentnavnet.
* Opret brugerdefinerede datastrukturer til agenter ved at definere datastrukturen i JSON-format.
* Mulighed for at oprette brugerdefinerede DB-tabeller og tildele dem til agenter.
* Indbygget rapportering om signering og verificering af data på hver agent.
* Enkle prisniveauer, herunder et gratis udviklerniveau, tilgængelige ved tilmelding.
* Invitér nye brugere til din organisation via enkel brugeradministration.
* Widget til udgivelsesstyring, så du kan følge de nyeste udgivelser direkte fra appen.

### Scurid Server { #scurid-server_6 }
* Prometheus-integration til ydelsesovervågning
* Hastighedsbegrænsning på alle gRPC API-kald
* Region- og forbindelseshåndtering til CockroachDB
* Indbygget e-mailserver til invitation af nye brugere

### Scurid Edge Agent { #scurid-edge-agent_6 }
* Understøttelse af nye API'er til datastreaming.
* Indbygget signering og verificering af data for hver agent under dataindsamling.
* Ny config.ymal-fil på enheden, som holder styr på den agentkonfiguration, der er hentet fra serveren. 


## 11. december 2022 { #december-11-2022 }

## Generelle ændringer { #general-changes_7 }
* Understøttelse af mikrocontrollere, især STM32, med lanceringen af MicroScurid-C-biblioteket
* Integration med CockroachDB, som giver global low-code-lagring af IoT/IIoT-data
* Kommunikation mellem mikrocontroller og Scurid Server via protocol buffers
* Scurid backend omdøbt til Scurid Server
* Hver Scurid Server-installation genererer og administrerer sit eget servercertifikat

### Scurid App { #scurid-app_7 }
* Vælg og opret den ønskede region til datalagring
* Forenklet flow til oprettelse af database fra appen
* Forbedret onboarding-proces for brugere med valg af region til datalagring
* Tildel agenter til en region for datalagring

### Scurid Server { #scurid-server_7 }
* Tilføjet TCP-server til kommunikation med mikrocontrollere
* Flere nye interne API'er til undersystemer og håndtering af datastrømme
* Region- og forbindelseshåndtering til CockroachDB
* Oprettelse af databaser via CockroachDB
* Forespørgsler og batchhåndtering til datalagring

### MicroScurid-C { #microscurid-c }
* Opret distribueret identitet (DID)
* Registrering af identitet hos Scurid Server
* Opsætning af TLS-forbindelse til Scurid Server


## 15. august 2022 { #august-15-2022 }

## Generelle ændringer { #general-changes_8 }

### Scurid Platform App { #scurid-platform-app }
* Tilføjet helm-pakkehåndtering til administreret Scurid backend #SPA-220
* Tilføjet platforminternal-tjeneste til backend #SPA-188
* Opdateret udseende i Scurid Platform App #SPA-144
* Brugere kan tilføje og fjerne tags på identiteter #SPA-99
* Ny visning af logge for Scurid Platform App og identiteter

### Scurid Backend { #scurid-backend }
* Lognings-API'er #SPA-230
* Autentificering aktiveret på lognings-API'er #SPA-237
* Indbyggede signerede logge for kritiske identitetsoperationer #SPA-230
* SPA-243 Tilføjet licenskontrol

### Forbedringer { #enhancement }
* Fjernet knappen visit SPA-200
* DID omdøbt til Device Identity på identitetskortet #SPA-222
* Tekst i appen kan nu markeres #SPA-203
* Tilføjet indstilling til automatisk godkendelse af identiteter #SPA-191
* Stistrukturer bevares i processen efter verificering af identiteter #SPA-139
* Lagring af stier aktiveret for godkendte identiteter #SPA-118
* Opdateret klientkald i gRPC dart til Scurid Platform App #SPA-103
* Landesøgning aktiveret ved onboarding af nye brugere
* Sidemenuen kan nu foldes sammen #SPA-216

### Fejlrettelser { #bug-fixes }
* Ventende identiteter viser ikke agentversion #SPA-239
* Listen over identiteter relateret til en agent mangler #SPA-238
* For nogle identiteter mangler agentidentiteten #SPA-236
* Ventende identiteter viser ikke kontekst #SPA-234
* Kortet lukkes ikke efter godkendelse #SPA-233
* Fejlen Bad state : No Element #SPA-231
* Ren installation mislykkes, undersystemer kan ikke findes #SPA-214
* Et tag kan tildeles en identitet flere gange #SPA-180
* Scurid backend går ned, når staged-mappen er tom #SPA-179
* Inkonsistent fejl-popup #SPA-130
* Inkonsistent visning af stier #SPA-129



## 13. juni 2022 { #june-13-2022 }

## Generelle ændringer { #general-changes_9 }

### Scurid Platform App { #scurid-platform-app_1 }
* Forbedret UX med gitter- og tabelstruktur for Scurid Edge Agent og enhedsidentiteter
* Tilføjet oversigt over antal identiteter for hver agent #SPA-206
* Brugere kan nu referere til agentidentiteter med et alias #SPA-202

### Scurid Backend { #scurid-backend_1 }
* Letgenkendelige navne til agenter, når brugeren ikke har angivet et #SPA-209


## Fejlrettelser { #bug-fixes_1 }

### Scurid Platform App { #scurid-platform-app_2 }
* Forkert navn på Scurid App-binærfilen #SPA-212
* Rettet tom enhedskontekst SPA-210
* Rettet afkortning af Scurid Edge Agent-navnet ved ændring af vinduesstørrelse #SPA-201

### Scurid Backend { #scurid-backend_2 }
* Rettet fejl, hvor en ny installation ikke kunne finde undersystemet Settings #SPA-214
* Rettet manglende tidsstempel på agentidentiteten efter genverificering SPA-204