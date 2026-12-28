export default function FormActions({ busy, onCancel }) {
  return (
    <div className="actions">
      <button className="button" disabled={busy}>{busy ? 'Saving…' : 'Save'}</button>
      {onCancel && <button type="button" className="button quiet" onClick={onCancel}>Cancel</button>}
    </div>
  )
}
