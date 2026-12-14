import { useCallback, useEffect, useState } from 'react'
import { useConvex } from 'convex/react'
import './App.css'

const PROJECTS = [
  {
    title: 'my-site',
    stack: 'React · Vite · Convex · GitHub Pages',
    summary: 'Personal web space built and deployed directly from Termux with live Convex backend support.',
    status: 'Live on GitHub Pages',
  },
  {
    title: 'KONNEKT',
    stack: 'React Native · Expo · Convex',
    summary: 'Real-time messaging experience featuring direct, group, and channel conversations.',
    status: 'In Progress',
  },
  {
    title: 'Reading & Writing Log',
    stack: 'Essays · Notes · Creative Drafts',
    summary: 'A space for book reflections, poetry drafts, and ideas gathered along the way.',
    status: 'Ongoing',
  },
]

export default function App() {
  const convex = useConvex()
  const [notes, setNotes] = useState([])
  const [author, setAuthor] = useState('')
  const [body, setBody] = useState('')
  const [loadingNotes, setLoadingNotes] = useState(true)
  const [statusMessage, setStatusMessage] = useState('')
  const [submitting, setSubmitting] = useState(false)

  const loadNotes = useCallback(async () => {
    setLoadingNotes(true)
    try {
      const result = await convex.query('notes:list', {})
      setNotes(Array.isArray(result) ? result : [])
      setStatusMessage('')
    } catch {
      setStatusMessage(
        'Convex is connected, and the notes:list function is not deployed yet. Add convex/notes.ts to enable live entries.'
      )
    } finally {
      setLoadingNotes(false)
    }
  }, [convex])

  useEffect(() => {
    loadNotes()
  }, [loadNotes])

  async function handleAddNote(event) {
    event.preventDefault()
    const trimmedBody = body.trim()
    if (!trimmedBody) return

    setSubmitting(true)
    try {
      await convex.mutation('notes:add', {
        author: author.trim() || 'Anonymous',
        body: trimmedBody,
      })
      setBody('')
      setStatusMessage('Saved to Convex.')
      await loadNotes()
    } catch {
      setStatusMessage(
        'Could not save yet — deploy a notes:add mutation in convex/notes.ts first.'
      )
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="site-shell">
      <header className="hero-card">
        <p className="eyebrow">John Covenant · Builder &amp; Writer</p>
        <h1>Building ideas, code, and notes from the ground up.</h1>
        <p className="hero-copy">
          Welcome to my personal site—a home for projects, experiments, reading reflections,
          and live notes powered by Convex.
        </p>
        <div className="hero-actions">
          <a href="#projects" className="btn primary">
            Explore Projects
          </a>
          <a href="#notes" className="btn secondary">
            Live Notes Board
          </a>
        </div>
      </header>

      <main className="content-grid">
        <section id="projects" className="panel">
          <div className="panel-header">
            <h2>Selected Work &amp; Threads</h2>
            <span>{PROJECTS.length} items</span>
          </div>
          <div className="card-list">
            {PROJECTS.map((item) => (
              <article key={item.title} className="item-card">
                <div className="item-top">
                  <h3>{item.title}</h3>
                  <span className="badge">{item.status}</span>
                </div>
                <p className="stack">{item.stack}</p>
                <p className="summary">{item.summary}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="notes" className="panel">
          <div className="panel-header">
            <h2>Live Notes &amp; Guestbook</h2>
            <span>Convex</span>
          </div>
          <p className="panel-subtext">
            Connected to <code>https://rightful-cuttlefish-876.convex.cloud</code>.
          </p>

          <form className="note-form" onSubmit={handleAddNote}>
            <input
              type="text"
              placeholder="Your name (optional)"
              value={author}
              onChange={(e) => setAuthor(e.target.value)}
              maxLength={50}
            />
            <textarea
              placeholder="Leave a quick note, thought, or message..."
              value={body}
              onChange={(e) => setBody(e.target.value)}
              rows={3}
              maxLength={280}
              required
            />
            <button type="submit" className="btn primary" disabled={submitting}>
              {submitting ? 'Posting...' : 'Post Note'}
            </button>
          </form>

          {statusMessage && <p className="status-banner">{statusMessage}</p>}

          <div className="notes-list">
            {loadingNotes ? (
              <p className="muted">Loading notes...</p>
            ) : notes.length === 0 ? (
              <p className="muted">No notes yet—once `notes:list` is active, entries appear here.</p>
            ) : (
              notes.map((note, idx) => (
                <div key={note._id || idx} className="note-item">
                  <div className="note-meta">
                    <strong>{note.author || 'Anonymous'}</strong>
                  </div>
                  <p>{note.body}</p>
                </div>
              ))
            )}
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <span>john2009covenant/my-site</span>
        <span>Built with React, Vite &amp; Convex</span>
      </footer>
    </div>
  )
}
