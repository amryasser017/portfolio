import { useCallback, useEffect, useState } from 'react'
import { describeError } from './errors'

/** Loads a list and runs the changes every admin list shares. Actions resolve to true on success. */
export function useCollection(api) {
  const [items, setItems] = useState(null)
  const [error, setError] = useState('')

  const reload = useCallback(
    () => api.list().then(setItems, (failure) => setError(describeError(failure))),
    [api],
  )
  useEffect(() => {
    reload()
  }, [reload])

  const run = async (action) => {
    setError('')
    try {
      await action()
      await reload()
      return true
    } catch (failure) {
      setError(describeError(failure))
      return false
    }
  }

  const nextOrder = () => Math.max(0, ...(items ?? []).map((item) => item.order ?? 0)) + 1

  return {
    items,
    error,
    retry: () => run(async () => {}),
    save: (item) => run(() => api.save(item.id ? item : { ...item, order: nextOrder() })),
    remove: (item) => run(() => api.remove(item.id)),
    toggleVisible: (item) => run(() => api.save({ ...item, visible: !item.visible })),
    move: (index, step) => {
      const ids = items.map((item) => item.id)
      ;[ids[index], ids[index + step]] = [ids[index + step], ids[index]]
      return run(() => api.saveOrder(ids))
    },
  }
}
