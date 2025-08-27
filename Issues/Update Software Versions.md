---
project: "[[Nutanix In-Place Conversion and Veeam Reconfiguration]]"
type: issue
---
# Description
The conversion from ESXi to AHV hypervisor requires the VMWare and Nutanix software to be up-to-date.
# Log

| Type | Created | Comment                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |     |     |     |
| ---- | ------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --- | --- | --- |
|      |         | There are newer versions for both Nutanix and VMWare; however, we are limited by the licensing we have. VMWare now has ESXi 8.x while we are still on ESXi 7.x. Nutanix has AOS 7.x while we are still on 6.x while other features are out of date, like Prism Central.<br><br>I am making my best effort to update the Nutanix software as much as possible while staying compatible. I enabled microservices. That makes it impossible to upgrade from pc.2022.6.0.8 to pc.2022.6.0.12, both of which are EOL.<br><br>Performing inventory ran successfully for the first time on Prism Central in LCM. Running the pre-check and the upgrade will likely fail based on prior attempts; however prior attempts did not use LCM. |     |     |     |

# Mentions
```dataview
TABLE WITHOUT ID line.link as Mention, regexreplace(display(line.text), "^\s*" + display(this.file.link) + "\s*", "") as Note
FROM [[#]]
FLATTEN file.lists as line
WHERE line.outlinks AND contains(line.outlinks, [[]])
SORT file.mtime
```