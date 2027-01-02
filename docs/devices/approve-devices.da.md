---
hide:
  - navigation
  - toc
---

<div class="sg" markdown>

# Godkend, tilbagekald og genverificér enheder { #approve-revoke-and-re-verify-devices }

Gennemgå afventende agenter og identiteter i appen, og beslut, hvilke enheder der er betroede.

1. **Vis afventende agenter.** Gå til **Agenter**, og vælg **Afventer**.
2. **Åbn agenten.** <span class="sg-d">Klik</span><span class="sg-p">Tryk</span> på agenten for at åbne den.
3. **Gennemgå agenten.** **Generelle oplysninger** viser dens identitet og version, og **Kontekst** viser de hardware- og netværksoplysninger, som agenten sendte med sin anmodning.
4. **Godkend agenten.** <span class="sg-d">Klik på **Godkend**.</span><span class="sg-p">Tryk på **Agenthandlinger** og derefter på **Godkend**.</span>

</div>
<script type="application/json" class="sg-data">
{"screens": [
  {"nav": "Agents", "title": "Agenter", "body": [
    {"t": "chips", "items": ["Godkendt: 2", "Afventer: 1", "Tilbagekaldt: 0"], "on": 0, "hl": 1},
    {"t": "cards", "items": [
      {"name": "Inspection arm", "sub": "Assembly floor"},
      {"name": "Ground station", "sub": "Test site"}]}],
   "phone": {"body": [
    {"t": "chips", "items": ["Afventer 1", "Godkendt 2"], "on": 1, "hl": 0},
    {"t": "cards", "items": [
      {"name": "Inspection arm", "sub": "0x4c1D07e2…9aE25 · Godkendt"},
      {"name": "Ground station", "sub": "0x90bF3a6C…d17B0 · Godkendt"}]}]}},
  {"nav": "Agents", "title": "Agenter", "body": [
    {"t": "chips", "items": ["Godkendt: 2", "Afventer: 1", "Tilbagekaldt: 0"], "on": 1},
    {"t": "cards", "items": [
      {"name": "Line 01 Rover", "sub": "Ingen organisation", "hl": true}]}],
   "phone": {"body": [
    {"t": "chips", "items": ["Afventer 1", "Godkendt 2"], "on": 0},
    {"t": "cards", "items": [
      {"name": "Line 01 Rover", "sub": "0x7b3E90aC…41f2D · Afventer", "hl": true}]}]}},
  {"nav": "Agents", "crumb": "Agenter", "title": "Line 01 Rover", "status": "Afventer", "body": [
    {"t": "tabs", "items": ["Overblik", "Generelle oplysninger", "Kontekst"], "on": 1, "hl": 1},
    {"t": "rows", "chevron": false, "items": [
      {"label": "Agentidentitet", "value": "did:scurid:0x7b3E90aC…41f2D"},
      {"label": "Agentversion", "value": "v26.1.3.0"}]}],
   "phone": {"body": [
    {"t": "rows", "items": [{"label": "Agenthandlinger"}]},
    {"t": "rows", "items": [{"label": "Overblik"}, {"label": "Generelle oplysninger", "hl": true}, {"label": "Kontekst"}]}]}},
  {"nav": "Agents", "crumb": "Agenter", "title": "Line 01 Rover", "status": "Afventer", "body": [
    {"t": "buttons", "items": [{"label": "Godkend", "primary": true, "hl": true}]},
    {"t": "tabs", "items": ["Overblik", "Generelle oplysninger", "Kontekst"], "on": 1},
    {"t": "rows", "chevron": false, "items": [
      {"label": "Agentidentitet", "value": "did:scurid:0x7b3E90aC…41f2D"},
      {"label": "Agentversion", "value": "v26.1.3.0"}]}],
   "phone": {"crumb": "Agenter   /   Line 01 Rover", "title": "Agenthandlinger", "status": "", "body": [
    {"t": "rows", "chevron": false, "items": [{"label": "Godkend", "hl": true}]}]}}
]}
</script>

En enhed bliver betroet i to trin. Du godkender først Edge Agent og derefter de identiteter, som agenten registrerer. Agenter vises under **Agenter** og identiteter under **Identiteter**.

## Før du begynder { #before-you-begin }

- Edge Agent skal køre på enheden og pege mod din server. Se [Installér Edge Agent](install-edge-agent.md).
- Din bruger skal have en rolle, der tillader ændringer af enheder. Se [Roller](../app/user_group_mgmt.md).

## Statusser for agenter og identiteter { #agent-and-identity-statuses }

Begge sider grupperer deres poster efter status. Vælg en status øverst på listen for at se dens poster og antallet for hver status.

