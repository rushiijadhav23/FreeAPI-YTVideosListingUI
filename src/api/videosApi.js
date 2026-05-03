const VIDEOS_BASE_PATH = '/api/v1/public/youtube/videos'

function normalizeVideo(item) {
  const source = item?.items || item
  return {
    id: source?.id || '',
    snippet: source?.snippet || {},
    statistics: source?.statistics || {},
  }
}

export async function fetchYoutubeVideos() {
  const response = await fetch(VIDEOS_BASE_PATH, {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
    },
  })

  const payload = await response.json().catch(() => null)

  if (!response.ok || payload?.success === false) {
    throw new Error(payload?.message || 'Unable to fetch videos right now.')
  }

  const items = payload?.data?.data || payload?.data?.videos || payload?.data || []
  if (!Array.isArray(items)) {
    return []
  }

  return items.map(normalizeVideo)
}
