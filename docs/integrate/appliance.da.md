# Scurid Appliance { #scurid-appliance }

!!! warning "Beta"
    Tilgængelig i betabuilds af v26.1.3. Detaljer kan ændre sig inden den generelle udgivelse.

Scurid Appliance er et hærdet Linux-image med Edge Agent indbygget.

Brug den, når du vil have en enhed, der kører Edge Agent fra starten, i stedet for at installere agenten på dit eget operativsystem. Appliancen forbinder til din Scurid Server som enhver anden agent: den opretter sin identitet ved første start og venter på [godkendelse](../devices/approve-devices.md).

## Understøttet hardware { #supported-hardware }

| Hardware | Bemærkninger |
|---|---|
| LattePanda Delta 3 | x86-64-enkeltkortscomputer |
| Raspberry Pi Compute Module 5 | eMMC-model på Compute Module 5 IO Board. Kræver mindst 16 GB lagerplads. Opstart fra USB eller NVMe understøttes ikke |

## Hvad der følger med { #what-is-included }

**Edge Agent**

- Edge Agent kører som en systemtjeneste. Den starter, når appliancen starter op, og genstarter, hvis den stopper.
- Agentens identitet, nøgler og hentede filer opbevares på en separat datapartition i `/data/edgeagent/store` og `/data/edgeagent/pkg`. De bevares, når operativsystemet opdateres eller rulles tilbage.
- Agentens indstillinger ligger i `/var/lib/scuridedgeagent/edgeagent.conf`. Hver indstilling svarer til et [agentflag](../agent/flags.md), for eksempel `SPA_ADDR` til `-spaaddr`. Agenten genstarter, når du ændrer filen.

Sæt `SPA_ADDR` til adressen på din Scurid Server, før du tager appliancen i brug:

```shell
SPA_ADDR="scurid.example.com:443"
```

**Netværk**

- Understøttelse af Ethernet, Wi-Fi og mobilmodem.
- En firewall, der afviser alle indgående forbindelser. Appliancen åbner kun udgående forbindelser, så [SSH til enheden](../app/ssh.md) fra Scurid App virker uden en åben indgående port.

**Sikkerhed**

| | LattePanda Delta 3 | Raspberry Pi Compute Module 5 |
|---|---|---|
| Signeret opstart | Boot-imaget er signeret til UEFI Secure Boot | Boot-imaget og kerne-imaget er signeret. Kerne-imaget verificeres ved hver opstart |
| Signerede opdateringer | Boot-imaget i hver opdatering er signeret | Opdateringspakken signeres og verificeres før installation |
| Datapartition | Ikke krypteret | Krypteret (LUKS2, AES-XTS) |

!!! note
    I betaen opbevares datapartitionens krypteringsnøgle ikke i et hardwaresikkerhedsmodul eller en TPM. På Compute Module 5 kræver håndhævelse af firmwaresignaturen yderligere provisionering af enheden.

**Enhedsovervågning**

- LattePanda Delta 3-imaget indeholder [Autonomous Edge](../operations/device-monitoring.md).

## Opdateringer { #updates }

Appliancen har to kopier af operativsystemet, slot A og slot B. Den ene er aktiv, og den anden er reserve.

1. En opdatering skrives til reserveslottet. Det kørende system ændres ikke.
2. Appliancen genstarter i det opdaterede slot.
3. Hvis det opdaterede slot starter korrekt, bliver det det aktive slot. På Compute Module 5 falder appliancen tilbage til det forrige slot, hvis det ikke starter.

Datapartitionen berøres ikke af en opdatering, så agenten beholder sin identitet.

| | LattePanda Delta 3 | Raspberry Pi Compute Module 5 |
|---|---|---|
| Opdateringsværktøj | `systemd-sysupdate` | RAUC |
| Kontrollér den aktuelle version | `cat /etc/os-release` | `cat /etc/os-release` |
| Kontrollér slottene | `bootctl status` | `rauc status` |

I betaen startes opdateringer af operativsystemet manuelt på enheden.

## Anmod om en appliance { #request-an-appliance }

Fortæl os om dine maskiner og din opsætning på [scurid.com/request-appliance](https://www.scurid.com/request-appliance). Vi vender tilbage til dig om den rette appliance-konfiguration.
