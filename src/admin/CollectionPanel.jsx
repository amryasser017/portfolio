import { useState } from 'react'
import { useCollection } from './useCollection'

/**
 * The list screen shared by projects and skills: add, edit, delete, reorder, show or hide.
 * `Form` receives { item, onSave, onCancel }.
 */
export default function CollectionPanel({ api, noun, nameOf, detailOf, blank, Form }) {
  const list = useCollection(api)
  const [editing, setEditing] = useState(null)
  const [busy, setBusy] = useState(false)

  const guard = async (action) => {
    setBusy(true)
    const ok = await action()
    setBusy(false)
    return ok
  }

  const save = async (item) => {
    if (await guard(() => list.save(item))) setEditing(null)
  }
  const remove = (item) => {
    if (window.confirm(`Delete "${nameOf(item)}"? This can't be undone.`)) guard(() => list.remove(item))
  }

  const errorMessage = list.error && (
    <p className="form-error" role="alert">
      {list.error} <button type="button" className="text-button" onClick={list.retry}>Try again</button>
    </p>
  )

  if (editing) {
    return (
      <>
        <h2>{editing.id ? `Edit ${nameOf(editing)}` : `Add a ${noun}`}</h2>
        {errorMessage}
        <Form item={editing} busy={busy} onSave={save} onCancel={() => setEditing(null)} />
      </>
    )
  }

  return (
    <>
      <div className="panel-top">
        <button type="button" className="button" onClick={() => setEditing(blank)}>Add a {noun}</button>
      </div>
      {errorMessage}
      {!list.items && !list.error && <p>Loading…</p>}
      {list.items?.length === 0 && <p>Nothing here yet. Add a {noun}, or use Import to load your saved content.</p>}
      <ol className="admin-list">
        {list.items?.map((item, index) => (
          <li key={item.id} className={item.visible ? undefined : 'is-hidden'}>
            <div className="admin-item">
              <strong>{nameOf(item)}</strong>
              <span>{item.visible ? detailOf(item) : `Hidden. ${detailOf(item)}`}</span>
            </div>
            <div className="admin-actions">
              <button type="button" className="button small quiet" disabled={busy || index === 0} onClick={() => guard(() => list.move(index, -1))} aria-label={`Move ${nameOf(item)} up`}>Up</button>
              <button type="button" className="button small quiet" disabled={busy || index === list.items.length - 1} onClick={() => guard(() => list.move(index, 1))} aria-label={`Move ${nameOf(item)} down`}>Down</button>
              <button type="button" className="button small quiet" disabled={busy} onClick={() => guard(() => list.toggleVisible(item))} aria-label={`${item.visible ? 'Hide' : 'Show'} ${nameOf(item)}`}>{item.visible ? 'Hide' : 'Show'}</button>
              <button type="button" className="button small quiet" disabled={busy} onClick={() => setEditing(item)} aria-label={`Edit ${nameOf(item)}`}>Edit</button>
              <button type="button" className="button small quiet danger" disabled={busy} onClick={() => remove(item)} aria-label={`Delete ${nameOf(item)}`}>Delete</button>
            </div>
          </li>
        ))}
      </ol>
    </>
  )
}
