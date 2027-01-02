---
hide:
  - navigation
  - toc
---

<div class="sg" markdown>

# Opret og registrér en identitet { #create-and-register-an-identity }

Godkend den identitet, som en enhed har genereret og registreret, når du har gennemgået den enhedskontekst, der blev sendt med den.

1. **Vis afventende identiteter.** Når enheden har registreret sin identitet (trin 1 og 2 nedenfor), skal du gå til **Identiteter** og vælge **Afventer**.
2. **Åbn identiteten.** <span class="sg-d">Klik</span><span class="sg-p">Tryk</span> på den afventende identitet for at åbne den.
3. **Gennemgå konteksten.** Åbn **Kontekst** for at gennemgå den enhedskontekst, der er knyttet til identiteten.
4. **Godkend identiteten.** <span class="sg-d">Klik på **Godkend**.</span><span class="sg-p">Tryk på **Identitetshandlinger** og derefter på **Godkend**.</span>
5. **Find den igen.** Gå tilbage til **Identiteter**, og vælg **Godkendt**. Identiteten står på listen over godkendte identiteter.

</div>
<script type="application/json" class="sg-data">
{"screens": [
  {"nav": "Identities", "title": "Identiteter", "body": [
    {"t": "chips", "items": ["Godkendt: 2", "Afventer: 1", "Afvist: 0"], "on": 0, "hl": 1},
    {"t": "cards", "items": [
      {"name": "rover-camera", "sub": "did:scurid:0x3F2a91c7…b81D4"},
      {"name": "rover-imu", "sub": "did:scurid:0x8Ac40d1E…7c2F9"}]}],
   "phone": {"body": [
    {"t": "chips", "items": ["Afventer 1", "Godkendt 2"], "on": 1, "hl": 0},
    {"t": "cards", "items": [
      {"name": "0x3F2a91c7…b81D4", "sub": "Agent 0x7b3E90aC…41f2D · Godkendt"},
      {"name": "0x8Ac40d1E…7c2F9", "sub": "Agent 0x7b3E90aC…41f2D · Godkendt"}]}]}},
  {"nav": "Identities", "title": "Identiteter", "body": [
    {"t": "chips", "items": ["Godkendt: 2", "Afventer: 1", "Afvist: 0"], "on": 1},
    {"t": "cards", "items": [
      {"name": "rasp4-demo-id", "sub": "did:scurid:0xe8051e21…098b0", "hl": true}]}],
   "phone": {"body": [
    {"t": "chips", "items": ["Afventer 1", "Godkendt 2"], "on": 0},
    {"t": "cards", "items": [
      {"name": "0xe8051e21…098b0", "sub": "Agent 0x7b3E90aC…41f2D · Afventer", "hl": true}]}]}},
  {"nav": "Identities", "crumb": "Identiteter", "title": "rasp4-demo-id", "status": "Afventer", "body": [
    {"t": "tabs", "items": ["Generelle oplysninger", "Kontekst", "Yderligere oplysninger"], "on": 1, "hl": 1},
    {"t": "text", "text": "macAddresses"},
    {"t": "table", "mono": false, "head": ["mtu", "name"], "rows": [["1500", "eth0"]]}],
   "phone": {"title": "Identitet", "body": [
    {"t": "rows", "items": [{"label": "Identitetshandlinger"}]},
    {"t": "rows", "items": [{"label": "Generelle oplysninger"}, {"label": "Kontekst", "hl": true}, {"label": "Yderligere oplysninger"}]}]}},
  {"nav": "Identities", "crumb": "Identiteter", "title": "rasp4-demo-id", "status": "Afventer", "body": [
    {"t": "buttons", "items": [{"label": "Afvis"}, {"label": "Godkend", "primary": true, "hl": true}]},
    {"t": "tabs", "items": ["Generelle oplysninger", "Kontekst", "Yderligere oplysninger"], "on": 1},
    {"t": "text", "text": "macAddresses"},
    {"t": "table", "mono": false, "head": ["mtu", "name"], "rows": [["1500", "eth0"]]}],
   "phone": {"crumb": "Identiteter   /   Identitet", "title": "Identitetshandlinger", "status": "", "body": [
    {"t": "rows", "chevron": false, "items": [{"label": "Godkend", "hl": true}, {"label": "Afvis"}]}]}},
  {"nav": "Identities", "title": "Identiteter", "body": [
    {"t": "chips", "items": ["Godkendt: 3", "Afventer: 0", "Afvist: 0"], "on": 0, "hl": 0},
    {"t": "cards", "items": [
      {"name": "rasp4-demo-id", "sub": "did:scurid:0xe8051e21…098b0"},
      {"name": "rover-camera", "sub": "did:scurid:0x3F2a91c7…b81D4"},
      {"name": "rover-imu", "sub": "did:scurid:0x8Ac40d1E…7c2F9"}]}],
   "phone": {"body": [
    {"t": "chips", "items": ["Afventer 0", "Godkendt 3"], "on": 1, "hl": 1},
    {"t": "cards", "items": [
      {"name": "0xe8051e21…098b0", "sub": "Agent 0x7b3E90aC…41f2D · Godkendt"},
      {"name": "0x3F2a91c7…b81D4", "sub": "Agent 0x7b3E90aC…41f2D · Godkendt"}]}]}}
]}
</script>

