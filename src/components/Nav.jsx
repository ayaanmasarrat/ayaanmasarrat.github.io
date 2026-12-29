import { NavLink as RouterNavLink, useLocation } from "react-router-dom"
import { useEffect, useRef, useState } from "react"
import { navItems, profile } from "../data/content"

const DESKTOP_NAV_QUERY = "(min-width: 861px)"

function setBackgroundInert(inert) {
  const nodes = [
    document.getElementById("main"),
    document.querySelector(".footer"),
    document.querySelector(".skip-link"),
  ]

  for (const node of nodes) {
    if (!node) continue
    if (inert) node.setAttribute("inert", "")
    else node.removeAttribute("inert")
  }
}

function focusMainContent() {
  document.getElementById("main")?.focus()
}

export default function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const burgerRef = useRef(null)
  const restoreFocusRef = useRef(false)
  const focusMainRef = useRef(false)
  const location = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  useEffect(() => {
    setBackgroundInert(open)
    document.body.style.overflow = open ? "hidden" : ""
    document.documentElement.style.overflow = open ? "hidden" : ""

    return () => {
      setBackgroundInert(false)
      document.body.style.overflow = ""
      document.documentElement.style.overflow = ""
    }
  }, [open])

  useEffect(() => {
    if (!open) {
      if (restoreFocusRef.current) {
        restoreFocusRef.current = false
        burgerRef.current?.focus()
      }
      return undefined
    }

    const frame = window.requestAnimationFrame(() => {
      document.querySelector("#mobile-menu a")?.focus()
    })

    const onKey = (event) => {
      if (event.key === "Escape") {
        event.preventDefault()
        restoreFocusRef.current = true
        setOpen(false)
        return
      }

      if (event.key !== "Tab") return

      const focusable = [
        document.querySelector(".brand"),
        burgerRef.current,
        ...document.querySelectorAll("#mobile-menu a"),
      ].filter(Boolean)
      if (!focusable.length) return

      const first = focusable[0]
      const last = focusable[focusable.length - 1]
      const active = document.activeElement

      if (event.shiftKey && (active === first || !focusable.includes(active))) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && (active === last || !focusable.includes(active))) {
        event.preventDefault()
        first.focus()
      }
    }

    window.addEventListener("keydown", onKey)
    return () => {
      window.cancelAnimationFrame(frame)
      window.removeEventListener("keydown", onKey)
    }
  }, [open])

  useEffect(() => {
    const media = window.matchMedia(DESKTOP_NAV_QUERY)
    const onChange = () => {
      if (!media.matches) return
      restoreFocusRef.current = false
      focusMainRef.current = false
      setOpen(false)
    }

    onChange()
    media.addEventListener("change", onChange)
    window.addEventListener("resize", onChange)
    return () => {
      media.removeEventListener("change", onChange)
      window.removeEventListener("resize", onChange)
    }
  }, [])

  useEffect(() => {
    if (!focusMainRef.current) return undefined
    focusMainRef.current = false
    const timer = window.setTimeout(focusMainContent, 0)
    return () => window.clearTimeout(timer)
  }, [location.pathname])

  const closeMenu = ({ restoreFocus = false, focusMain = false } = {}) => {
    restoreFocusRef.current = restoreFocus
    focusMainRef.current = focusMain
    setOpen(false)
  }

  return (
    <>
      <header className={`nav${scrolled ? " scrolled" : ""}${open ? " menu-open" : ""}`}>
        <div className="container nav-inner">
          <RouterNavLink to="/" className="brand" onClick={() => closeMenu()}>
            {profile.fullName}
          </RouterNavLink>

          <nav className="nav-links" aria-label="Primary">
            {navItems.map((item) => (
              <RouterNavLink
                key={item.to}
                to={item.to}
                end={item.to === "/"}
                className={({ isActive }) => `nav-link${isActive ? " active" : ""}`}
              >
                {item.label}
              </RouterNavLink>
            ))}
          </nav>

          <button
            ref={burgerRef}
            type="button"
            className={`nav-burger${open ? " open" : ""}`}
            onClick={() => {
              if (open) closeMenu({ restoreFocus: true })
              else setOpen(true)
            }}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
          >
            <span />
            <span />
          </button>
        </div>
      </header>

      {open ? (
        <nav id="mobile-menu" className="mobile-menu" aria-label="Mobile">
          {navItems.map((item) => (
            <RouterNavLink
              key={item.to}
              to={item.to}
              end={item.to === "/"}
              onClick={() => {
                const samePage = location.pathname === item.to
                closeMenu({ focusMain: true })
                if (samePage) window.setTimeout(focusMainContent, 0)
              }}
            >
              {item.label}
            </RouterNavLink>
          ))}
        </nav>
      ) : null}
    </>
  )
}
