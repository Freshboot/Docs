---
title: "Limits"
---

# Limits

How many machines can run, for how long, and what members may do. Admins set this under Settings, Limits.

| Limit                                                    | At first |
| -------------------------------------------------------- | -------- |
| Machines per person                                      | 10       |
| Machines in total                                        | 50       |
| Longest life in minutes                                  | 120      |
| Idle limit in minutes                                    | 20       |
| Idle limit for keys, for machines opened with an API key | 10       |
| Largest app file                                         | 4096 MB  |
| Room for apps                                            | 50 GB    |
| Days to keep pull request builds                         | 14       |

Machines over the limit wait in line. So do machines that don't fit in the memory or disk of any host. They start by themselves when one closes.

A machine closes when nobody used it for the idle limit, or when its life is over. It warns first, and "Keep open longer" extends it.

## For members only

Under "Limits for everyone but admins" you can set a smaller number of machines and life, the largest machine memory, and whether members may open Windows, add apps from links, or share with people who have no account.

## Results

Under Settings, Server you set if screens are recorded, how many days results are kept (30 at first) and how much room they may take (50 GB at first).

## Memory on the server

`FRESHBOOT_MEMORY_MB` limits how much memory all machines on a host may claim. You can also limit one host from its menu on the Systems page.
