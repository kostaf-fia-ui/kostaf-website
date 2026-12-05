import { lazy, Suspense } from 'react'
import { BrowserRouter, Navigate, Route, Routes, useParams } from 'react-router'
import { KostafLayout } from '../components/layout/KostafLayout'
import { SiteLayout } from '../components/layout/SiteLayout'
import { pageGroups } from '../data/pages'
import {
  localProgramOverviews,
  programsPath,
  taxcussionPath,
  taxcussionPressPath,
  taxplorePath,
} from '../data/programs'
import { HomePage } from '../pages/HomePage'
import { AboutPage } from '../pages/AboutPage'
import { PagePlaceholder } from '../pages/PagePlaceholder'
import { StudentCornerPage } from '../pages/StudentCornerPage'
import { RecruitmentPage } from '../pages/RecruitmentPage'
import { ProgramsPage } from '../pages/ProgramsPage'
import { TaxcussionPage } from '../pages/TaxcussionPage'
import { TaxcussionPressPage } from '../pages/TaxcussionPressPage'
import { TaxplorePage } from '../pages/TaxplorePage'
import { TaxSeminarPage } from '../pages/TaxSeminarPage'
import { TaxSeminarPressPage } from '../pages/TaxSeminarPressPage'
import { TaxUpdatePage } from '../pages/TaxUpdatePage'
import { ProgramOverviewPage } from '../pages/ProgramOverviewPage'
import { ProgramArtworkPage } from '../pages/ProgramArtworkPage'
import { programPageArtwork } from '../data/programPageArtwork'
import { studentCornerPath, studentResources } from '../data/studentCorner'
import { taxcussionMediaSection } from '../data/taxcussion'

const PublicationSeriesPage = lazy(() => import('../pages/PublicationSeriesPage').then((module) => ({ default: module.PublicationSeriesPage })))
const PublicationArticlePage = lazy(() => import('../pages/PublicationArticlePage').then((module) => ({ default: module.PublicationArticlePage })))
const AdminPage = lazy(() => import('../pages/AdminPage').then((module) => ({ default: module.AdminPage })))

const kostafPagePaths = new Set([
  '/',
  '/about-us-2026',
  studentCornerPath,
  '/recruitment-2026',
  programsPath,
  taxcussionPath,
  taxcussionPressPath,
  taxplorePath,
  '/tax-update',
  '/fiscals-lab',
  '/rujak',
  ...localProgramOverviews.map(({ to }) => to),
])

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
      <Suspense fallback={<div className="home-wrap" role="status">Loading article…</div>}>
      <Routes>
        <Route path="/admin" element={<AdminPage />} />
        <Route element={<KostafLayout />}>
          <Route index element={<HomePage />} />
          <Route path="/about-us-2026" element={<AboutPage />} />
          <Route path={studentCornerPath} element={<StudentCornerPage />} />
          <Route path="/recruitment-2026" element={<RecruitmentPage />} />
          <Route path={programsPath} element={<ProgramsPage />} />
          <Route path={taxcussionPath} element={<TaxcussionPage />} />
          <Route path={taxcussionPressPath} element={<TaxcussionPressPage />} />
          <Route path={taxplorePath} element={<TaxplorePage />} />
          <Route path="/tax-update" element={<TaxUpdatePage />} />
          <Route path="/fiscals-lab" element={<PublicationSeriesPage kind="fiscal" />} />
          <Route path="/rujak" element={<PublicationSeriesPage kind="rujak" />} />
          <Route path="/fiscals-lab/:volume" element={<PublicationArticlePage kind="fiscal" />} />
          <Route path="/rujak/:volume" element={<PublicationArticlePage kind="rujak" />} />
          <Route path="/tax-seminar" element={<TaxSeminarPage />} />
          <Route path="/press-release-tax-seminar" element={<TaxSeminarPressPage />} />
          <Route path="/copy-of-press-release-taxcussion-2026" element={<Navigate replace to="/press-release-tax-seminar" />} />
          <Route
            path="/medpar-press-release"
            element={
              <Navigate
                replace
                to={`${taxcussionPath}#${taxcussionMediaSection}`}
              />
            }
          />
          {localProgramOverviews
            .filter(({ to }) => to !== taxplorePath && to !== '/tax-seminar')
            .map((program) => (
              <Route
                key={program.to}
                path={program.to}
                element={
                  programPageArtwork[program.to] ? (
                    <ProgramArtworkPage program={program} />
                  ) : (
                    <ProgramOverviewPage program={program} />
                  )
                }
              />
            ))}
          {studentResources.map(({ id }) => (
            <Route
              key={id}
              path={`/${id}`}
              element={<Navigate replace to={`${studentCornerPath}#${id}`} />}
            />
          ))}
          <Route
            path="/com"
            element={
              <Navigate
                replace
                to={`${studentCornerPath}#competition-assistance`}
              />
            }
          />
        </Route>
        <Route element={<SiteLayout />}>
          {pageGroups.flatMap(({ pages }) =>
            pages
              .filter(({ path }) => !kostafPagePaths.has(path))
              .map(({ path, title }) => (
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
      </Suspense>
    </BrowserRouter>
  )
}
