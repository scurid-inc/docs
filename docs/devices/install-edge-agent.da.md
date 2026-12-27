---
hide:
  - navigation
  - toc
---

<div class="sg" markdown>

# Installér Scurid Edge Agent { #install-the-scurid-edge-agent }

Installér Edge Agent på en enhed, peg den mod din Scurid Server, og godkend den i appen.

1. **Find agenten.** Når agenten er startet på enheden, skal du gå til **Agenter** i Scurid App og vælge **Afventer**. Agenten vises under det navn, du angav med `-name`.
2. **Åbn agenten.** <span class="sg-d">Klik</span><span class="sg-p">Tryk</span> på agenten for at åbne den.
3. **Godkend agenten.** <span class="sg-d">Klik på **Godkend**.</span><span class="sg-p">Tryk på **Agenthandlinger** og derefter på **Godkend**.</span>

</div>
<script type="application/json" class="sg-data">
{"screens": [
  {"nav": "Agents", "title": "Agenter", "body": [
    {"t": "chips", "items": ["Godkendt: 3", "Afventer: 1", "Tilbagekaldt: 0"], "on": 0, "hl": 1},
    {"t": "cards", "items": [
      {"name": "Line 01 Rover", "sub": "Assembly floor"},
      {"name": "Inspection arm", "sub": "Assembly floor"},
      {"name": "Ground station", "sub": "Test site"}]}],
   "phone": {"body": [
    {"t": "chips", "items": ["Afventer 1", "Godkendt 3"], "on": 1, "hl": 0},
    {"t": "cards", "items": [
      {"name": "Line 01 Rover", "sub": "0x7b3E90aC…41f2D · Godkendt"},
      {"name": "Inspection arm", "sub": "0x4c1D07e2…9aE25 · Godkendt"}]}]}},
  {"nav": "Agents", "title": "Agenter", "body": [
    {"t": "chips", "items": ["Godkendt: 3", "Afventer: 1", "Tilbagekaldt: 0"], "on": 1},
    {"t": "cards", "items": [
      {"name": "gateway01", "sub": "Ingen organisation", "hl": true}]}],
   "phone": {"body": [
    {"t": "chips", "items": ["Afventer 1", "Godkendt 3"], "on": 0},
    {"t": "cards", "items": [
      {"name": "gateway01", "sub": "0xA93d52F0…6b0C8 · Afventer", "hl": true}]}]}},
  {"nav": "Agents", "crumb": "Agenter", "title": "gateway01", "status": "Afventer", "body": [
    {"t": "buttons", "items": [{"label": "Godkend", "primary": true, "hl": true}]},
    {"t": "tabs", "items": ["Overblik", "Generelle oplysninger", "Kontekst"], "on": 0}],
   "phone": {"crumb": "Agenter   /   gateway01", "title": "Agenthandlinger", "status": "", "body": [
    {"t": "rows", "chevron": false, "items": [{"label": "Godkend", "hl": true}]}]}}
]}
</script>

Guiden ovenfor viser den sidste del, som du udfører i appen. Inden da skal du installere og starte agenten på enheden med trinnene nedenfor.

## Før du begynder { #before-you-begin }

- Du skal bruge adressen og porten til din Scurid Server, for eksempel `scurid.example.com:443`.
- Enheden skal kunne åbne udgående forbindelser til serveren. Se [Porte](../reference/ports.md).
- Du skal have adgang til Scurid App for at godkende agenten, når den er startet.

## Understøttede platforme { #supported-platforms }

Edge Agent er en enkelt, selvstændig binær fil. Der bygges versioner til disse operativsystemer og arkitekturer:

| Operativsystem | Arkitekturer |
|---|---|
| Linux | `amd64`, `386`, `arm64`, `arm7`, `arm6`, `arm5`, `ppc64`, `ppc64le`, `mips64`, `mips64le` |
| macOS | `amd64`, `arm64` |
| Windows | `amd64`, `386` |
| FreeBSD | `amd64`, `arm7`, `arm6`, `arm5` |
| NetBSD | `amd64`, `arm7`, `arm6`, `arm5` |
| OpenBSD | `amd64` |
| DragonFly BSD | `amd64` |

Den binære fil er navngivet efter sin målplatform, for eksempel `scuridedgeagent-linux-arm64` eller `scuridedgeagent-windows-amd64.exe`. Til Linux `amd64` findes der også et statisk linket build, `scuridedgeagent-linux-amd64-static`.

