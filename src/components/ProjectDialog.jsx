import { useEffect, useRef } from 'react'
import ShotImage from './ShotImage'
import ProjectLinks from './ProjectLinks'
import { linesOf } from '../lib/format'
import './ProjectDialog.css'

/** A native <dialog>: the browser handles focus trapping, Escape and the page behind it. */
export default function ProjectDialog({ project, onClose }) {
  const ref = useRef(null)
  useEffect(() => {
    const dialog = ref.current
    const opener = document.activeElement
    dialog.showModal()
    return () => {
      dialog.close()
      opener?.focus({ preventScroll: true }) // back to the button that opened it
    }
  }, [])

  const closeOnBackdrop = (event) => {
    if (event.target === ref.current) onClose()
  }

  return (
    <dialog ref={ref} className="dialog" aria-labelledby="dialog-title" onCancel={onClose} onClick={closeOnBackdrop}>
      <div className="dialog-inner">
        <div className="dialog-top">
          <h2 id="dialog-title">{project.title}</h2>
          <button type="button" className="button small quiet" onClick={onClose}>Close</button>
        </div>
        <p>{project.summary}</p>
        <ul className="dialog-points">
          {linesOf(project.details).map((line) => <li key={line}>{line}</li>)}
        </ul>
        <p className="dialog-tech">Built with {project.tech.join(', ')}</p>
        <ProjectLinks project={project} />
        {project.imageUrl && (
          <div className="dialog-shot">
            <ShotImage src={project.imageUrl} alt={`The ${project.title} home screen`} sizes="(max-width: 760px) 90vw, 660px" />
          </div>
        )}
      </div>
    </dialog>
  )
}
