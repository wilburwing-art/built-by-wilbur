import { Suspense, lazy, useEffect } from "react"
import { BrowserRouter, Route, Routes, useLocation } from "react-router-dom"
import { Header } from "@/components/Header"
import { Footer } from "@/components/Footer"
import { Home } from "@/pages/Home"
import { ProjectCaseStudy } from "@/pages/ProjectCaseStudy"
import { Writing } from "@/pages/Writing"
import { Post } from "@/pages/Post"
import { Prices } from "@/pages/Prices"

// Split out: the recipe data is ~25 kB gzipped and the portfolio should not
// ship it to everyone who lands on the home page.
const Kitchen = lazy(() =>
  import("@/pages/Kitchen").then((m) => ({ default: m.Kitchen })),
)

/** Unlisted, and deliberately without the portfolio's own chrome. */
const isPrices = (pathname: string) => pathname === "/prices"

const isKitchen = (pathname: string) =>
  pathname === "/kitchen" || pathname.startsWith("/kitchen/")

function ScrollManager() {
  const location = useLocation()

  useEffect(() => {
    if (location.hash) {
      const el = document.getElementById(location.hash.slice(1))
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "start" })
        return
      }
    }
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior })
  }, [location.pathname, location.hash])

  return null
}

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/project/:slug" element={<ProjectCaseStudy />} />
      <Route path="/writing" element={<Writing />} />
      <Route path="/writing/:slug" element={<Post />} />
      <Route path="/prices" element={<Prices />} />
      <Route
        path="/kitchen"
        element={
          <Suspense fallback={null}>
            <Kitchen />
          </Suspense>
        }
      />
      <Route
        path="/kitchen/:slug"
        element={
          <Suspense fallback={null}>
            <Kitchen />
          </Suspense>
        }
      />
    </Routes>
  )
}

function Shell() {
  const location = useLocation()
  const bare = isKitchen(location.pathname) || isPrices(location.pathname)

  if (bare) {
    return (
      <div className="min-h-screen">
        <ScrollManager />
        <AppRoutes />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col">
      <Header />
      <main className="flex-1">
        <ScrollManager />
        <AppRoutes />
      </main>
      <Footer />
    </div>
  )
}

function App() {
  return (
    <BrowserRouter>
      <Shell />
    </BrowserRouter>
  )
}

export default App
