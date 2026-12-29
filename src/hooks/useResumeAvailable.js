import { useEffect, useState } from "react"
import { profile } from "../data/content"

export default function useResumeAvailable() {
  const [available, setAvailable] = useState(false)

  useEffect(() => {
    let cancelled = false

    const check = async () => {
      try {
        const response = await fetch(profile.resume, { method: "HEAD" })
        const type = response.headers.get("content-type") || ""
        const ok = response.ok && !type.includes("text/html")
        if (!cancelled) setAvailable(ok)
      } catch {
        if (!cancelled) setAvailable(false)
      }
    }

    check()
    return () => {
      cancelled = true
    }
  }, [])

  return available
}
