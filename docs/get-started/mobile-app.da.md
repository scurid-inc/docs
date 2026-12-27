# Brug Scurid App på iPhone og iPad { #use-the-scurid-app-on-iphone-and-ipad }

!!! note "Tilgængelighed"
    Scurid-appen til iPhone er generelt tilgængelig fra v26.1.3.0 i Danmark, Tyskland, Japan og Korea.

    Hent den i App Store: [Scurid i App Store](https://apps.apple.com/dk/app/scurid/id6826872327). Den kræver iOS 17.0 eller nyere.

Forbind mobilappen til din server ved at scanne en QR-kode, der genereres i desktop-appen, og log derefter ind med din eksisterende konto.

## Før du begynder { #before-you-begin }

- Du skal bruge Scurid App til desktop, forbundet til den server, du vil bruge på mobilen.
- Du skal have en brugerkonto på den server. QR-koden indeholder kun serverens adresse og port. Den logger dig ikke ind.
- Din iPhone eller iPad skal kunne nå den serveradresse og port, der vises i desktop-appen.

## Generér QR-koden til forbindelsen { #generate-the-connection-qr-code }

1. Gå til **Settings > General** i desktop-appen.
2. Kontrollér, at **URL** og **Port** viser den adresse, som din iPhone eller iPad skal bruge for at nå serveren.
3. Klik på **Generate QR code for mobile app**.

En dialogboks med titlen **Scan this with your Scurid mobile app** viser QR-koden. Lad den stå åben, mens du scanner.

Hvis du allerede bruger mobilappen på en anden enhed, kan du vise koden dér i stedet: Gå til **Settings > Server connection**, og tryk på **Generate QR code**.

## Scan koden, og log ind { #scan-the-code-and-sign-in }

1. Åbn Scurid App på din iPhone eller iPad.
2. Tryk på **Change server information** på loginskærmen.
3. Tryk på **Scan server QR**, og scan koden på din computerskærm. Du kan også vælge et gemt billede af koden.
4. Kontrollér den **Server address** og **Port**, der er udfyldt, og fortsæt derefter.
5. Log ind med **Master Passphrase** eller **Username & Password**, på samme måde som du gør på desktop.

Efter en vellykket scanning viser appen "Server details filled in. Review them, then continue."

Hvis du er blevet inviteret til serveren og endnu ikke har oprettet din konto, skal du trykke på **Accept your invitation** på loginskærmen. Skærmen **Server Configuration**, der følger, har den samme knap **Scan server QR**.

## Det kan du på mobilen { #what-you-can-do-on-mobile }

Mobilappen har fire faner.

| Fane | Det kan du |
|---|---|
| **Agents** | Søg, filtrér efter organisation, og sortér agenter. Åbn en agent for at se **Overview**, **General info**, **Context**, **Camera**, **Video delivery**, **Identities**, **User Access**, **Organization** og dens runtime-flag. Brug **Agent actions** til at godkende, genverificere eller tilbagekalde agenten. Vælg flere agenter for at godkende eller tilbagekalde dem samlet. |
| **Identities** | Søg efter navn eller tag. Åbn en identitet for at se dens detaljer, indstille **Store locally** og tildele tags. Vælg flere identiteter for at godkende eller tilbagekalde dem samlet. |
| **Manage** | **Users**, **Roles** og **Organizations**. |
| **Settings** | **Server connection** (SSH-porten og QR-koden til forbindelsen), **Identity approval** (indstillingen **Auto Approve**), **Server** (belastning og kapacitet, for administratorer) og **Log out**. |

![Agents](../img/v26-1-3/ios-agents-dark.png#only-dark){ width=150 }![Agents](../img/v26-1-3/ios-agents-light.png#only-light){ width=150 }
![Identities](../img/v26-1-3/ios-identities-dark.png#only-dark){ width=150 }![Identities](../img/v26-1-3/ios-identities-light.png#only-light){ width=150 }
![Manage](../img/v26-1-3/ios-manage-dark.png#only-dark){ width=150 }![Manage](../img/v26-1-3/ios-manage-light.png#only-light){ width=150 }
![Settings](../img/v26-1-3/ios-settings-dark.png#only-dark){ width=150 }![Settings](../img/v26-1-3/ios-settings-light.png#only-light){ width=150 }

Mobilappen viser også notifikationer fra serveren.

Under **Settings > Server connection** er serverens URL, port og tokenudløb skrivebeskyttede. Hvis du vil forbinde til en anden server, skal du logge ud og derefter trykke på **Change server information** på loginskærmen.

## Fejlfinding { #troubleshooting }

| Meddelelse | Det skal du gøre |
|---|---|
| "This QR code does not contain valid Scurid server details. Your entries have not changed." | Koden er ikke en Scurid-forbindelseskode, eller dens adresse eller port er ikke gyldig. Generér en ny kode fra **Settings > General** i desktop-appen. |
| "QR scanning could not open. Try again or enter your server details manually." | Prøv igen, eller indtast selv **Server address** og **Port**. Brug den **URL** og **Port**, der vises under **Settings > General** på desktop. |
| "No data available to generate QR code." (desktop) | Desktop-appen har ingen forbindelsesoplysninger at lægge i koden. Kontrollér **URL** og **Port** under **Settings > General**. |

Hvis scanningen virker, men du ikke kan logge ind, skal du kontrollere, at din iPhone eller iPad kan nå adressen i koden. En kode, der er genereret, mens desktop-appen er forbundet til `localhost`, virker kun på den computer.
