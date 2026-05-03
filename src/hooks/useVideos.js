import { useCallback, useEffect, useState } from 'react'
import { fetchYoutubeVideos } from '../api/videosApi'

export function useVideos() {
  const [videos, setVideos] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const loadVideos = useCallback(async () => {
    setError('')

    try {
      const data = await fetchYoutubeVideos()
      setVideos(data)
    } catch (loadError) {
      setError(loadError.message)
    } finally {
      setLoading(false)
    }
  }, [])

  const reload = useCallback(async () => {
    setLoading(true)
    await loadVideos()
    setLoading(false)
  }, [loadVideos])

  useEffect(() => {
    let isMounted = true

    fetchYoutubeVideos()
      .then((data) => {
        if (isMounted) {
          setVideos(data)
        }
      })
      .catch((loadError) => {
        if (isMounted) {
          setError(loadError.message)
        }
      })
      .finally(() => {
        if (isMounted) {
          setLoading(false)
        }
      })

    return () => {
      isMounted = false
    }
  }, [])

  return {
    videos,
    loading,
    error,
    reload,
  }
}
