Scurid-platformen gør det muligt at levere filer til dine IoT edge-enheder med en bestemt identitetskontekst. Det betyder, at du kan administrere og overføre forskellige konfigurationer, der er bundet til en bestemt identitet – selv på den samme enhed! Det giver dine enheder unikke muligheder i scenarier, hvor enheder deles som en tjeneste mellem mange forskellige slutbrugere. Scurid Edge Agent håndterer de adskilte konfigurationer og downloads automatisk.

### Forudsætninger { #pre-requisite }
1. Scurid Agent skal køre på enheden
2. Den identitet, som pakkerne hentes til, skal allerede være godkendt.  

## Trin 1 :  Klargør filerne via Scurid App { #step-1-stage-the-files-via-scurid-app }
1. Log ind i appen, og gå til den ønskede godkendte identitet ![godkendt identitet](img/v26-1-3/identity-general-dark.png#only-dark){ width=800 } ![godkendt identitet](img/v26-1-3/identity-general-light.png#only-light){ width=800 }
2. Klik på kontekstmenuen for at tilføje stien ![kontekstmenu – tilføj sti](img/contextMenuAddPath.png){ width=800 }
Når stien er tilføjet, vises den på identitetskortet  ![kontekstmenu – tilføj sti](img/approvedIdentityWithPath.png){ width=800 }
3. Klik på kontekstmenuen igen, og vælg Upload Package for at uploade og klargøre filerne ![kontekstmenu – tilføj sti](img/uploadPackage.png){ width=800 }
4. Færdig.

## Trin 2 :  Hent et autoriseret token { #step-2-getting-authorized-token }
1. Scurid Edge Agent stiller API-endpointet `DownloadFiles` til rådighed, som henter alt indhold fra serveren
2. For at hente indhold forventer endpointet `authorized token`,  `identity` og `path`, hvor sidstnævnte er valgfri. Hvis der ikke angives en sti, hentes indholdet til den standardplacering, der er defineret med flaget `-pkg`

=== "DownloadFiles"

    === "go"
        ```golang
        // getting the token
        conn, err := grpc.Dial(127.0.0.1:4040, grpc.WithInsecure()) // this is a local only call, because agent is running locally on the hardware
	        if err != nil {
		    panic(err)
	    }
        
	    c := scuridEdgeAgentAPI.NewScuridEdgeAgentAPIClient(conn)

        // invoke call to Scurid backend to authenticate and get the token
	    t, err := c.GetToken(context.Background(), &scuridEdgeAgentAPI.GetTokenReq{Username: "did:scurid:0xb1d528b05950687e7ba77F5E6607055E3825A1A3"})
	    if err != nil {
		    log.Errorln(err)
		    return
        }

	    ctx := context.Background()

        // adding token to download the content
	    metadata.AppendToOutgoingContext(ctx, "authorization", t.GetToken())
	    res, err := c.DownloadFiles(ctx, &scuridEdgeAgentAPI.DownloadFilesReq{
		    Identity: did,
		    Path:     downloadPath,
        })

        ```
    === "JavaScript"
        ```javascript
        const path = require('path');
        const PROTO_PATH = path.resolve(__dirname, './lib/edgeagent.proto');
        const caller = require('grpc-caller');
        const client = caller('127.0.0.1:4040', PROTO_PATH, 'ScuridEdgeAgentAPI')
        const CREATE_INDENTITY_RESPONSE = { did: 'did:scurid:0xb1d528b05950687e7ba77F5E6607055E3825A1A3' };

        (async function () {
        const data = { username: CREATE_INDENTITY_RESPONSE.did };
        
        const downloadFilesReq = { identity: CREATE_INDENTITY_RESPONSE.did };
        client.downloadFiles(downloadFilesReq, (downloadFilesErr, downloadFilesRes) => {
        if (downloadFilesErr) console.error(downloadFilesErr)
        console.log(`downloadFilesRes:`, downloadFilesRes);
            });
        })();

        ```
