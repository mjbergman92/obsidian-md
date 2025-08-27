---
issue: [[<% tp.app.workspace.getActiveFile()?.parent.name === "Issues" ? tp.app.workspace.getActiveFile()?.name : (await tp.user.promptFile(tp, "issue")).basename %>]]
---
<% await tp.system.prompt("Content: ") %>
<%*
  let title = "Log " + tp.file.creation_date("YYYY-MM-DD") + " From " + tp.app.workspace.getActiveFile()?.name;
  await tp.file.rename(title);
%>
