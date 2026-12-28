import { useCallback, useEffect, useState } from 'react'
import { getPublicContent, savedContent } from '../services/content'
import { isFirebaseConfigured } from '../lib/firebase'

/** status: 'loading' | 'ready' | 'error'. On error the saved copy is still shown. */
export function useContent() {
  const [state, setState] = useState({ status: isFirebaseConfigured ? 'loading' : 'ready', content: savedContent })

  const load = useCallback(() => {
    getPublicContent()
      .then((content) => setState({ status: 'ready', content }))
      .catch(() => setState({ status: 'error', content: savedContent }))
  }, [])

  useEffect(() => {
    if (isFirebaseConfigured) load()
  }, [load])

  const retry = () => {
    setState((current) => ({ ...current, status: 'loading' }))
    load()
  }
  return { ...state, retry }
}
