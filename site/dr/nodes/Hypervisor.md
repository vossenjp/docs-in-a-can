---
title: ESXi Hypervisor Servers
categories:
- DC-Rebuild-Part4
tags:
- TODO
- Backedup
- Critical
- Infrastructure
- Hardware
- Hypervisor
- ESXi
---
## System Information

- **Role:** Hypervisor
- **Example System Name:**
- **System Owner:** Team
- **Primary Contact:** {{< contact "TBA" >}}
- **Secondary Contact:** {{< contact "TBA" >}}
- **Last Updated:** 2025-06-16
- **Last Tested:** See [sign-off](#sign-off)
- **TLS:** No / Yes, CA
- **Backup Profile:**
- **MTPD:** 24 hours
- **RTO:** 4 hours
- **RPO:** 24 hours


## System Purpose

The hypervisors run on bare metal hardware and host all of the VMs in the environment.


## Affected Entities

- All automated deployments and configurations
- Infrastructure provisioning workflows
- Security patching and updates
- Monitoring and alerting systems
- DevOps CI/CD pipelines


## Dependencies

- Network connectivity
- Backup infrastructure
- DNS resolution
- Authentication services (LDAP/AD)
- Storage for VM provisioning


## Recovery Scenarios

FIXME, all to be added...


## Post-Recovery Actions

1. Document any issues encountered during recovery
2. Update these recovery procedures based on lessons learned
3. Review backup coverage and frequency
4. Verify monitoring alerts are properly configured
5. Update system inventory documentation
6. Consider improvements to high availability options


## Other References
These may be of interest or provide additional details.

- [Identify your product or search support](https://www.vendor.com/support/home/en-us) FIXME
- [VMware login](https://my.vmware.com/) FIXME


## Sign-off

|               | Date | Person | Notes |
| ------------- | ---- | ------ | ----- |
| Last reviewed |      |        |       |
| Last tested   |      |        |       |
