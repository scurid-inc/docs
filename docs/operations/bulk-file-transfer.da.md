# Send filer til mange agenter { #send-files-to-many-agents }

Overfør en lokal mappe til flere agenter i ét trin. Hver valgt agent henter de samme filer til den samme sti på sin enhed.

Se [Filhåndtering](../app/file_management.md), hvis du vil sende filer til en enkelt agent eller lære, hvordan filsynkronisering fungerer.

## Før du begynder { #before-you-begin }

- Filerne ligger i én mappe på den computer, der kører Scurid App.
- Mappen indeholder kun filer. En mappe med undermapper afvises. Hvis du vil sende undermapper, skal du først komprimere dem til et arkiv.
- Mappen indeholder mindst én fil, der ikke er tom.
- Du kender stien på enhederne, hvor filerne skal placeres.

!!! warning "Overførslen ændrer hver agents filindstillinger"
    Den hentningssti samt de indstillinger for **Automatic path creation** og **File persistence**, du vælger her, erstatter de filindstillinger, der er gemt for alle de agenter, du vælger.

## Vælg mappe og hentningssti { #choose-the-folder-and-download-path }

1. Gå til **Data > File Transfer** i appen.
2. Klik på **Browse** ved siden af **File location**, og vælg den mappe, der skal sendes. Du kan også skrive stien.
3. Angiv i **Download path on agent** den sti på enheden, hvor agenten gemmer filerne.

Begge felter er obligatoriske.

## Automatisk oprettelse af sti og filpersistens { #automatic-path-creation-and-file-persistence }

To kontakter styrer, hvordan agenterne håndterer filerne. Begge er slået fra som standard.

| Kontakt | Når den er slået til | Når den er slået fra |
|---|---|---|
| **Automatic path creation** | Agenten opretter hentningsstien, hvis den ikke findes. | Hentningsstien skal allerede findes på enheden. |
| **File persistence** | Filerne bliver på serveren, og agenten holder hentningsstien synkroniseret med dem. Hvis en fil slettes på enheden, henter agenten den igen. | Agenten henter hver fil én gang. Serveren sletter filen efter en vellykket hentning. |

Slå **File persistence** til for enheder på ustabile netværk.

## Vælg agenter { #select-agents }

1. Find agenterne under **Select Agents for Bulk Transfer:**. Skriv et navn eller en DID i **Search for agent via DID or name** for at indsnævre listen.
2. Markér afkrydsningsfeltet for hver agent, der skal modtage filerne.

Hver række viser agentens navn, dens DID, hvornår den blev godkendt, og dens **Current download path on agent**. De senest godkendte agenter står øverst.

## Følg overførslen { #follow-the-transfer }

1. Klik på **Start Bulk File Transfer**.

    Et **Upload queued**-kort vises med en nedtælling på 3 sekunder. Det viser antallet af enheder og **Per-device payload**, som er mappens samlede størrelse.

2. Klik på **Cancel** på kortet for at stoppe, før noget bliver sendt.

Efter nedtællingen uploader appen mappen for én agent ad gangen. Formularen er låst, indtil den sidste upload er afsluttet.

Når overførslen er afsluttet, ser du en af disse dialogbokse:

| Dialogboks | Betydning |
|---|---|
| **Transfer Complete** | Filerne blev uploadet for alle valgte agenter. |
| **Transfer Finished with Errors** | Mindst én agent fejlede. Dialogboksen viser, hvor mange agenter der lykkedes, hvor mange der fejlede, og den første fejl. |

Hver mislykket upload skrives også til appens log med agentens DID og fejlen. Gå til **Logs > App** for at læse den.

Dialogboksen rapporterer uploaden fra appen til serveren. Hver agent henter filerne bagefter, næste gang den synkroniserer med serveren.

## Fejlfinding { #troubleshooting }

| Meddelelse | Hvad du skal gøre |
|---|---|
| **No Agents Selected** | Vælg mindst én agent. |
| **Missing Details** | Udfyld både **File location** og **Download path on agent**. |
| **Subfolders Not Supported** | Vælg en mappe, der kun indeholder filer, eller komprimér undermapperne til et arkiv. |
| **No Files Found** | Mappen er tom, eller alle dens filer er tomme. |
| **Unable To Read Files** | Kontrollér, at stien i **File location** findes, og at du kan læse den. |
| **Invalid Selection** | Du har valgt en fil. Vælg en mappe. |
