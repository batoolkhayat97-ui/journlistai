export const writerPath = '/ai-article-writer'
export const articleEditorPath = (id) => (id ? writerPath + '/' + encodeURIComponent(id) : writerPath)
