import { VideoCard } from './VideoCard'

export function VideoGrid({ videos }) {
  return (
    <section className="video-grid">
      {videos.map((video) => {
        const key = video?.id?.videoId || video?.id || video?.etag
        return <VideoCard key={key} video={video} />
      })}
    </section>
  )
}
