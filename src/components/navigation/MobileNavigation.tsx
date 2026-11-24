import { useState } from 'react'
import { useLocation } from 'react-router'
import { Button } from '../ui/Button'
import { Navbar } from './Navbar'

export function MobileNavigation() {
  const location = useLocation()
  const [openForLocation, setOpenForLocation] = useState<string | null>(null)
  const open = openForLocation === location.key

  return (
    <>
      <Button
        type="button"
        aria-expanded={open}
        aria-controls="mobile-navigation"
        onClick={() => setOpenForLocation(open ? null : location.key)}
      >
        Menu
      </Button>
      <div id="mobile-navigation" hidden={!open} className="pt-4">
        <Navbar onNavigate={() => setOpenForLocation(null)} />
      </div>
    </>
  )
}
