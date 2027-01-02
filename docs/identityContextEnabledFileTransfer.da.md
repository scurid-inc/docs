---
hide:
  - navigation
  - toc
---

<div class="sg" markdown>

# Hent filer på enheden { #download-files-on-the-device }

Klargør filer til en godkendt identitet i Scurid App, så enheden kan hente dem via Scurid Edge Agent.

1. **Åbn identiteten.** Log ind i appen, og åbn den godkendte identitet i **Identiteter**.
2. **Åbn upload-dialogboksen.** Klik på upload-ikonet, **Upload filer**, i identitetens sidehoved.
3. **Vælg mappen.** Klik på **Gennemse** i **Upload fil til agent**, og vælg mappen. Alle filer på denne placering uploades.
4. **Upload filerne.** Klik på **Upload**. Dialogboksen **Uploadet** bekræfter, at filerne er klargjort.

</div>
<script type="application/json" class="sg-data">
{"phone": false, "screens": [
  {"nav": "Identities", "title": "Identiteter", "body": [
    {"t": "chips", "items": ["Godkendt: 3", "Afventer: 0", "Afvist: 0"], "on": 0},
    {"t": "cards", "items": [
      {"name": "Line 01 Rover", "hl": true},
      {"name": "Inspection arm"},
      {"name": "Ground station"}]}]},
  {"nav": "Identities", "crumb": "Identiteter", "title": "Line 01 Rover", "status": "Godkendt", "body": [
    {"t": "buttons", "items": [{"label": "Upload filer", "hl": true}]},
    {"t": "tabs", "items": ["Generelle oplysninger", "Kontekst", "Yderligere oplysninger"], "on": 0},
    {"t": "rows", "chevron": false, "items": [
      {"label": "Agentversion", "value": "v26.1.3.0"},
      {"label": "Sti til enhedspakke", "value": "ukendt"}]}]},
  {"nav": "Identities", "crumb": "Identiteter", "title": "Line 01 Rover", "status": "Godkendt", "body": [
    {"t": "buttons", "items": [{"label": "Upload filer"}]},
    {"t": "tabs", "items": ["Generelle oplysninger", "Kontekst", "Yderligere oplysninger"], "on": 0}],
   "dialog": {"title": "Upload fil til agent", "body": [
     {"t": "field", "placeholder": "Filplacering"},
     {"t": "buttons", "items": [{"label": "Gennemse", "hl": true}]},
     {"t": "text", "text": "* Alle filer på denne placering bliver uploadet", "muted": true}],
    "actions": [{"label": "Upload", "primary": true}]}},
  {"nav": "Identities", "crumb": "Identiteter", "title": "Line 01 Rover", "status": "Godkendt", "body": [
    {"t": "buttons", "items": [{"label": "Upload filer"}]},
    {"t": "tabs", "items": ["Generelle oplysninger", "Kontekst", "Yderligere oplysninger"], "on": 0}],
   "dialog": {"title": "Upload fil til agent", "body": [
     {"t": "field", "label": "Filplacering", "value": "/home/operator/packages/"},
     {"t": "text", "text": "* Alle filer på denne placering bliver uploadet", "muted": true}],
    "actions": [{"label": "Upload", "primary": true, "hl": true}]}}
]}
</script>

Scurid-platformen gør det muligt at levere filer til dine IoT edge-enheder med en bestemt identitetskontekst. Det betyder, at du kan administrere og overføre forskellige konfigurationer, der er bundet til en bestemt identitet – selv på den samme enhed! Det giver dine enheder unikke muligheder i scenarier, hvor enheder deles som en tjeneste mellem mange forskellige slutbrugere. Scurid Edge Agent håndterer de adskilte konfigurationer og downloads automatisk.

### Forudsætninger { #pre-requisite }
1. Scurid Agent skal køre på enheden
2. Den identitet, som pakkerne hentes til, skal allerede være godkendt.  

## Trin 1 :  Klargør filerne via Scurid App { #step-1-stage-the-files-via-scurid-app }
Trinnene står i guiden øverst på denne side.

![godkendt identitet](img/v26-1-3/da/identity-general-dark.png#only-dark){ width=800 } ![godkendt identitet](img/v26-1-3/da/identity-general-light.png#only-light){ width=800 }

Upload-ikonet vises kun for godkendte identiteter. Fanen **Generelle oplysninger** for identiteten viser dens **Sti til enhedspakke**.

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
