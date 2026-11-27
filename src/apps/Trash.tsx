import { useState } from 'react'
import { FileText } from 'lucide-react'
import '../styles/trash.css'

const discardedFiles = [
  { name: 'definitely-final-v7.txt', message: 'Version eight has already requested a meeting.' },
  { name: 'billion-dollar-idea.txt', message: 'A subscription service that cancels your subscription services.' },
  { name: '3am-thoughts.txt', message: 'If a browser tab closes in an empty room, was it ever open?' },
  { name: 'things-i-will-finish-eventually.txt', message: 'Step one: finish making this list.' },
]

export default function Trash() {
  const [opened, setOpened] = useState<(typeof discardedFiles)[number] | null>(null)

  return (
    <div className="trash-app">
      <div className="trash-toolbar">
        <p>A collection of fictional, discarded ideas.</p>
      </div>
      <ul className="trash-files" aria-label="Discarded files">
        {discardedFiles.map((file) => (
          <li key={file.name}>
            <button type="button" aria-pressed={opened === file} onClick={() => setOpened(file)}>
              <FileText size={18} aria-hidden="true" /> {file.name}
            </button>
          </li>
        ))}
      </ul>

      <div className="trash-preview" aria-live="polite">
        {opened ? (
          <>
            <h2>{opened.name}</h2>
            <p>{opened.message}</p>
          </>
        ) : <p>Choose a file to preview it.</p>}
      </div>
    </div>
  )
}