Over-the-air-opdateringer er beregnet til Linux, macOS og Windows.

## Hent agenten { #download-the-agent }

1. Gå til [Getting Started](https://www.scurid.com/get-started) på Scurids websted.
2. Hent det Edge Agent-build, der passer til din enheds operativsystem og arkitektur.
3. Kopiér den binære fil til enheden.

Ved at hente Scurid-software accepterer du [serviceaftalen](https://www.scurid.com/service-agreement).

## Kør den binære fil { #run-the-binary }

1. På Linux og macOS skal du gøre den binære fil eksekverbar.

    ```shell
    chmod +x scuridedgeagent-linux-arm64
    ```

2. Start agenten, og angiv din serveradresse med `-spaaddr`.

    === "Linux"

        ```shell
        ./scuridedgeagent-linux-arm64 -spaaddr scurid.example.com:443 -name gateway01
        ```

    === "macOS"

        ```shell
        ./scuridedgeagent-darwin-arm64 -spaaddr scurid.example.com:443 -name gateway01
        ```

    === "Windows"

        ```powershell
        .\scuridedgeagent-windows-amd64.exe -spaaddr scurid.example.com:443 -name gateway01
        ```

3. Lad terminalen stå åben. Agenten stopper, når du lukker den, medmindre du kører den som en tjeneste.

I standardtilstanden, `-mode auto`, starter den upgrade manager, der kører ved siden af agenten, agenten igen, hvis den stopper uventet, for eksempel efter et nedbrud. En agent, du selv stopper, startes ikke igen. Dette gælder ikke på Windows.

Dette er de flag, du med størst sandsynlighed får brug for at sætte. Se [Agentflag](../agent/flags.md) for resten.

| Flag | Standard | Beskrivelse |
|---|---|---|
| `-spaaddr` | `localhost:443` | Adresse og port til Scurid Server. |
| `-name` | tom | Det navn, agenten vises med i appen. Hvis du lader det stå tomt, tildeler serveren et. |
| `-store` | `./store` | Mappe, hvor agenten opbevarer sin identitet, sine nøgler og sin konfiguration. |
| `-pkg` | `./pkg/` | Mappe til hentede filer og opdateringspakker. |
| `-log` | `./log` | Mappe til logfiler. |
| `-syncrate` | `10s` | Hvor ofte agenten checker ind hos serveren. |
| `-port` | `:4040` | Port til agentens lokale API. |
| `-address` | `localhost` | Den adresse, det lokale API lytter på. |

!!! warning "Behold store-mappen"
    Store-mappen indeholder agentens identitet. Agenten genbruger den ved hver start. Hvis du sletter eller erstatter mappen, mister enheden sin identitet. Sikkerhedskopiér den sammen med enheden, og slet ikke nøglefiler for at fremtvinge en ny registrering.

Relative stier fortolkes ud fra den mappe, du starter agenten i. Kun én agent kan køre mod en store-mappe ad gangen. En anden agent, der startes med samme `-store`, afslutter.

Agenten verificerer serverens TLS-certifikat, og certifikatet skal være udstedt til den vært, du angiver i `-spaaddr`. Flaget `-insecure-platform-tls` slår denne kontrol fra. Brug det kun til test.

## Installér som en tjeneste (.deb og systemd) { #install-as-a-service-deb-and-systemd }

Agenten har ikke brug for en service manager, men på en enhed, der skal kunne klare genstarter, kan du pakke den ind i en. Trinnene nedenfor sætter den op som en systemd-tjeneste på Linux.

1. Kopiér den binære fil til `/usr/bin/scuridedgeagent`.

    ```shell
    sudo install -m 0755 scuridedgeagent-linux-arm64 /usr/bin/scuridedgeagent
    ```

2. Opret en bruger og mapperne til agentens data.

    ```shell
    sudo useradd --system --no-create-home --home /var/lib/scuridedgeagent --shell /usr/sbin/nologin scurid
    sudo mkdir -p /var/lib/scuridedgeagent /var/log/scuridedgeagent
    sudo chown -R scurid:scurid /var/lib/scuridedgeagent /var/log/scuridedgeagent
    sudo chmod -R 750 /var/lib/scuridedgeagent /var/log/scuridedgeagent
    ```

3. Opret `/lib/systemd/system/scuridedgeagent.service`. Erstat serveradressen og navnet med dine egne. Brug absolutte stier.

    ```ini
    [Unit]
    Description=Scurid Edge Agent
    After=network.target

    [Service]
    ExecStart=/usr/bin/scuridedgeagent \
      -spaaddr scurid.example.com:443 \
      -name gateway01 \
      -store /var/lib/scuridedgeagent/store \
      -pkg /var/lib/scuridedgeagent/pkg/ \
      -log /var/log/scuridedgeagent \
      -syncrate 10s
    Restart=always
    RestartSec=5s
    User=scurid
    Group=scurid
    WorkingDirectory=/var/lib/scuridedgeagent/

    [Install]
    WantedBy=multi-user.target
    ```

4. Aktivér og start tjenesten.

    ```shell
    sudo systemctl daemon-reload
    sudo systemctl enable scuridedgeagent
    sudo systemctl start scuridedgeagent
    ```

5. Kontrollér, at den kører.

    ```shell
    systemctl status scuridedgeagent
    ```

!!! note "Kladde"
    Vejledningen til installation fra en `.deb`-pakke er under udarbejdelse.

## Kør i Docker { #run-in-docker }

Du kan køre agenten i en container, der er bygget ud fra den binære Linux-fil, du har hentet.

1. Læg den binære fil og denne `Dockerfile` i samme mappe. Ret navnet på den binære fil, så det passer til den fil, du har hentet.

    ```dockerfile
    FROM debian:bookworm-slim

    RUN apt-get update && apt-get install -y --no-install-recommends ca-certificates && rm -rf /var/lib/apt/lists/*

    COPY scuridedgeagent-linux-amd64 /usr/local/bin/scuridedgeagent
    RUN chmod +x /usr/local/bin/scuridedgeagent

    ENTRYPOINT ["/usr/local/bin/scuridedgeagent"]
    ```

2. Byg imaget.

    ```shell
    docker build -t scuridedgeagent .
    ```

3. Start en container. Læg store-, pakke- og logmapperne på et volume, så agenten beholder sin identitet, når containeren udskiftes.

    ```shell
    docker run -d --name scuridedgeagent --restart unless-stopped \
      -v scurid-agent:/runtime \
      scuridedgeagent \
      -spaaddr scurid.example.com:443 \
      -name gateway01 \
      -store /runtime/store \
      -pkg /runtime/pkg \
      -log /runtime/log
    ```

Brug ét volume pr. container. To agenter kan ikke dele en store-mappe.

Hvis du vil nå agentens lokale API fra en anden container, skal du også angive `-address 0.0.0.0`, så API'et lytter på alle interfaces inde i containeren.

## Kontrollér, at agenten kører { #verify-the-agent-is-running }

1. Se på agentens output eller filerne i dens logmappe. Ved opstart logger agenten sine build-oplysninger og en linje, der begynder med `Runtime flags:`, med de værdier, den kører med.
2. Kontrollér, at store-mappen nu indeholder `config.yaml`. Agenten skriver sin identitet dertil ved første start.
3. Godkend agenten i Scurid App. Trinnene står i guiden øverst på denne side.

Efter godkendelsen flyttes agenten til listen **Godkendt**. Se [Godkend, tilbagekald og genverificér enheder](approve-devices.md).

Hvis agenten ikke dukker op, skal du kontrollere, at enheden kan nå adressen i `-spaaddr`, og at servercertifikatet er udstedt til den vært. Ved hver start forsøger agenten at registrere sig op til ti gange og venter ét `-syncrate`-interval mellem forsøgene. Genstart den, når du har rettet forbindelsen. Den registrerer sig igen med den samme identitet.

## Opgradér agenten { #upgrade-the-agent }

Du kan udrulle nye agentversioner fra appen. Se [Over-the-air-opdateringer](../operations/ota-updates.md).

Uanset hvordan du opgraderer, skal du beholde den samme `-store`-mappe. Den nye version starter med den identitet, der er gemt dér, så agenten forbliver godkendt.

!!! note "Kladde"
    Vejledningen til manuel udskiftning af den binære fil er under udarbejdelse.

## Se også { #see-also }

- [Agentflag](../agent/flags.md)
- [Opret og registrér en identitet](../zero-trusttotrustedIdentityforyourIoTDevice.md)
- [Onboard enheder automatisk](../app/autonomousDeviceOnboarding.md)
- [Se en agents runtime-flag](runtime-flags.md)
