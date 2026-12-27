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

1. Gå til listen `Identities` > `Pending` i Scurid App for at gennemgå de afventende identiteter 
2. Vælg den afventende identitet, der skal godkendes ![afventende identitet](img/v26-1-3/identities-pending-dark.png#only-dark){ width=800 } ![afventende identitet](img/v26-1-3/identities-pending-light.png#only-light){ width=800 }
3. Bemærk, at du kan gennemgå den enhedskontekst, der er knyttet til identiteten. Klik på **Approve**
4. Når identiteten er godkendt, kan den ses på listen over godkendte identiteter ![godkendt identitet](img/v26-1-3/identities-approved-dark.png#only-dark){ width=800 } ![godkendt identitet](img/v26-1-3/identities-approved-light.png#only-light){ width=800 }
5. Enhedskonteksten, der registreres sammen med identiteten, hashes og bindes til hver identitet og fungerer som identitetens genesis-information. ![Enhedskontekst for godkendt ID](img/v26-1-3/identity-context-dark.png#only-dark){ width=800 } ![Enhedskontekst for godkendt ID](img/v26-1-3/identity-context-light.png#only-light){ width=800 }

Når identiteten er godkendt, er dens workflow afsluttet, og den er klar til brug med en række forskellige platforme som f.eks. IoT- eller analyseplatforme.
