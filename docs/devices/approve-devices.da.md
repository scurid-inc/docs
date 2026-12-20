# Godkend, tilbagekald og genverificér enheder { #approve-revoke-and-re-verify-devices }

Gennemgå afventende agenter og identiteter i appen, og beslut, hvilke enheder der er betroede.

En enhed bliver betroet i to trin. Du godkender først Edge Agent og derefter de identiteter, som agenten registrerer. Agenter vises under **Agents** og identiteter under **Identities**.

## Før du begynder { #before-you-begin }

- Edge Agent skal køre på enheden og pege mod din server. Se [Installér Edge Agent](install-edge-agent.md).
- Din bruger skal have en rolle, der tillader ændringer af enheder. Se [Roller](../app/user_group_mgmt.md).

## Statusser for agenter og identiteter { #agent-and-identity-statuses }

Begge sider grupperer deres poster efter status. Vælg en status øverst på listen for at se dens poster og antallet for hver status.

| Side | Status | Betydning | Mulige handlinger |
|---|---|---|---|
| **Agents** | **Pending** | Agenten har anmodet om registrering og venter på din beslutning. | **Approve** |
| **Agents** | **Approved** | Agenten er betroet. | **Reverify**, **Revoke** |
| **Agents** | **Revoked** | Tilliden er trukket tilbage. Agenten kan ikke godkendes igen. | Ingen |
| **Identities** | **Pending** | Identiteten er registreret af en enhed og venter på din beslutning. | **Approve**, **Reject** |
| **Identities** | **Approved** | Identiteten er betroet. | **Reverify**, **Revoke** |
| **Identities** | **Rejected** | Identiteten blev afvist, mens den afventede, eller tilbagekaldt efter godkendelse. | Ingen |

Se [Identitetens livscyklus](identity-lifecycle.md) for alle de tilstande, en identitet kan være i.

## Godkend en afventende agent { #approve-a-pending-agent }

1. Gå til **Agents**, og vælg **Pending**.
2. Klik på agenten for at åbne den.
3. Gennemgå agenten. **General info** viser dens identitet og version, og **Context** viser de hardware- og netværksoplysninger, som agenten sendte med sin anmodning.
4. Klik på **Approve**.

Agenten flyttes til listen **Approved**. Enheden får besked om godkendelsen, næste gang agenten checker ind.

## Godkend eller afvis en identitet { #approve-or-reject-an-identity }

1. Gå til **Identities**, og vælg **Pending**.
2. Klik på identiteten for at åbne den.
3. Gennemgå **General info** og **Context**. **Agent Identity** viser, hvilken agent der har registreret den.
4. Valgfrit: Vælg **Store locally** for kun at registrere godkendelsen på din Scurid Server.
5. Klik på **Approve**, eller klik på **Reject** og derefter på **Confirm**.

En godkendt identitet flyttes til listen **Approved**. En afvist identitet flyttes til listen **Rejected** og kan ikke godkendes igen.

Hvis agenten tilhører en organisation med en grænse for antal identiteter pr. agent, kontrollerer appen grænsen, når du godkender:

- Hvis godkendelsen vil bruge en stor del af agentens resterende budget, viser appen **Identity budget warning**. Klik på **Approve** for at fortsætte.
- Hvis agenten har nået sin grænse, afvises godkendelsen.

Se [Organisationer](../app/organisation.md) for at ændre grænsen.

## Godkend eller tilbagekald flere ad gangen { #approve-or-revoke-in-bulk }

Du kan udføre en handling på flere agenter eller identiteter på én gang.

1. Gå til **Agents** eller **Identities**.
2. Vælg **Pending** for at godkende poster eller **Approved** for at tilbagekalde dem.
3. Markér afkrydsningsfeltet på hver post, du vil have med. En bjælke viser, hvor mange der er valgt.
4. Klik på **Approve** eller **Revoke** i bjælken.
5. Bekræft i dialogboksen.

Et statuspanel viser, hvor mange poster der er behandlet. Kontrollen af identitetsbudgettet gælder også for massegodkendelser.

## Tilbagekald en enhed { #revoke-a-device }

En tilbagekaldelse trækker tilliden tilbage fra en godkendt agent eller identitet.

!!! warning
    En tilbagekaldelse kan ikke fortrydes. En tilbagekaldt agent eller identitet kan ikke godkendes igen.

1. Gå til **Agents** eller **Identities**, og vælg **Approved**.
2. Klik på posten for at åbne den.
3. Klik på **Revoke**.
4. Klik på **Confirm**.

En tilbagekaldt agent flyttes til listen **Revoked**. En tilbagekaldt identitet flyttes til listen **Rejected**.

## Genverificér en enhed { #re-verify-a-device }

En genverificering kontrollerer en godkendt agent eller identitet igen og opdaterer tidspunktet for den seneste verificering.

1. Gå til **Agents** eller **Identities**, og vælg **Approved**.
2. Klik på posten for at åbne den.
3. Klik på **Reverify**.

**Last Verified** under **General info** viser det nye tidspunkt.

## Godkend automatisk { #approve-automatically }

Du kan lade serveren godkende enhedsidentiteter uden manuel gennemgang, når de kommer fra en agent, du allerede har godkendt. Selve agenterne godkendes altid af en person.

1. Gå til **Settings > Identity**.
2. Slå **Auto Approve** til.

Mens indstillingen er slået til, godkendes nye identiteter fra godkendte agenter, efterhånden som de kommer ind. Indstillingen er slået fra som standard. Se [Onboard enheder automatisk](../app/autonomousDeviceOnboarding.md).

## Se også { #see-also }

- [Identitetens livscyklus](identity-lifecycle.md)
- [Rotér enhedsidentiteter](identity-rotation.md)
- [Organisér identiteter med tags](tags.md)
- [Opret og registrér en identitet](../zero-trusttotrustedIdentityforyourIoTDevice.md)
