'use client'

import { useEffect } from 'react'

export default function ConsoleFilter() {
  useEffect(() => {
    const originalError = console.error
    const originalWarn = console.warn
    const shouldSilence = (args: unknown[]) => {
      const text = args
        .map(a => {
          if (typeof a === 'string') return a
          if (a && typeof a === 'object' && 'message' in (a as any)) {
            try { return String((a as any).message) } catch { return '' }
          }
          try { return String(a ?? '') } catch { return '' }
        })
        .join(' ')
        .toLowerCase()
      if (text.includes('net::err_aborted') && text.includes('?_rsc=')) return true
      if (text.includes('aborterror') && text.includes('fetchserverresponse')) return true
      return false
    }
    console.error = (...args: unknown[]) => {
      if (shouldSilence(args)) return
      originalError(...args)
    }
    console.warn = (...args: unknown[]) => {
      if (shouldSilence(args)) return
      originalWarn(...args)
    }
    return () => {
      console.error = originalError
      console.warn = originalWarn
    }
  }, [])
  return null
}

