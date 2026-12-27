---
hide:
  - navigation
  - toc
---

<div class="sg" markdown>

# Send filer til mange agenter { #send-files-to-many-agents }

Overfør en lokal mappe til flere agenter i ét trin.

1. **Åbn Filoverførsel.** Gå til **Data > Filoverførsel** i appen.
2. **Vælg mappen.** Klik på **Gennemse** ved siden af **Filplacering**, og vælg den mappe, der skal sendes. Du kan også skrive stien.
3. **Angiv hentningsstien.** Angiv i **Downloadsti på agenten** den sti på enheden, hvor agenten gemmer filerne.
4. **Indstil kontakterne.** Indstil **Automatisk oprettelse af sti** og **Bevar filer**. Begge er slået fra som standard.
5. **Vælg agenterne.** Markér under **Vælg agenter til masseoverførsel:** afkrydsningsfeltet for hver agent, der skal modtage filerne.
6. **Start overførslen.** Klik på **Start masseoverførsel af filer**. Et **Upload sat i kø**-kort vises med en nedtælling på 3 sekunder, og derefter uploader appen mappen.
7. **Læs resultatet.** Når overførslen er afsluttet, viser en dialogboks **Overførsel fuldført** eller **Overførsel afsluttet med fejl**. Klik på **OK**.

</div>
<script type="application/json" class="sg-data">
{"phone": false, "screens": [
  {"nav": "File Transfer", "title": "Filoverførsel", "body": [
    {"t": "field", "placeholder": "Filplacering"},
    {"t": "field", "placeholder": "Downloadsti på agenten"},
    {"t": "switch", "label": "Automatisk oprettelse af sti", "on": false},
    {"t": "switch", "label": "Bevar filer", "on": false}]},
  {"nav": "File Transfer", "title": "Filoverførsel", "body": [
    {"t": "field", "placeholder": "Filplacering"},
    {"t": "buttons", "items": [{"label": "Gennemse", "hl": true}]},
    {"t": "field", "placeholder": "Downloadsti på agenten"}]},
  {"nav": "File Transfer", "title": "Filoverførsel", "body": [
    {"t": "field", "label": "Filplacering", "value": "/home/operator/packages"},
    {"t": "field", "label": "Downloadsti på agenten", "value": "/opt/scurid/packages", "hl": true},
    {"t": "switch", "label": "Automatisk oprettelse af sti", "on": false},
    {"t": "switch", "label": "Bevar filer", "on": false}]},
  {"nav": "File Transfer", "title": "Filoverførsel", "body": [
    {"t": "field", "label": "Filplacering", "value": "/home/operator/packages"},
    {"t": "field", "label": "Downloadsti på agenten", "value": "/opt/scurid/packages"},
    {"t": "switch", "label": "Automatisk oprettelse af sti", "on": true, "hl": true},
    {"t": "switch", "label": "Bevar filer", "on": false}]},
  {"nav": "File Transfer", "title": "Filoverførsel", "body": [
    {"t": "text", "text": "Vælg agenter til masseoverførsel:"},
    {"t": "field", "placeholder": "Søg efter agent via DID eller navn"},
    {"t": "check", "label": "Line 01 Rover", "on": true, "hl": true},
    {"t": "check", "label": "Inspection arm", "on": true},
    {"t": "check", "label": "Ground station", "on": false}]},
  {"nav": "File Transfer", "title": "Filoverførsel", "body": [
    {"t": "text", "text": "Vælg agenter til masseoverførsel:"},
    {"t": "check", "label": "Line 01 Rover", "on": true},
    {"t": "check", "label": "Inspection arm", "on": true},
    {"t": "check", "label": "Ground station", "on": false},
    {"t": "buttons", "items": [{"label": "Start masseoverførsel af filer", "primary": true, "hl": true}]}]},
  {"nav": "File Transfer", "title": "Filoverførsel", "body": [
    {"t": "text", "text": "Vælg agenter til masseoverførsel:"},
    {"t": "check", "label": "Line 01 Rover", "on": true},
    {"t": "check", "label": "Inspection arm", "on": true},
    {"t": "check", "label": "Ground station", "on": false}],
   "dialog": {"title": "Overførsel fuldført", "body": [
     {"t": "text", "text": "Filerne blev uploadet til 2 agent(er)."}],
    "actions": [{"label": "OK", "hl": true}]}}
]}
</script>

