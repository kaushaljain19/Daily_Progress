

Contact Services - 


| API Purpose                                 | HTTP Method | Endpoint (Base URL:https://api.hubapi.com)               | Description                                       | Docs Link            |
| ------------------------------------------- | ----------- | -------------------------------------------------------- | ------------------------------------------------- | -------------------- |
| Get Contacts List with Filter & Pagination  | POST        | /crm/v3/objects/contacts/search                          | Search contacts with filters, pagination, sorting | Contacts Search API  |
| Get Single Contact by ID                    | GET         | /crm/v3/objects/contacts/{contactId}                     | Get contact details by ID                         | Get Contact by ID    |
| Get Contact Associations (Deals, Companies) | GET         | /crm/v3/objects/contacts/{contactId}/associations/{type} | Get associated deals or companies of contact      | Associations API     |
| Get Accounts List                           | POST        | /crm/v3/objects/companies/search                         | Search companies (accounts) with filters          | Companies Search API |
| Get Single Account by ID                    | GET         | /crm/v3/objects/companies/{companyId}                    | Get company details by ID                         | Get Company by ID    |


| API Purpose    | HTTP Method | Endpoint (Base URL:https://api.hubapi.com) | Description                                    | Docs Link     |
| -------------- | ----------- | ------------------------------------------ | ---------------------------------------------- | ------------- |
| Token Exchange | POST        | /oauth/v1/token                            | Exchange auth code for access & refresh tokens | OAuth Tokens  |
| Token Refresh  | POST        | /oauth/v1/token                            | Refresh access token using refresh token       | OAuth Refresh |


1. Authentication (OAuth 2.0)
OAuth Quickstart Guide (Authorization Flow):
https://developers.hubspot.com/docs/api/oauth-quickstart-guide


2. Contacts Module
Contacts Search API (POST /search):
https://developers.hubspot.com/docs/api/crm/contacts
(Note: Is page par jaane ke baad "Endpoints" tab mein "Search" select karna padega)

Get Contact by ID API (GET /:id):
https://developers.hubspot.com/docs/api/crm/contacts
(Note: Is page par "Endpoints" tab mein "Read" select karna)

Default Contact Properties List (Field Names):
https://knowledge.hubspot.com/contacts/hubspots-default-contact-properties

3. Accounts (Companies) Module
Companies Search API (POST /search):
https://developers.hubspot.com/docs/api/crm/companies

4. Associations (Deals & Companies Link)
Associations API v3 (List Associations):
https://developers.hubspot.com/docs/api/crm/associations

5. General Error Handling
HubSpot API Usage & Error Responses:
https://developers.hubspot.com/docs/api/usage-details



******************************************************************************************************

1. https://developers.hubspot.com/docs/apps/legacy-apps/authentication/oauth-quickstart-guide

- for oauth things ha ye padh li samjh bhi aa gayi 

2. 
