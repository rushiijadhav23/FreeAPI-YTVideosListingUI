import './App.css'
import { VideoGrid } from './components/VideoGrid'
import { useVideos } from './hooks/useVideos'

function App() {
  const { videos, loading, error, reload } = useVideos()

  return (
    <main className="app-shell">
      <header className="topbar">
        <div>
          <h1>YouTube Videos Listing</h1>
          <p>Clean video browsing UI powered by FreeAPI</p>
        </div>
        <button type="button" onClick={reload} className="refresh-btn" disabled={loading}>
          {loading ? 'Loading...' : 'Refresh'}
        </button>
      </header>

      {error ? (
        <section className="state-card">
          <p className="error-text">{error}</p>
          <button type="button" onClick={reload}>
            Try again
          </button>
        </section>
      ) : null}

      {!error && loading ? (
        <section className="state-card">
          <p>Fetching videos...</p>
        </section>
      ) : null}

      {!error && !loading && videos.length === 0 ? (
        <section className="state-card">
          <p>No videos found.</p>
        </section>
      ) : null}

      {!error && !loading && videos.length > 0 ? <VideoGrid videos={videos} /> : null}
    </main>
  )
}

export default App
