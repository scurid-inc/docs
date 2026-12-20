# Organisér identiteter med tags { #organize-identities-with-tags }

Opret tags, og tildel dem til identiteter, så du kan finde og gruppere enheder.

Et tag er en kort etiket som `warehouse` eller `line3`. Tags deles på tværs af serveren: Når et tag findes, kan du tildele det til enhver identitet. En identitet kan have flere tags.

## Opret et tag { #create-a-tag }

1. Gå til **Identities**, og åbn en vilkårlig identitet.
2. Klik på tag-ikonet. Dets tooltip er **Add tag**.
3. Vælg **Create Tag**.
4. Skriv tagnavnet i dialogboksen **Create New Tag**. Hvis du vil oprette flere tags på én gang, skal du adskille dem med kommaer, for eksempel `warehouse,line3`.
5. Klik på **Create tag**.

Brug kun bogstaver og cifre, og ingen mellemrum i et navn. Hvis et navn indeholder andre tegn, viser dialogboksen "Only alphanumeric characters and comma are allowed".

Når du opretter et tag, bliver det ikke tildelt. Tagget kan nu tildeles denne eller enhver anden identitet.

## Tildel et tag til en identitet { #assign-a-tag-to-an-identity }

1. Gå til **Identities**, og åbn identiteten.
2. Klik på tag-ikonet, og vælg derefter **Assign Tags**.
3. Vælg et eller flere tags på listen i dialogboksen **Assign Tags**. Tags, som identiteten allerede har, er valgt på forhånd.
4. Klik på **Assign tags**.

De tildelte tags vises i rækken **Tags** på identitetens fane **General info**. En identitet uden tags viser "0 Tags found".

## Find identiteter efter tag { #find-identities-by-tag }

1. Gå til **Identities**.
2. Vælg den status, du vil søge i: **Approved**, **Pending** eller **Rejected**.
3. Skriv tagnavnet i søgefeltet med teksten **Search identities by name or tag**.

Listen viser de identiteter, der har det pågældende tag, sammen med identiteter, hvis navn indeholder den tekst, du har skrevet. Skriv hele tagnavnet. En del af et tagnavn giver ikke noget match.

## Slet et tag { #delete-a-tag }

Sådan fjerner du et tag fra en identitet:

1. Gå til **Identities**, og åbn identiteten.
2. Find tagget i rækken **Tags** på fanen **General info**.
3. Klik på slet-ikonet på tagget. Dets tooltip er **Delete**.

Tagget fjernes kun fra denne identitet. Andre identiteter beholder det, og det er fortsat tilgængeligt i dialogboksen **Assign Tags**.

Appen sletter ikke et tag fra serveren.
