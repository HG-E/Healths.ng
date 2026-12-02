import { notFound } from 'next/navigation'
import { cmsEnabled } from '@/lib/cms'

export default function KeystaticLayout({ children }: { children: React.ReactNode }) {
  if (!cmsEnabled()) notFound()
  return <>{children}</>
}
