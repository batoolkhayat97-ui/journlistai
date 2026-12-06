import ArticleContentRenderer from './ArticleContentRenderer.jsx'
import ArticleReferences from './ArticleReferences.jsx'

export default function ArticlePreviewContent({ body, references }) {
  return (
    <div className="mb-6 space-y-6">
      <ArticleContentRenderer body={body} references={references} />
      <ArticleReferences references={references} preview />
    </div>
  )
}
