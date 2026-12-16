import { lazy, Suspense, useLayoutEffect } from 'react'
import { BrowserRouter, Link, Route, Routes, useLocation } from 'react-router-dom'
import Home from './MyPortfolio/Home'
import { experiments, projects } from './projects'

const pages = {
  '/deepfake': lazy(() => import('./MyPortfolio/Deepfake-detection')),
  '/route-optimizer': lazy(() => import('./MyPortfolio/route-optimizer')),
  '/sign-language': lazy(() => import('./MyPortfolio/Sign-language-translator')),
  '/network-intrusion-detection': lazy(() => import('./MyPortfolio/NetworkIntrusionDetectionPage')),
  '/mini-erp-crm': lazy(() => import('./MyPortfolio/MiniERPProjectPage')),
}

function Page({ title, children }) {
  const { pathname, hash } = useLocation()
  useLayoutEffect(() => {
    document.title = title ? `${title} · Anushka` : 'Anushka · Backend engineering & applied AI'
    const target = document.getElementById(hash.slice(1))
    if (target) target.scrollIntoView({ behavior: 'instant' })
    else window.scrollTo({ top: 0, behavior: 'instant' })
  }, [pathname, hash, title])
  return title ? <main className="study">{children}</main> : children
}

export default function App() {
  return (
    <BrowserRouter>
      <Suspense fallback={<p role="status" className="p-12 text-white">Loading project…</p>}>
        <Routes>
          <Route path="/" element={<Page><Home /></Page>} />
          {[...projects, ...experiments].filter(p => p.route).map(({ route, title }) => {
            const Study = pages[route]
            return <Route key={route} path={route} element={<Page title={title}><Study /></Page>} />
          })}
          <Route path="*" element={
            <Page title="Page not found">
              <div className="mx-auto max-w-3xl px-6 py-32 text-white">
                <h1 className="mb-6 text-4xl font-semibold">Page not found</h1>
                <Link className="text-teal-200 underline" to="/#projects">Explore my projects</Link>
              </div>
            </Page>
          } />
        </Routes>
      </Suspense>
    </BrowserRouter>
  )
}
