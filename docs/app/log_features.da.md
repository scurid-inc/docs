Som i enhver anden applikation er logning en væsentlig del af Scurid. Der lægges desuden særlig vægt på at logge kritiske handlinger på identiteten, f.eks. godkendelse, afvisning osv. af en identitet  

Logge vises direkte i appen og gemmes i Scurid Backend. Ud over at kritiske handlinger logges, bliver loggene også signeret og kan verificeres efter behov for at forhindre enhver form for manipulation.

Logge er opdelt i to hovedkategorier :

* Applikationslog (App), som grundlæggende er et sæt driftsposter fra Scurid Platform App-applikationen
* Identitetslog, som registreres specifikt, når en bruger eller backenden behandler identitetsworkflowet


## Få adgang til App-logge { #access-app-logs }

1. Start appen, og åbn menuen Logs i venstre side ![Logge](../img/v26-1-3/logs-menu-dark.png#only-dark) ![Logge](../img/v26-1-3/logs-menu-light.png#only-light)
2. Klik på **App** ![AppLogge](../img/v26-1-3/app-log-dark.png#only-dark) ![AppLogge](../img/v26-1-3/app-log-light.png#only-light)
3. App-logge er kategoriseret under følgende logniveauer ![Logniveauer](../img/v26-1-3/app-log-levels-dark.png#only-dark) ![Logniveauer](../img/v26-1-3/app-log-levels-light.png#only-light)
4. Logge filtreres automatisk med et glidende vindue på 7 dage, som kan justeres i dato- og tidswidgetten ![widget](../img/v26-1-3/log-edit-time-dark.png#only-dark) ![widget](../img/v26-1-3/log-edit-time-light.png#only-light)
5. Søg med fritekstsøgefeltet ![søgning](../img/v26-1-3/log-search-dark.png#only-dark) ![søgning](../img/v26-1-3/log-search-light.png#only-light)

## Få adgang til identitetslogge { #access-identity-logs }
1. Klik på Identity under menuen Logs for at få vist identitetslogge fra de seneste 14 dage ![Identitetslog](../img/v26-1-3/identity-log-dark.png#only-dark) ![Identitetslog](../img/v26-1-3/identity-log-light.png#only-light)
2. Identitetsloggen indeholder alle de workflowhandlinger, der er udført på identiteten. Hver af disse handlinger er signeret med platformsidentiteten, som er den unikke identitet, der er bundet til hver kundes installation af Scurid-backenden. Søg i loggen med ![Søgefelt](../img/v26-1-3/identity-log-search-dark.png#only-dark) ![Søgefelt](../img/v26-1-3/identity-log-search-light.png#only-light)
3. Hver side viser 100 poster, medmindre du vælger en større sidestørrelse. Se flere ved at gå til den næste ![side](../img/v26-1-3/log-pagination-dark.png#only-dark) ![side](../img/v26-1-3/log-pagination-light.png#only-light) 
