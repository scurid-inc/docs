# Rotér enhedsidentiteter { #rotate-device-identities }

!!! warning "Beta"
    Tilgængelig i v26.1.3 beta-builds. Detaljer kan ændre sig inden den generelle udgivelse.

Opsæt en rotationspolitik, så en agent udskifter sin identitet efter en tidsplan, og følg historikken fra den oprindelige identitet til den aktuelle.

## Sådan fungerer rotation { #how-rotation-works }

En rotationspolitik tilhører én agent og gælder for agentens egen identitet. En agent uden politik beholder sin identitet og roterer aldrig.

Når en politik er gemt, sker følgende, uden at du skal foretage dig mere:

1. Serveren leverer politikken til agenten. Agenten modtager den, når den forbinder, og igen hver gang du ændrer den.
2. Når rotationen skal begynde, opretter agenten en ny identitet og registrerer den på serveren med angivelse af den identitet, den erstatter.
3. Serveren kontrollerer, at anmodningen kommer fra indehaveren af begge identiteter, deaktiverer den erstattede identitet og godkender den nye.
4. Serveren flytter politikken til den nye identitet, så den næste rotation planlægges ud fra den.
5. Agenten skifter til den nye identitet og genstarter.

Agenten bliver på listen **Approved** hele vejen igennem. Du skal ikke godkende den nye identitet manuelt.

Tidsplanen regnes fra det tidspunkt, hvor politikken første gang blev gemt for den aktuelle identitet. Hvis du redigerer politikken senere, flytter det ikke startpunktet. Efter en rotation regnes tidsplanen fra rotationen.

Politikken giver tre datoer:

| Dato | Hvornår | Hvad sker der |
|---|---|---|
| Starts | **Rotate every** minus **Start rotation before** | Agenten begynder udskiftningen. |
| Due | **Rotate every** | Identiteten har nået sin tilsigtede levetid. |
| Forced | **Rotate every** plus **Force rotation after overdue** | Udskiftningen gennemtvinges, hvis den ikke er sket endnu. |

Hvis f.eks. **Rotate every** er sat til 90 dage, **Start rotation before** til 7 dage og **Force rotation after overdue** til 3 dage, giver en politik gemt den 1. januar: start 25. marts, forfald 1. april, tvungen rotation 4. april.

## Før du begynder { #before-you-begin }

- Du skal være logget ind som administrator for at gemme en politik.
- Agenten skal være godkendt. Politikken leveres kun til godkendte agenter.
- Agenten skal kunne nå serverens MQTT-port, som standard `8883`. Politikken leveres over den forbindelse. Se [Porte](../reference/ports.md).

## Opsæt en rotationspolitik { #set-a-rotation-policy }

1. Gå til **Agents**, og åbn agenten.
2. Vælg fanen **General info**, og rul ned til **IDENTITY ROTATION**.
3. Indtast antallet af dage for **Rotate every**, **Start rotation before**, **Force rotation after overdue** og **Accept replaced identity for**.
4. Lad **Algorithm** stå på **ECDSA**.
5. Klik på gem-ikonet ved siden af overskriften **IDENTITY ROTATION**.

Appen viser "Identity rotation saved". **Next rotation** viser de tre datoer, for eksempel `Starts 25/03/2027 · Due 01/04/2027 · Forced 04/04/2027`, og panelet **Identity lineage** vises under felterne.

Hvis du ændrer politikken senere, kontrollerer agenten med det samme, om en rotation nu skal ske ifølge de nye værdier.

Hver ændring af en politik registreres i identitetsloggen.

## Politikkens felter { #policy-fields }

Alle varigheder angives i hele dage.

| Felt | Betydning | Tilladte værdier |
|---|---|---|
| **Rotate every** | Hvor længe en identitet bruges, før agenten udskifter den. | 1 eller mere |
| **Start rotation before** | Hvor tidligt agenten begynder udskiftningen, så den nye identitet er klar i tide. | 0 eller mere og mindre end **Rotate every** |
| **Force rotation after overdue** | Hvor længe en identitet må forblive i brug efter sin forfaldsdato, før udskiftningen gennemtvinges. | 0 eller mere |
| **Algorithm** | Nøglealgoritmen for den identitet, der oprettes ved næste rotation. | **ECDSA** |
| **Accept replaced identity for** | Hvor længe den erstattede identitet stadig kan bruges efter en rotation. | 0 eller mere |
| **Next rotation** | Skrivebeskyttet. Start-, forfalds- og tvangsdatoen, regnet fra det tidspunkt, hvor politikken første gang blev gemt for denne identitet. Datoer i fortiden betyder, at rotationen allerede skal ske. Viser "Not set", når der ikke er gemt en politik. | |

Appen viser disse fejl ved siden af et felt:

| Meddelelse | Årsag |
|---|---|
| "At least 1 day" | **Rotate every** er tomt eller 0. |
| "Shorter than Rotate every" | **Start rotation before** er lig med eller større end **Rotate every**. |
| "Whole days" | Feltet er tomt eller ikke et helt tal. |

Hvis det ikke lykkes at gemme, og du får meddelelsen "Only an administrator can change identity rotation", skal du logge ind med en administratorkonto.

## Se identitetshistorikken { #view-identity-lineage }

Panelet **Identity lineage** viser, hvor agentens aktuelle identitet stammer fra, og hvornår den bliver udskiftet.

1. Gå til **Agents**, og åbn agenten.
2. Vælg fanen **General info**, og rul ned under felterne i **IDENTITY ROTATION**.

Panelet vises, når en politik er gemt. Det indeholder op til fire bokse:

| Boks | Viser |
|---|---|
| **POLICY** | Rotationsintervallet, hvornår politikken blev gemt, og af hvem. |
| **ORIGINAL IDENTITY** | Den identitet, som den aktuelle har erstattet, markeret **Deactivated**, med tidspunktet for rotationen. Vises kun, efter at en rotation har fundet sted. |
| **CURRENT IDENTITY** | Den identitet, agenten bruger nu, markeret **Active**, og siden hvornår. |
| **NEXT ROTATION** | Forfaldsdatoen for den næste rotation, markeret **Scheduled**, med dens start- og tvangsdato. Vises kun, mens startdatoen ligger i fremtiden. |

Identiteter vises forkortet i panelet. Hold markøren over en af dem for at se den fulde DID.

Data, som den erstattede identitet signerede, før den blev deaktiveret, kan stadig verificeres. Se [Identitetens livscyklus](identity-lifecycle.md#deactivated-and-compromised).

## Rotation efter en kompromittering { #rotation-after-a-compromise }

En planlagt rotation udskifter en sund identitet. Hvis du mener, at en enheds private nøgle er blevet eksponeret, skal du ikke vente på tidsplanen. Med serverens API kan en administrator markere identiteten som kompromitteret med `MarkDIDCompromised`, gennemgå, hvad den har signeret, med `GetCompromisedDIDReport` og godkende en erstatning med `ApproveNewDIDAfterCompromise`. Disse handlinger er ikke tilgængelige i appen.

!!! note "Kladde"
    Dette afsnit er under udarbejdelse.

## Hvad ældre agenter gør { #what-older-agents-do }

!!! note "Kladde"
    Dette afsnit er under udarbejdelse.