| Side | Status | Betydning | Mulige handlinger |
|---|---|---|---|
| **Agenter** | **Afventer** | Agenten har anmodet om registrering og venter på din beslutning. | **Godkend** |
| **Agenter** | **Godkendt** | Agenten er betroet. | **Verificér igen**, **Tilbagekald** |
| **Agenter** | **Tilbagekaldt** | Tilliden er trukket tilbage. Agenten kan ikke godkendes igen. | Ingen |
| **Identiteter** | **Afventer** | Identiteten er registreret af en enhed og venter på din beslutning. | **Godkend**, **Afvis** |
| **Identiteter** | **Godkendt** | Identiteten er betroet. | **Verificér igen**, **Tilbagekald** |
| **Identiteter** | **Afvist** | Identiteten blev afvist, mens den afventede, eller tilbagekaldt efter godkendelse. | Ingen |

Se [Identitetens livscyklus](identity-lifecycle.md) for alle de tilstande, en identitet kan være i.

## Godkend en afventende agent { #approve-a-pending-agent }

Trinnene står i guiden øverst på denne side.

Agenten flyttes til listen **Godkendt**. Enheden får besked om godkendelsen, næste gang agenten checker ind.

## Godkend eller afvis en identitet { #approve-or-reject-an-identity }

1. Gå til **Identiteter**, og vælg **Afventer**.
2. Klik på identiteten for at åbne den.
3. Gennemgå **Generelle oplysninger** og **Kontekst**. **Agentidentitet** viser, hvilken agent der har registreret den.
4. Valgfrit: Vælg **Gem lokalt** for kun at registrere godkendelsen på din Scurid Server.
5. Klik på **Godkend**, eller klik på **Afvis** og derefter på **Bekræft**.

En godkendt identitet flyttes til listen **Godkendt**. En afvist identitet flyttes til listen **Afvist** og kan ikke godkendes igen.

Hvis agenten tilhører en organisation med en grænse for antal identiteter pr. agent, kontrollerer appen grænsen, når du godkender:

- Hvis godkendelsen vil bruge en stor del af agentens resterende budget, viser appen **Advarsel om identitetsbudget**. Klik på **Godkend** for at fortsætte.
- Hvis agenten har nået sin grænse, afvises godkendelsen.

Se [Organisationer](../app/organisation.md) for at ændre grænsen.

## Godkend eller tilbagekald flere ad gangen { #approve-or-revoke-in-bulk }

Du kan udføre en handling på flere agenter eller identiteter på én gang.

1. Gå til **Agenter** eller **Identiteter**.
2. Vælg **Afventer** for at godkende poster eller **Godkendt** for at tilbagekalde dem.
3. Markér afkrydsningsfeltet på hver post, du vil have med. En bjælke viser, hvor mange der er valgt.
4. Klik på **Godkend** eller **Tilbagekald** i bjælken.
5. Bekræft i dialogboksen.

Et statuspanel viser, hvor mange poster der er behandlet. Kontrollen af identitetsbudgettet gælder også for massegodkendelser.

## Tilbagekald en enhed { #revoke-a-device }

En tilbagekaldelse trækker tilliden tilbage fra en godkendt agent eller identitet.

!!! warning
    En tilbagekaldelse kan ikke fortrydes. En tilbagekaldt agent eller identitet kan ikke godkendes igen.

1. Gå til **Agenter** eller **Identiteter**, og vælg **Godkendt**.
2. Klik på posten for at åbne den.
3. Klik på **Tilbagekald**.
4. Klik på **Bekræft**.

En tilbagekaldt agent flyttes til listen **Tilbagekaldt**. En tilbagekaldt identitet flyttes til listen **Afvist**.

## Genverificér en enhed { #re-verify-a-device }

En genverificering kontrollerer en godkendt agent eller identitet igen og opdaterer tidspunktet for den seneste verificering.

1. Gå til **Agenter** eller **Identiteter**, og vælg **Godkendt**.
2. Klik på posten for at åbne den.
3. Klik på **Verificér igen**.

**Sidst verificeret** under **Generelle oplysninger** viser det nye tidspunkt.

## Godkend automatisk { #approve-automatically }

Du kan lade serveren godkende enhedsidentiteter uden manuel gennemgang, når de kommer fra en agent, du allerede har godkendt. Selve agenterne godkendes altid af en person.

1. Gå til **Indstillinger > Identitet**.
2. Slå **Automatisk godkendelse** til.

Mens indstillingen er slået til, godkendes nye identiteter fra godkendte agenter, efterhånden som de kommer ind. Indstillingen er slået fra som standard. Se [Onboard enheder automatisk](../app/autonomousDeviceOnboarding.md).

## Se også { #see-also }

- [Identitetens livscyklus](identity-lifecycle.md)
- [Rotér enhedsidentiteter](identity-rotation.md)
- [Organisér identiteter med tags](tags.md)
- [Opret og registrér en identitet](../zero-trusttotrustedIdentityforyourIoTDevice.md)
