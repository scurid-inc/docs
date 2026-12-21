# Notifikationer { #notifications }

!!! warning "Beta"
    Tilgængelig i betabuilds af v26.1.3. Detaljer kan ændre sig inden den generelle udgivelse.

Appen viser live-notifikationer om enheder, der venter på gennemgang, om ændringer i fjernadgang og om problemer med enhedsdata og serveren. Hver notifikation vises kortvarigt som et banner og bliver liggende i notifikationscenteret.

## Krav { #requirements }

- Du er logget ind i Scurid App. Notifikationerne begynder at komme, når du har logget ind.
- Du bruger en installeret Scurid App. Live-notifikationer er ikke tilgængelige i en webudgave af appen.

## Notifikationscenter { #notification-center }

1. Klik på klokkeikonet. Tallet på klokken er antallet af ulæste notifikationer.

Panelet **Notifications** åbnes med den nyeste notifikation øverst, grupperet under **TODAY** og **EARLIER**. Det gemmer de 50 seneste notifikationer.

| For at | Gør sådan |
|---|---|
| Se kun ulæste notifikationer | Klik på **Unread**. Klik på **All** for at se dem alle igen. |
| Læse en enkelt notifikation | Klik på den. Detaljevisningen viser hele beskeden, og hvornår det skete. |
| Gå til agenten eller identiteten | Klik på **Open agent →** eller **Open identity →** i detaljevisningen. |
| Markere alt som læst | Klik på **Mark all read**. |

Når du markerer en notifikation som læst, ændrer det kun, hvordan den vises for dig. Det godkender, afviser eller ændrer ikke noget. En enhed, der venter på gennemgang, venter stadig.

Hvis detaljevisningen viser **Agent unavailable** eller **Identity unavailable**, kunne agenten eller identiteten ikke åbnes. Den er ikke længere tilgængelig for dig, eller den kunne ikke indlæses. Klik på **Retry** for at prøve igen.

## Notifikationstyper { #notification-types }

### Agenter og identiteter { #agents-and-identities }

| Notifikation | Sendes når |
|---|---|
| **Agent review pending** | En agent har registreret sig og venter på gennemgang. |
| **Agent approved** | En agent er blevet godkendt og kan oprette forbindelse. |
| **Agent rejected** | En agent er blevet afvist. |
| **Agent revoked** | En agent er blevet tilbagekaldt og kan ikke længere oprette forbindelse. |
| **Agent verified** | En agent har bestået identitetsverificeringen. |
| **Agent updated** | En agents identitetspost er blevet opdateret. |
| **Agent removed** | En agent er blevet fjernet fra serveren. |
| *Navn* **rotated its identity** | En agent har erstattet sin identitet med en ny. |
| **Identity review pending** | En enhedsidentitet venter på gennemgang. |
| **Identity approved** | En identitet er blevet godkendt. |
| **Identity rejected** | En identitet er blevet afvist eller tilbagekaldt. |
| **Identity verified** | En identitet har bestået verificeringen. |
| **Identity updated** | En identitets post er blevet opdateret. |
| **Identity removed** | En identitet er blevet fjernet fra serveren. |

Se [Godkend enheder](../devices/approve-devices.md) for at handle på en ventende gennemgang.

### Fjernadgang { #remote-access }

| Notifikation | Sendes når |
|---|---|
| **SSH connected** | Din SSH-session til en agent er blevet oprettet. |
| **SSH disconnected** | Din SSH-session til en agent er afsluttet. |
| **SSH Status:** *status* | En agents SSH-status har ændret sig. |

Se [Fjernadgang](../app/ssh.md).

### Enhedsdata { #device-data }

Hver af disse notifikationer nævner agenten. Der følger en ny notifikation, når problemet er overstået.

| Notifikation | Sendes når |
|---|---|
| *Agent* **stopped uploading** | Der venter poster på agenten, og serveren har ikke bekræftet nogen i 5 minutter, eller agenten har ikke rapporteret i 2 minutter. |
| *Agent* **data refused** | Serveren afviser agentens poster, for eksempel på grund af deres signatur eller datastruktur. |
| *Agent* **outbox nearly full** | Agentens buffer med ikke-sendte poster er mindst 80 % fuld. |
| *Abonnent* **is behind on** *agent* | En abonnent er mere end 5 minutter bagud med agentens data. |
| *Agent* **records expire unread** | Poster, der venter på en abonnent, har brugt mere end 80 % af opbevaringsperioden. |

### Server { #server }

Administratorer modtager også serveradvarsler, for eksempel **Server disk 90% full** eller **Agents above normal capacity**. Se [Serveradvarsler](server-performance.md#server-alerts).

## Bannere { #banners }

En ny notifikation glider ind som et banner i 4 sekunder. Så længe du holder markøren over et banner, bliver det stående.

- Når flere notifikationer kommer samtidig, opsummerer ét banner dem, for eksempel **3 new notifications**.
- Appen lader der gå mindst 15 sekunder mellem to bannere.
- Der vises ingen bannere, mens notifikationscenteret er åbent.
- Klik på lukkeikonet for at lukke et banner før tid.

Et banner for en agent eller identitet har et **Open agent →**- eller **Open identity →**-link.

## Sæt bannere på pause { #pause-banners }

Sæt bannere på pause, når du ikke vil forstyrres. Antallet af ulæste og notifikationscenteret bliver fortsat opdateret.

1. Åbn notifikationscenteret, eller vent på et banner.
2. Klik på **Pause banners**.
3. Vælg **15 minutes**, **1 hour** eller **Until I turn them on**.

Åbn notifikationscenteret, og klik på **Resume banners** for at slå bannere til igen.

Notifikationer, der kommer under en pause, vises ikke som bannere bagefter. Du finder dem i notifikationscenteret.
