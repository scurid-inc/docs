Som i enhver anden applikation er logning en væsentlig del af Scurid. Der lægges desuden særlig vægt på at logge kritiske handlinger på identiteten, f.eks. godkendelse, afvisning osv. af en identitet  

Logge vises direkte i appen og gemmes i Scurid Backend. Ud over at kritiske handlinger logges, bliver loggene også signeret og kan verificeres efter behov for at forhindre enhver form for manipulation.

Logge er opdelt i to hovedkategorier :

* Applikationslog (App), som grundlæggende er et sæt driftsposter fra Scurid Platform App-applikationen
* Identitetslog, som registreres specifikt, når en bruger eller backenden behandler identitetsworkflowet


## Få adgang til App-logge { #access-app-logs }

1. Start appen, og åbn menuen Logs i venstre side ![Logge](../img/logs_menu.png)
2. Klik på **App** ![AppLogge](../img/app_log.png)
3. App-logge er kategoriseret under følgende logniveauer ![Logniveauer](../img/app_log_options.png)
4. Logge filtreres automatisk med et glidende vindue på 7 dage, som kan justeres i dato- og tidswidgetten ![widget](../img/logdatetime_widget.png)

## Få adgang til identitetslogge { #access-identity-logs }
1. Start appen, og åbn menuen Logs i venstre side ![Logge](../img/logs_menu.png)
2. Klik på Identity under menuen Logs for at få vist identitetslogge fra de seneste 14 dage ![Identitetslog](../img/identity_log.png)
3. Logintervallet kan justeres med dato- og tidswidgetten ![widget](../img/logdatetime_widget.png)
4. Identitetsloggen indeholder alle de workflowhandlinger, der er udført på identiteten. Hver af disse handlinger er signeret med platformsidentiteten, som er den unikke identitet, der er bundet til hver kundes installation af Scurid-backenden.
5. Det betyder også, at identitetslogge er manipulationssikrede fra start, uden nogen særlig konfiguration! 
