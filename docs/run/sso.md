---
title: "Single sign on"
---

# Single sign on

Let people sign in with the account they already have, through OpenID Connect. This needs [HTTPS](/install/https/).

## Add a provider

1. Sign in as an admin and open Settings, then Sign in.
2. Click "Add provider".
3. Copy the redirect address. For the first provider it is `https://freshboot.example.com/api/v1/auth/sso/login/callback`.
4. Make a client at your provider with that redirect address, as below.
5. Fill in the issuer, client id and secret, and save.
6. Click "Test". It checks the address, the keys, the clock, the client and the redirect address.

"Make accounts" gives somebody new an account at their first sign in. Without it only people who linked their account may sign in. "Email domains" lets in only people with a confirmed email there.

A person with an account here already is not merged by email. They sign in and link the provider in their profile.

## Roles from groups

Fill in groups under "Roles from groups" and the groups decide the role at every sign in. The highest one counts, and without a match the person gets the default role. "Claim" names where the provider lists the groups, `groups` by default. The last admin always stays an admin.

## Authentik

1. In the admin interface, open Applications, Applications and click "New Application".
2. Pick "OAuth2/OIDC" as the provider type and put the redirect address under "Redirect URIs".
3. The issuer is `https://authentik.example.com/application/o/<application slug>/`.

Authentik's `profile` scope includes the groups. Since Authentik 2025.10 it says emails are not confirmed, so "Email domains" refuses everyone unless you change the email scope mapping. See [Authentik's docs](https://docs.goauthentik.io/add-secure-apps/providers/oauth2/).

## Keycloak

1. In your realm, make a client with client authentication on and the standard flow. Put the redirect address under "Valid redirect URIs".
2. The secret is on the client's "Credentials" tab.
3. The issuer is `https://keycloak.example.com/realms/<realm>`.
4. For roles from groups, open the client's dedicated client scope, add a mapper of type "Group Membership", set the token claim name to `groups`, turn "Full group path" off and keep "Add to ID token" or "Add to userinfo" on.

## Google

1. In the Google Cloud console, open the [Clients page](https://console.developers.google.com/auth/clients), click "Create Client" and pick "Web application".
2. Add the redirect address under the authorized redirect URIs.
3. The issuer is `https://accounts.google.com`.

Google sends no groups, so roles come from the default role or are set by hand. Set "Email domains" to your domain, or everyone with a Google account can get in when "Make accounts" is on.

## GitHub

GitHub has no OpenID Connect for signing in, so put a broker in between, like [Dex](https://dexidp.io/docs/connectors/github/), Authentik or Keycloak. Freshboot then signs in at the broker.

With Dex:

1. Make an OAuth app on GitHub with the callback address `https://dex.example.com/dex/callback`.
2. Run Dex with a config like this one. Make the secret long and random.

```yaml
issuer: https://dex.example.com/dex
storage:
  type: sqlite3
  config:
    file: /var/dex/dex.db
web:
  http: 0.0.0.0:5556
staticClients:
  - id: freshboot
    name: Freshboot
    secret: change-me
    redirectURIs:
      - https://freshboot.example.com/api/v1/auth/sso/login/callback
connectors:
  - type: github
    id: github
    name: GitHub
    config:
      clientID: your-github-client-id
      clientSecret: your-github-client-secret
      redirectURI: https://dex.example.com/dex/callback
      orgs:
        - name: your-org
```

3. In Freshboot use the issuer `https://dex.example.com/dex`, the client id `freshboot` and the secret, and add `groups` to the scopes. Teams of your organization then show as groups like `your-org:team`.

Only members of `your-org` get in. Without `orgs`, every GitHub account does.

## Only single sign on

Once an admin has signed in through a provider, password sign in can be turned off under Settings, Sign in. If that locks everyone out, run this on the server:

```bash
docker exec freshboot freshboot-server allow-passwords
```

Two step codes are not asked after single sign on, unless you turn that on.
