import { useState } from 'react'
import { importSeed } from '../services/admin'
import { describeError } from './errors'

export default function SeedPanel() {
  const [state, setState] = useState({ busy: false, message: '', error: '' })
  const run = async () => {
    setState({ busy: true, message: '', error: '' })
    try {
      const added = await importSeed()
      setState({ busy: false, message: added ? `Added ${added} items.` : 'Everything is already there. Nothing changed.', error: '' })
    } catch (failure) {
      setState({ busy: false, message: '', error: describeError(failure) })
    }
  }
  return (
    <div className="form">
      <p>Load the projects, skills and profile that ship with the site. Items already in the database are left alone, but anything you deleted comes back.</p>
      <div><button type="button" className="button" disabled={state.busy} onClick={run}>{state.busy ? 'Importing…' : 'Import seed data'}</button></div>
      {state.error && <p className="form-error" role="alert">{state.error}</p>}
      <p role="status">{state.message}</p>
    </div>
  )
}
