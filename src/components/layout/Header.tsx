import { Link } from 'react-router'
import { MobileNavigation } from '../navigation/MobileNavigation'
import { Navbar } from '../navigation/Navbar'
import { PageContainer } from './PageContainer'

export function Header() {
  return (
    <header className="border-b border-slate-200 bg-white">
      <PageContainer>
        <div className="py-4">
          <Link to="/" className="text-lg font-semibold">
            KOSTAF FIA UI
          </Link>
        </div>
        <div className="hidden pb-4 lg:block">
          <Navbar />
        </div>
        <div className="pb-4 lg:hidden">
          <MobileNavigation />
        </div>
      </PageContainer>
    </header>
  )
}
