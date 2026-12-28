---
title: "Network"
---

# Network

What a machine can reach, how to see what it contacted and how to test on a bad line.

## What a machine can reach

A machine can use the internet. It can't reach the server Freshboot runs on, other machines, your private network or cloud metadata addresses. Outgoing mail on port 25 is blocked. There is no IPv6 and ping does not work.

An admin can let machines reach a private address they need, under Settings, Network defaults. That is where a rule for your own test server goes.

To open a test without any network, pick "No network" under Options. The file itself does not go through the network, so installing works too, unless the app has to download more packages.

## A bad or broken line

While a test runs, open the Network tab and pick one for every machine or for one:

| Name      | Delay                       | Loss | Down and up           |
| --------- | --------------------------- | ---- | --------------------- |
| Normal    | none                        | none | no limit              |
| Offline   | everything is dropped       |      |                       |
| Slow 3G   | 400 ms                      | none | 400 and 400 kbit/s    |
| 4G        | 170 ms                      | none | 9000 and 9000 kbit/s  |
| Bad Wi-Fi | 40 ms, with jitter of 60 ms | 3%   | 5000 and 2000 kbit/s  |
| Satellite | 600 ms                      | none | 25000 and 3000 kbit/s |

"Custom" sets delay, jitter, packet loss and speed yourself. A change takes effect right away, also on open connections.

## What it contacted

The Network tab lists every site a machine contacted and every connection it tried, with its size and whether it was blocked. The content is never kept.

A system contacts some sites on its own, like update servers. Freshboot notes them when it builds the system and marks them apart. This can miss some, and it can't say which program made a connection. Encrypted DNS and hidden server names can leave only an address.

![The Network tab of a machine with the sites it contacted, one of them blocked](/img/shots/network-light.webp#light)
![The Network tab of a machine with the sites it contacted, one of them blocked](/img/shots/network-dark.webp#dark)
