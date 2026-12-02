import { Navbar } from './Navbar'
import { Footer } from './Footer'
import { Conversion } from '@/components/site/Conversion'

interface PageWrapperProps {
  children: React.ReactNode
}

export function PageWrapper({ children }: PageWrapperProps) {
  return (
    <>
      <Navbar />
      <main id="main-content" className="flex-1">
        {children}
      </main>
      <Footer />
      <Conversion />
    </>
  )
}
