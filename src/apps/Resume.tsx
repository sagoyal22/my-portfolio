import { useEffect, useState } from 'react'
import { Download, ExternalLink, FileText } from 'lucide-react'
import '../styles/resume.css'

const resumeUrl = `${import.meta.env.BASE_URL}resume.pdf`
type DocumentState =
  | { status: 'loading' }
  | { status: 'unavailable' }
  | { status: 'ready'; url: string }

export default function Resume() {
  const [document, setDocument] = useState<DocumentState>({ status: 'loading' })

  useEffect(() => {
    const controller = new AbortController()
    let objectUrl: string | undefined

    async function loadPdf() {
      try {
        const response = await fetch(resumeUrl, { signal: controller.signal })
        if (!response.ok) throw new Error('PDF unavailable')

        const file = await response.blob()
        const header = await file.slice(0, 1024).text()
        // A missing public file can return the site's HTML with a successful status.
        if (!header.startsWith('%PDF-')) throw new Error('Invalid PDF header')
        if (controller.signal.aborted) return

        objectUrl = URL.createObjectURL(new Blob([file], { type: 'application/pdf' }))
        setDocument({ status: 'ready', url: objectUrl })
      } catch {
        if (!controller.signal.aborted) setDocument({ status: 'unavailable' })
      }
    }

    void loadPdf()
    return () => {
      controller.abort()
      if (objectUrl) URL.revokeObjectURL(objectUrl)
    }
  }, [])

  return (
    <div className="resume-app">
      <div className="resume-toolbar">
        <span><FileText size={16} aria-hidden="true" /> Resume.pdf</span>

        {document.status === 'ready' && (
          <div className="resume-actions">
            <a href={resumeUrl} target="_blank" rel="noopener noreferrer">
              <ExternalLink size={14} aria-hidden="true" /> Open in new tab
            </a>
            <a href={document.url} download="Resume.pdf">
              <Download size={14} aria-hidden="true" /> Download
            </a>
          </div>
        )}
      </div>

      {document.status === 'ready' ? (
        <iframe className="resume-preview" src={document.url} title="Resume PDF preview" />
      ) : (
        <div className="resume-empty" role="status">
          <FileText size={34} strokeWidth={1.4} aria-hidden="true" />
          {document.status === 'loading' ? <p>Loading résumé…</p> : (
            <>
              <h2>Résumé not yet available</h2>
              <p>The PDF will appear here once it’s added to the portfolio.</p>
            </>
          )}
        </div>
      )}
    </div>
  )
}

