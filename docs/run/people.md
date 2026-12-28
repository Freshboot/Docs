---
title: "People and roles"
---

# People and roles

Add people to your Freshboot and decide what they can do.

## Roles

| Role   | Can                                             |
| ------ | ----------------------------------------------- |
| Viewer | Look at tests and results                       |
| Member | Also open tests, add apps and share             |
| Admin  | Also manage people, systems, hosts and settings |

Everyone sees the tests and apps of others, unless they are marked "Only I and admins can see it". Only the owner and admins can change them.

## Add someone

1. Open Settings, then People and invites.
2. Under "Invite a person", pick the role and how long the link works, then click "Create invite link".
3. Give the link to the person yourself. Freshboot sends no mail. It works once.

The first account is made in the browser right after the install and is an admin.

## Passwords and codes

A password has at least 10 characters. Under Settings, Password and codes, each person can turn on two step codes from an authenticator app, with 10 backup codes. After wrong tries, sign in waits longer each time.

When someone forgets their password, an admin makes a password reset link from the menu of the person. Admins can also reset the two step codes there.

On the server, without signing in:

```bash
docker exec freshboot freshboot-server reset-password <user>
docker exec freshboot freshboot-server reset-codes <user>
```

`reset-password` prints a path like `/reset#...`. Open it on the address of your Freshboot. It works once, for a day.

## Remove someone

Disable the account to stop them signing in, or delete it. Deleting ends their sessions, API keys and share links. Their apps and tests can stay without an owner, go to someone else or be deleted.

## Sessions and audit log

Settings, Sessions shows where you are signed in. The audit log under Settings lists every change, who made it and from where, and checks that nobody edited the list. Admins can export it as CSV or JSON lines.
