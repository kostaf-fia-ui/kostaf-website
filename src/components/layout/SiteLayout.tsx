import { Outlet } from 'react-router'
import { Header } from './Header'
import { Footer } from './Footer'
import { PageContainer } from './PageContainer'

export function SiteLayout() {
  return (
    <div className="flex min-h-dvh flex-col">
      <a href="#main" className="sr-only focus:not-sr-only focus:p-4">
        Skip to content
      </a>
      <Header />
      <main id="main" tabIndex={-1} className="flex-1 py-12 sm:py-20">
        <PageContainer>
          <Outlet />
        </PageContainer>
      </main>
      <Footer />
    </div>
  )
}
