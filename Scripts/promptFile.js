module.exports = async function (tp, type) {
    const files = app.vault.getMarkdownFiles().filter(file => { 
      const fm = app.metadataCache.getFileCache(file)?.frontmatter; 
      return fm && fm.type === type; 
    }); 
    const names = files.map(file => file.basename); 
    return await tp.system.suggester(names, files);
}