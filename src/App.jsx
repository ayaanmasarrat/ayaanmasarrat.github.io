import { useEffect } from "react"
import { Routes, Route, useLocation } from "react-router-dom"
import { AnimatePresence, MotionConfig, motion } from "framer-motion"
import { pageMeta } from "./data/content"
import Nav from "./components/Nav"
import Footer from "./components/Footer"
import Home from "./pages/Home"
import About from "./pages/About"
import Experience from "./pages/Experience"
import Projects from "./pages/Projects"
import AegisCaseStudy from "./pages/AegisCaseStudy"
import ReportingCaseStudy from "./pages/ReportingCaseStudy"
import ClientAnalyticsCaseStudy from "./pages/ClientAnalyticsCaseStudy"
import QuasarCaseStudy from "./pages/QuasarCaseStudy"
import Contact from "./pages/Contact"

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])
  return null
}

function Page({ children, animate = true }) {
  if (!animate) {
    return <main>{children}</main>
  }

  return (
    <motion.main
      className="page-enter"
      initial={{ opacity: 0, y: 26 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -18 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.main>
  )
}

function AnimatedRoutes() {
  const location = useLocation()

  useEffect(() => {
    const path = location.pathname.replace(/\/+$/, "") || "/"
    document.title = pageMeta[path] ?? pageMeta["/"]
  }, [location.pathname])

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route
          path="/"
          element={
            <Page animate={false}>
              <Home />
            </Page>
          }
        />
        <Route path="/about" element={<Page><About /></Page>} />
        <Route path="/experience" element={<Page><Experience /></Page>} />
        <Route path="/projects" element={<Page><Projects /></Page>} />
        <Route
          path="/projects/aegis"
          element={
            <Page animate={false}>
              <AegisCaseStudy />
            </Page>
          }
        />
        <Route
          path="/projects/aegis/"
          element={
            <Page animate={false}>
              <AegisCaseStudy />
            </Page>
          }
        />
        <Route
          path="/projects/reporting"
          element={<Page animate={false}><ReportingCaseStudy /></Page>}
        />
        <Route
          path="/projects/client-analytics"
          element={<Page animate={false}><ClientAnalyticsCaseStudy /></Page>}
        />
        <Route
          path="/projects/quasar"
          element={<Page animate={false}><QuasarCaseStudy /></Page>}
        />
        <Route path="/contact" element={<Page><Contact /></Page>} />
        <Route
          path="*"
          element={
            <Page animate={false}>
              <Home />
            </Page>
          }
        />
      </Routes>
    </AnimatePresence>
  )
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <ScrollToTop />
      <Nav />
      <div id="main" tabIndex={-1}>
        <AnimatedRoutes />
      </div>
      <Footer />
    </MotionConfig>
  )
}
