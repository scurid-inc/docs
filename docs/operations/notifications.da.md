---
hide:
  - navigation
  - toc
---

<div class="sg" markdown>

# Notifikationer { #notifications }

Læs appens live-notifikationer i notifikationscenteret, og gå til den agent eller identitet, de handler om.

1. **Åbn notifikationscenteret.** Klik på klokkeikonet. Tallet på klokken er antallet af ulæste notifikationer.
2. **Vis kun ulæste.** Klik på **Ulæste** for kun at se ulæste notifikationer. Klik på **Alle** for at se dem alle igen.
3. **Læs en notifikation.** Klik på en notifikation. Detaljevisningen viser hele beskeden, og hvornår det skete.
4. **Gå til agenten.** Klik på **Åbn agent →** eller **Åbn identitet →** i detaljevisningen.

</div>
<script type="application/json" class="sg-data">
{"phone": false, "screens": [
  {"nav": "Agents", "title": "Agenter", "body": [
    {"t": "buttons", "items": [{"label": "Notifikationer", "hl": true}]},
    {"t": "chips", "items": ["Godkendt: 3", "Afventer: 1", "Tilbagekaldt: 0"], "on": 0},
    {"t": "cards", "items": [
      {"name": "Line 01 Rover", "sub": "Assembly floor"},
      {"name": "Inspection arm", "sub": "Assembly floor"}]}]},
  {"nav": "Agents", "title": "Agenter", "body": [
    {"t": "chips", "items": ["Godkendt: 3", "Afventer: 1", "Tilbagekaldt: 0"], "on": 0},
    {"t": "cards", "items": [
      {"name": "Line 01 Rover", "sub": "Assembly floor"},
      {"name": "Inspection arm", "sub": "Assembly floor"}]}],
   "dialog": {"title": "Notifikationer", "body": [
     {"t": "tabs", "items": ["Alle", "Ulæste"], "on": 0, "hl": 1},
     {"t": "text", "text": "I DAG", "muted": true},
     {"t": "rows", "chevron": false, "items": [
       {"label": "Agent afventer gennemgang", "value": "Lige nu"},
       {"label": "Agent godkendt", "value": "12 min. siden"}]}],
    "actions": [{"label": "Markér alle som læst"}, {"label": "Sæt bannere på pause"}]}},
  {"nav": "Agents", "title": "Agenter", "body": [
    {"t": "chips", "items": ["Godkendt: 3", "Afventer: 1", "Tilbagekaldt: 0"], "on": 0},
    {"t": "cards", "items": [
      {"name": "Line 01 Rover", "sub": "Assembly floor"},
      {"name": "Inspection arm", "sub": "Assembly floor"}]}],
   "dialog": {"title": "Notifikationer", "body": [
     {"t": "tabs", "items": ["Alle", "Ulæste"], "on": 1},
     {"t": "text", "text": "I DAG", "muted": true},
     {"t": "rows", "chevron": false, "items": [
       {"label": "Agent afventer gennemgang", "value": "Lige nu", "hl": true},
       {"label": "Agent godkendt", "value": "12 min. siden"}]}],
    "actions": [{"label": "Markér alle som læst"}, {"label": "Sæt bannere på pause"}]}},
  {"nav": "Agents", "title": "Agenter", "body": [
    {"t": "chips", "items": ["Godkendt: 3", "Afventer: 1", "Tilbagekaldt: 0"], "on": 0},
    {"t": "cards", "items": [
      {"name": "Line 01 Rover", "sub": "Assembly floor"},
      {"name": "Inspection arm", "sub": "Assembly floor"}]}],
   "dialog": {"title": "Notifikationer", "body": [
     {"t": "text", "text": "Agent afventer gennemgang"},
     {"t": "text", "text": "Lige nu", "muted": true},
     {"t": "text", "text": "Læst-status ændrer ikke hændelsen eller opgaven.", "muted": true}],
    "actions": [{"label": "Tilbage til notifikationer"}, {"label": "Åbn agent →", "hl": true}]}}
]}
</script>

!!! warning "Beta"
    Tilgængelig i betabuilds af v26.1.3. Detaljer kan ændre sig inden den generelle udgivelse.

Appen viser live-notifikationer om enheder, der venter på gennemgang, om ændringer i fjernadgang og om problemer med enhedsdata og serveren. Hver notifikation vises kortvarigt som et banner og bliver liggende i notifikationscenteret.

## Krav { #requirements }

- Du er logget ind i Scurid App. Notifikationerne begynder at komme, når du har logget ind.
- Du bruger en installeret Scurid App. Live-notifikationer er ikke tilgængelige i en webudgave af appen.

## Notifikationscenter { #notification-center }

Trinnene står i guiden øverst på denne side.

Når du klikker på klokkeikonet, åbnes panelet **Notifikationer** med den nyeste notifikation øverst, grupperet under **I DAG** og **TIDLIGERE**. Det gemmer de 50 seneste notifikationer.

