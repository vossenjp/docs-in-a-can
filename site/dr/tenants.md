---
title: Data Center Tenants
weight: 10
tags:
- Infrastructure
- Tenant
---
## Introduction

What do we run and support?  Does it need HA?  What is the link to other DR recovery documentation?  How soon does it need to be restored?  Who are the contacts and Subject Matter Experts (SMEs)?


## Tenants

| Tenant                    | HA | DR           | Backups | Time-to-restore | SME           | Cust SME                      |
| ---------------------     | -- | ------------ | ------- | --------------- | ------------- | --------                      |
| Thing1                    | ?  | Link         | Link    | ?               | Alice         | Bob                           |
| Thing2                    | ?  | Link         | Link    | ?               | Alice         | Bob                           |

See {{< xref "apps" >}}.


## Infrastructure

This list is incomplete, and should be updated as needed.

| Service                     | HA | DR   | Time-to-restore | SME                  |
| ---------------------       | -- | ---- | --------------- | -------------------- |
| Backup                      | ?  | Link | ?               | Alice                |
| ESXi/vCenter                | ?  | Link | ?               | Bob                  |
| Postfix                     | ?  | Link | ?               | JP                   |
| RANCID                      | ?  | Link | ?               | JP                   |
| Redmine                     | ?  | Link | ?               | {{< contact "JP" >}} |
| Log Retention               | ?  | Link | ?               | Eve                  |
| Windows                     | ?  | Link | ?               | Demons from hell     |

See {{< xref "nodes" >}}.
