import { BrowserRouter, Route, Routes, useParams } from 'react-router'
import { SiteLayout } from '../components/layout/SiteLayout'
import { pageGroups } from '../data/pages'
import { PagePlaceholder } from '../pages/PagePlaceholder'

function ArticleDetail() {
  const { slug } = useParams()
  return (
    <PagePlaceholder
      title="Article detail"
      description={`Placeholder for article “${slug}”.`}
    />
  )
}

export function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<SiteLayout />}>
          {pageGroups.flatMap(({ pages }) =>
            pages.map(({ path, title }) => (
              <Route
                key={path}
                path={path}
                element={<PagePlaceholder title={title} />}
              />
            )),
          )}
          <Route path="/articles/:slug" element={<ArticleDetail />} />
          <Route
            path="*"
            element={
              <PagePlaceholder
                title="Page not found"
                description="Use the site navigation to find a page."
              />
            }
          />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
