---
title: Building or Recovering a Data Center
weight: 50
---
## Introduction

Recovering or building a data center is very involved...  FIXME: More to be added...


## Part 1: Physical Location

FIXME: To be added


## Part 2: Racks and Power

FIXME: To be added


## Part 3: Internet connection and Networking Kit

FIXME: To be added

{{< catlist "DC-Rebuild-Part3" >}}


## Part 4: Hypervisor Servers and Storage

Is something like this useful?
```mermaid {align="center" zoom="true"}
graph LR;
  Storage --> ESXi
  ESXi --> vCenter
```


Build the SAN and ESXi Hypervisor Servers:

{{< catlist "DC-Rebuild-Part4" >}}


## Part 5: VM Build Infrastructure

Build Foreman, DNS, and an admin server for Ansible:

{{< catlist "DC-Rebuild-Part5" >}}


## Part 6: Base VMs

Build base VMs like Postfix, Opsview, etc.:

{{< catlist "DC-Rebuild-Part6" >}}


## Part 7: More VMs

Build base VMs like Postfix, Opsview, etc.:

{{< catlist "DC-Rebuild-Part7" >}}


## Part 8: Tenant VMs

Build tenant VMs:

{{< catlist "DC-Rebuild-Part8" >}}


## Part 9: More?

FIXME: To be added?
