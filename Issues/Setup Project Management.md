---
project: '[[Configuring Obsidian]]'
type: issue
---
# Description
Obsidian makes note taking possible. I need to come up with templates and structure for a smooth workflow and later recollection of project history.
# Mentions
```dataview
TABLE WITHOUT ID line.link as Mention, regexreplace(display(line.text), "^\s*" + display(this.file.link) + "\s*", "") as Note
FROM [[#]]
FLATTEN file.lists as line
WHERE line.outlinks AND contains(line.outlinks, [[]])
SORT file.mtime
```

