---
project: '[[<% tp.app.workspace.getActiveFile()?.parent.name === "Projects" ? tp.app.workspace.getActiveFile().basename : (await tp.user.promptFile(tp, "project")).basename %>]]'
type: issue
---
# Description
# Mentions
```dataview
TABLE WITHOUT ID line.link as Mention, regexreplace(display(line.text), "^\s*" + display(this.file.link) + "\s*", "") as Note
FROM [[#]]
FLATTEN file.lists as line
WHERE line.outlinks AND contains(line.outlinks, [[]])
SORT file.mtime
```
