## Scurid App { #scurid-app }

Når dataene er sendt via TLS-forbindelsen, kan du godkende enheden i Scurid App.

Log ind i Scurid App, og åbn fanen `Identities`.
Åbn fanen `Pending` under fanen `Identities`.
Du bør se en registreringsanmodning, hvis den er blevet sendt korrekt til serveren.

![scurid_app_pending](../img/scurid_app_registry_pending.png)

Klik på den enhed, du vil godkende, og klik på approve nederst på siden

![scurid_app_approve](../img/scurid_app_registry_details.png)

Godkendelsesprocessen bruger et par sekunder på at registrere transaktionen i Scurid SSI-tjenesten, som derefter registrerer dataene på en distribueret ledger.

![scurid_app_approval_process](../img/scurid_app_loading_after_approval.png)

Når godkendelsen er gennemført, bør du kunne se en bekræftelse for den pågældende identitet i Scurid App.
Klik et vilkårligt sted uden for dialogboksen for at lukke den.

![scurid_app_after_approval_done](../img/scurid_app_after_approval_done.png)

Den godkendte identitet vises på fanen `Approved`.

![scurid_app_approved_tab](../img/scurid_app_approved_tab.png)
