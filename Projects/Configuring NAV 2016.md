---
type: project
completed: false
---
# Issues
```dataview
TABLE WITHOUT ID file.link as Issue
FROM "Issues"
WHERE project = [[]]
```

```meta-bind-button
style: primary
label: Create New Issue
id: create-issue
icon: plus
actions:  
  - type: templaterCreateNote
    templateFile: "Templates/Issue Template.md"
    folderPath: Issues
    openNote: true
```