Denne vejledning giver et forenklet overblik over, hvordan du genererer og registrerer en enhedsidentitet med API'er og godkender den i Scurid Platform App.

## Trin 1. Generér en identitet { #step-1-generate-an-identity }

Edge Agent skal køre direkte på enheden og stiller gRPC-baserede API'er til rådighed, som din IoT-software kan arbejde med. For at kunne registrere og overvåge de identiteter, som hver agent genererer, skal du fortælle agenten, hvor Scurid-backenden kører.

Afhængigt af hvor Scurid-backenden er installeret, skal du angive adressen

=== "On-Premise"

    Hvis Scurid-backenden er installeret og administreres i din egen infrastruktur.
    === "linux"
        ```shell
        ./scuridedgeagent-xxx-xxx --spaaddr my-server-address:443
        ``` 

    === "macos"
        ```shell
        ./scuridedgeagent-xxx-xxx --spaaddr my-server-address:443
        ```

    === "windows"
        ```shell
        ./scuridedgeagent-xxx-xxx --spaaddr my-server-address:443
        ```

=== "Administreret"

    Hvis Scurid-backenden er installeret og administreres af Scurid for dig.
    === "linux"
        ```shell
        ./scuridedgeagent-xxx-xxx --spaaddr managed-demo.scurid.cloud:50050
        ``` 

    === "macos"
        ```shell
        ./scuridedgeagent-xxx-xxx --spaaddr managed-demo.scurid.cloud:50050
        ```

    === "windows"
        ```shell
        .\scuridedgeagent-xxx-xxx --spaaddr managed-demo.scurid.cloud:50050
        ```
Agenten stiller et sæt lokale gRPC-API'er til rådighed, som kan kompileres til over 10 sprog. Her er nogle eksempler i forskellige programmeringssprog

=== "Go"

    ```golang
    
    c := api.NewScuridEdgeAgentAPIClient(conn)
	res, err := c.CreateDeviceIdentity(context.Background(), &api.CreateDeviceIdentityReq{})
    ```

=== "Python"

    ```python
    
    def createidentitydemo():
    try:
        ireq = edgeagent_pb2.CreateDeviceIdentityReq()
        req = stub.CreateDeviceIdentity(ireq)
    except grpc.RpcError as e:
        print(f'failed setting: {e.details}')
    else:
        print(req)

    ```

=== "Javascript"

    ```js
    
    (async function () {
    const response = await GRPCService.runService('CreateDeviceIdentity');
    console.log(`CreateDeviceIdentity:response=`, response);
    })();

    ```

Genereringen af en identitet giver en offentlig nøgle som f.eks. `did:scurid:0xe8051e21cBaD5E4BdcaA86D20d06DF2667E098b0`, der entydigt identificerer enheden i en given kontekst. 

## Trin 2. Send en anmodning om registrering af identiteten { #step-2-send-identity-registration-request }

Med API'et `RegisterDeviceIdentity` kan IoT-softwaren på din enhed sende den nye identitet, der blev genereret i trinnet ovenfor, til Scurid-backendserveren


=== "Go"

    ```golang
    
    c := api.NewScuridEdgeAgentAPIClient(conn)
    res, err := c.RegisterDeviceIdentity(context.Background(), &api.RegisterDeviceIdentityReq{
		Did:           "did:scurid:0xe8051e21cBaD5E4BdcaA86D20d06DF2667E098b0",
		UnixTime:      time.Now().Unix(),
		DeviceName:    "rasp4-demo-id",
		DeviceContext: nil,
	})
    ```

=== "Python"

    Eksempel kommer snart!

=== "Javascript"

    ```js
    
    const GRPCService = require('./lib/grpc-service');
    const moment = require('moment');
    const CREATE_INDENTITY_RESPONSE = { did: 'did:scurid:0xe8051e21cBaD5E4BdcaA86D20d06DF2667E098b0' };
    const DEVICE_NAME = 'rasp4-demo-id';

    (async function () {
    const response = await GRPCService.runService('RegisterDeviceIdentity', {
    did: CREATE_INDENTITY_RESPONSE.did,
    unixTime: moment().unix() * 1000,
    deviceName: DEVICE_NAME,
    deviceContext: {}
    });
    console.log(`RegisterDeviceIdentity:response=`, response);
    })();

    ```

## Trin 3. Gennemgå den afventende identitet { #step-3-review-pending-identity }

Trinnene står i guiden øverst på denne side.

![afventende identitet](img/v26-1-3/da/identities-pending-dark.png#only-dark){ width=800 } ![afventende identitet](img/v26-1-3/da/identities-pending-light.png#only-light){ width=800 }

![godkendt identitet](img/v26-1-3/da/identities-approved-dark.png#only-dark){ width=800 } ![godkendt identitet](img/v26-1-3/da/identities-approved-light.png#only-light){ width=800 }

Enhedskonteksten, der registreres sammen med identiteten, hashes og bindes til hver identitet og fungerer som identitetens genesis-information.

![Enhedskontekst for godkendt ID](img/v26-1-3/da/identity-context-dark.png#only-dark){ width=800 } ![Enhedskontekst for godkendt ID](img/v26-1-3/da/identity-context-light.png#only-light){ width=800 }

Når identiteten er godkendt, er dens workflow afsluttet, og den er klar til brug med en række forskellige platforme som f.eks. IoT- eller analyseplatforme.