| For at | Gør sådan |
|---|---|
| Se kun ulæste notifikationer | Klik på **Ulæste**. Klik på **Alle** for at se dem alle igen. |
| Læse en enkelt notifikation | Klik på den. Detaljevisningen viser hele beskeden, og hvornår det skete. |
| Gå til agenten eller identiteten | Klik på **Åbn agent →** eller **Åbn identitet →** i detaljevisningen. |
| Markere alt som læst | Klik på **Markér alle som læst**. |

Når du markerer en notifikation som læst, ændrer det kun, hvordan den vises for dig. Det godkender, afviser eller ændrer ikke noget. En enhed, der venter på gennemgang, venter stadig.

Hvis detaljevisningen viser **Agenten er ikke tilgængelig** eller **Identiteten er ikke tilgængelig**, kunne agenten eller identiteten ikke åbnes. Den er ikke længere tilgængelig for dig, eller den kunne ikke indlæses. Klik på **Prøv igen** for at prøve igen.

## Notifikationstyper { #notification-types }

### Agenter og identiteter { #agents-and-identities }

| Notifikation | Sendes når |
|---|---|
| **Agent afventer gennemgang** | En agent har registreret sig og venter på gennemgang. |
| **Agent godkendt** | En agent er blevet godkendt og kan oprette forbindelse. |
| **Agent afvist** | En agent er blevet afvist. |
| **Agent tilbagekaldt** | En agent er blevet tilbagekaldt og kan ikke længere oprette forbindelse. |
| **Agent verificeret** | En agent har bestået identitetsverificeringen. |
| **Agent opdateret** | En agents identitetspost er blevet opdateret. |
| **Agent fjernet** | En agent er blevet fjernet fra serveren. |
| *Navn* **har roteret sin identitet** | En agent har erstattet sin identitet med en ny. |
| **Identitet afventer gennemgang** | En enhedsidentitet venter på gennemgang. |
| **Identitet godkendt** | En identitet er blevet godkendt. |
| **Identitet afvist** | En identitet er blevet afvist eller tilbagekaldt. |
| **Identitet verificeret** | En identitet har bestået verificeringen. |
| **Identitet opdateret** | En identitets post er blevet opdateret. |
| **Identitet fjernet** | En identitet er blevet fjernet fra serveren. |

Se [Godkend enheder](../devices/approve-devices.md) for at handle på en ventende gennemgang.

### Fjernadgang { #remote-access }

| Notifikation | Sendes når |
|---|---|
| **SSH forbundet** | Din SSH-session til en agent er blevet oprettet. |
| **SSH afbrudt** | Din SSH-session til en agent er afsluttet. |
| **SSH-status:** *status* | En agents SSH-status har ændret sig. |

Se [Fjernadgang](../app/ssh.md).

### Enhedsdata { #device-data }

Hver af disse notifikationer nævner agenten. Der følger en ny notifikation, når problemet er overstået.

| Notifikation | Sendes når |
|---|---|
| *Agent* **er holdt op med at uploade** | Der venter poster på agenten, og serveren har ikke bekræftet nogen i 5 minutter, eller agenten har ikke rapporteret i 2 minutter. |
| **Data fra** *agent* **blev afvist** | Serveren afviser agentens poster, for eksempel på grund af deres signatur eller datastruktur. |
| **Udbakken på** *agent* **er næsten fuld** | Agentens buffer med ikke-sendte poster er mindst 80 % fuld. |
| *Abonnent* **er bagud med** *agent* | En abonnent er mere end 5 minutter bagud med agentens data. |
| **Poster fra** *agent* **udløber ulæst** | Poster, der venter på en abonnent, har brugt mere end 80 % af opbevaringsperioden. |

### Server { #server }

Administratorer modtager også serveradvarsler, for eksempel **Serverdisken er 90 % fuld** eller **Agenter over normal kapacitet**. Se [Serveradvarsler](server-performance.md#server-alerts).

## Bannere { #banners }

En ny notifikation glider ind som et banner i 4 sekunder. Så længe du holder markøren over et banner, bliver det stående.

- Når flere notifikationer kommer samtidig, opsummerer ét banner dem, for eksempel **3 nye notifikationer**.
- Appen lader der gå mindst 15 sekunder mellem to bannere.
- Der vises ingen bannere, mens notifikationscenteret er åbent.
- Klik på lukkeikonet for at lukke et banner før tid.

Et banner for en agent eller identitet har et **Åbn agent →**- eller **Åbn identitet →**-link.

## Sæt bannere på pause { #pause-banners }

Sæt bannere på pause, når du ikke vil forstyrres. Antallet af ulæste og notifikationscenteret bliver fortsat opdateret.

1. Åbn notifikationscenteret, eller vent på et banner.
2. Klik på **Sæt bannere på pause**.
3. Vælg **15 minutter**, **1 time** eller **Indtil jeg slår dem til**.

Åbn notifikationscenteret, og klik på **Genoptag bannere** for at slå bannere til igen.

Notifikationer, der kommer under en pause, vises ikke som bannere bagefter. Du finder dem i notifikationscenteret.
