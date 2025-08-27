---
project: "[[IoT at DropsA]]"
type: issue
---
# Description
The market is full of IoT products. Find products and categories and learn about how they could be integrated with DropsA products and DropsA North America's customers' technologies in their facilities.
# Mentions
```dataview
TABLE WITHOUT ID line.link as Mention, regexreplace(display(line.text), "^\s*" + display(this.file.link) + "\s*", "") as Note
FROM [[#]]
FLATTEN file.lists as line
WHERE line.outlinks AND contains(line.outlinks, [[]])
SORT file.mtime
```
