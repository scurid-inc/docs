# Sikkerhedskopiér serveren { #back-up-the-server }

Scurid Server har to flag til sikkerhedskopiering, `-bakloc` og `-backduration`. I den aktuelle udgivelse har de ingen effekt: serveren skriver ikke planlagte sikkerhedskopier af sit datalager.

!!! warning "Ingen planlagte sikkerhedskopier i denne udgivelse"
    Stol ikke på, at `-bakloc` og `-backduration` beskytter dine data. Selvom du starter serveren med dem, oprettes der ingen sikkerhedskopifiler.

## Hvad der sikkerhedskopieres { #what-is-backed-up }

Intet sikkerhedskopieres automatisk. Serveren opbevarer sine data i et datalager på den maskine, den kører på, og kopierer ikke datalageret andre steder hen.

## Placering og interval for sikkerhedskopier { #backup-location-and-interval }

Serveren accepterer disse flag, så eksisterende startkommandoer bliver ved med at virke.

| Flag | Standard | Beskrivelse |
|---|---|---|
| `-bakloc` | `backup/` | Tidligere mappe til sikkerhedskopier. Ingen effekt. |
| `-backduration` | `24h` | Tidligere interval mellem sikkerhedskopier. Ingen effekt. |

Se [Serverflag](../server/flags.md) for alle serverflag.

## Gendannelse { #restore }

!!! note "Kladde"
    Dette afsnit er ved at blive skrevet.
