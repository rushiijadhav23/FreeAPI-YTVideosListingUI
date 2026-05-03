function formatViews(viewCount) {
  if (!viewCount) {
    return '0 views'
  }

  const value = Number(viewCount)
  if (Number.isNaN(value)) {
    return `${viewCount} views`
  }

  return `${new Intl.NumberFormat('en-US', { notation: 'compact' }).format(value)} views`
}

export function VideoCard({ video }) {
  const snippet = video?.snippet || {}
  const thumbnails = snippet?.thumbnails || {}
  const thumbnail =
    thumbnails?.maxres?.url ||
    thumbnails?.high?.url ||
    thumbnails?.medium?.url ||
    thumbnails?.default?.url

  const videoId = video?.id?.videoId || video?.id
  const videoUrl = videoId ? `https://www.youtube.com/watch?v=${videoId}` : '#'

  return (
    <article className="video-card">
      <a href={videoUrl} target="_blank" rel="noreferrer" className="thumb-link">
        {thumbnail ? (
          <img src={thumbnail} alt={snippet?.title || 'Video thumbnail'} className="video-thumb" />
        ) : (
          <div className="video-thumb placeholder">No thumbnail</div>
        )}
      </a>

      <div className="video-meta">
        <h2 className="video-title" title={snippet?.title}>
          {snippet?.title || 'Untitled video'}
        </h2>
        <p className="video-channel">{snippet?.channelTitle || 'Unknown channel'}</p>
        <p className="video-stats">
          {formatViews(video?.statistics?.viewCount)} • {snippet?.publishedAt?.slice(0, 10) || 'N/A'}
        </p>
      </div>
    </article>
  )
}
