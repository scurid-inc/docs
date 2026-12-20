Som i enhver anden applikation er logning en væsentlig del af Scurid. Der lægges desuden særlig vægt på at logge kritiske handlinger på identiteten, f.eks. godkendelse, afvisning osv. af en identitet  

Logge vises direkte i appen og gemmes i Scurid Backend. Ud over at kritiske handlinger logges, bliver loggene også signeret og kan verificeres efter behov for at forhindre enhver form for manipulation.

Logge er opdelt i to hovedkategorier :

* Applikationslog (App), som grundlæggende er et sæt driftsposter fra Scurid Platform App-applikationen
* Identitetslog, som registreres specifikt, når en bruger eller backenden behandler identitetsworkflowet


## Få adgang til App-logge { #access-app-logs }

1. Start appen, og åbn menuen Logs i venstre side ![Logge](../img/v25-1-1-0/log_home.png)
2. Klik på **App** ![AppLogge](../img/v25-1-1-0/app_log.png)
3. App-logge er kategoriseret under følgende logniveauer ![Logniveauer](../img/v25-1-1-0/log_level.png)
4. Logge filtreres automatisk med et glidende vindue på 7 dage, som kan justeres i dato- og tidswidgetten ![widget](../img/v25-1-1-0/log_daterange_filter.png)
5. Søg med fritekstsøgefeltet ![søgning](../img/v25-1-1-0/log_search.png)

## Få adgang til identitetslogge { #access-identity-logs }
1. Klik på Identity under menuen Logs for at få vist identitetslogge fra de seneste 14 dage ![Identitetslog](../img/v25-1-1-0/identity_log.png)
2. Identitetsloggen indeholder alle de workflowhandlinger, der er udført på identiteten. Hver af disse handlinger er signeret med platformsidentiteten, som er den unikke identitet, der er bundet til hver kundes installation af Scurid-backenden. Søg i loggen med ![Søgefelt](../img/v25-1-1-0/search_in_id_log.png)
3. Hver side viser 100 poster, medmindre du vælger en større sidestørrelse. Se flere ved at gå til den næste ![side](../img/v25-1-1-0/log_pagination.png) 