Hver valgt agent henter de samme filer til den samme sti på sin enhed.

Se [Filhåndtering](../app/file_management.md), hvis du vil sende filer til en enkelt agent eller lære, hvordan filsynkronisering fungerer.

## Før du begynder { #before-you-begin }

- Filerne ligger i én mappe på den computer, der kører Scurid App.
- Mappen indeholder kun filer. En mappe med undermapper afvises. Hvis du vil sende undermapper, skal du først komprimere dem til et arkiv.
- Mappen indeholder mindst én fil, der ikke er tom.
- Du kender stien på enhederne, hvor filerne skal placeres.

!!! warning "Overførslen ændrer hver agents filindstillinger"
    Den hentningssti samt de indstillinger for **Automatisk oprettelse af sti** og **Bevar filer**, du vælger her, erstatter de filindstillinger, der er gemt for alle de agenter, du vælger.

## Vælg mappe og hentningssti { #choose-the-folder-and-download-path }

Trinnene står i guiden øverst på denne side.

Begge felter er obligatoriske.

## Automatisk oprettelse af sti og filpersistens { #automatic-path-creation-and-file-persistence }

To kontakter styrer, hvordan agenterne håndterer filerne. Begge er slået fra som standard.

| Kontakt | Når den er slået til | Når den er slået fra |
|---|---|---|
| **Automatisk oprettelse af sti** | Agenten opretter hentningsstien, hvis den ikke findes. | Hentningsstien skal allerede findes på enheden. |
| **Bevar filer** | Filerne bliver på serveren, og agenten holder hentningsstien synkroniseret med dem. Hvis en fil slettes på enheden, henter agenten den igen. | Agenten henter hver fil én gang. Serveren sletter filen efter en vellykket hentning. |

Slå **Bevar filer** til for enheder på ustabile netværk.

## Vælg agenter { #select-agents }

Trinnene står i guiden øverst på denne side.

Skriv et navn eller en DID i **Søg efter agent via DID eller navn** for at indsnævre listen under **Vælg agenter til masseoverførsel:**.

Hver række viser agentens navn, dens DID, hvornår den blev godkendt, og dens **Nuværende downloadsti på agenten**. De senest godkendte agenter står øverst.

## Følg overførslen { #follow-the-transfer }

Trinnene står i guiden øverst på denne side.

Når du har klikket på **Start masseoverførsel af filer**, vises et **Upload sat i kø**-kort med en nedtælling på 3 sekunder. Det viser antallet af enheder og **Datamængde pr. enhed**, som er mappens samlede størrelse.

Klik på **Annuller** på kortet for at stoppe, før noget bliver sendt.

Efter nedtællingen uploader appen mappen for én agent ad gangen. Formularen er låst, indtil den sidste upload er afsluttet.

Når overførslen er afsluttet, ser du en af disse dialogbokse:

| Dialogboks | Betydning |
|---|---|
| **Overførsel fuldført** | Filerne blev uploadet for alle valgte agenter. |
| **Overførsel afsluttet med fejl** | Mindst én agent fejlede. Dialogboksen viser, hvor mange agenter der lykkedes, hvor mange der fejlede, og den første fejl. |

Hver mislykket upload skrives også til appens log med agentens DID og fejlen. Gå til **Logge > App** for at læse den.

Dialogboksen rapporterer uploaden fra appen til serveren. Hver agent henter filerne bagefter, næste gang den synkroniserer med serveren.

## Fejlfinding { #troubleshooting }

| Meddelelse | Hvad du skal gøre |
|---|---|
| **Ingen agenter valgt** | Vælg mindst én agent. |
| **Manglende oplysninger** | Udfyld både **Filplacering** og **Downloadsti på agenten**. |
| **Undermapper understøttes ikke** | Vælg en mappe, der kun indeholder filer, eller komprimér undermapperne til et arkiv. |
| **Ingen filer fundet** | Mappen er tom, eller alle dens filer er tomme. |
| **Filerne kunne ikke læses** | Kontrollér, at stien i **Filplacering** findes, og at du kan læse den. |
| **Ugyldigt valg** | Du har valgt en fil. Vælg en mappe. |
