export type ParsedVideo =
  | { provider: 'youtube'; id: string; embedUrl: string; thumbnailUrl: string }
  | { provider: 'youtube-playlist'; listId: string; embedUrl: string }
  | { provider: 'gdrive'; id: string; embedUrl: string; thumbnailUrl: string }
  | { provider: 'vimeo'; id: string; embedUrl: string; thumbnailUrl?: string }
  | { provider: 'mp4'; src: string; embedUrl: string }
  | { provider: 'none' }

/**
 * Tự động nhận diện link YouTube (Video / Live / Shorts / Playlist), Google Drive, Vimeo, hoặc file MP4 trực tiếp.
 * Bạn chỉ cần dán nguyên link vào `src/data/projects.ts`.
 */
export function parseVideoUrl(rawUrl?: string): ParsedVideo {
  const url = (rawUrl ?? '').trim()
  if (!url) return { provider: 'none' }

  // Direct MP4 / WebM file (local in /public or remote)
  if (/\.(mp4|webm|mov)(\?.*)?$/i.test(url)) {
    return { provider: 'mp4', src: url, embedUrl: url }
  }

  // Google Drive file URL: https://drive.google.com/file/d/{ID}/view
  const gdriveMatch = url.match(/drive\.google\.com\/file\/d\/([A-Za-z0-9_-]+)/)
  if (gdriveMatch && gdriveMatch[1]) {
    const id = gdriveMatch[1]
    return {
      provider: 'gdrive',
      id,
      embedUrl: `https://drive.google.com/file/d/${id}/preview?autoplay=1`,
      thumbnailUrl: `https://drive.google.com/thumbnail?id=${id}&sz=w1280`,
    }
  }

  // YouTube Playlist URL: https://youtube.com/playlist?list=PL...
  const ytPlaylistMatch = url.match(/youtube\.com\/playlist\?.*?list=([A-Za-z0-9_-]+)/)
  if (ytPlaylistMatch && ytPlaylistMatch[1]) {
    const listId = ytPlaylistMatch[1]
    return {
      provider: 'youtube-playlist',
      listId,
      embedUrl: `https://www.youtube-nocookie.com/embed/videoseries?list=${listId}&autoplay=1&rel=0`,
    }
  }

  // YouTube single video formats: watch?v=, youtu.be/, embed/, shorts/, live/
  const ytMatch = url.match(
    /(?:youtube\.com\/(?:watch\?.*?v=|embed\/|shorts\/|live\/)|youtu\.be\/)([A-Za-z0-9_-]{11})/
  )
  if (ytMatch && ytMatch[1]) {
    const id = ytMatch[1]
    return {
      provider: 'youtube',
      id,
      embedUrl: `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&modestbranding=1&color=white`,
      thumbnailUrl: `https://img.youtube.com/vi/${id}/hqdefault.jpg`,
    }
  }

  // Vimeo format: https://vimeo.com/123456789
  const vimeoMatch = url.match(/vimeo\.com\/(?:video\/)?(\d+)/)
  if (vimeoMatch && vimeoMatch[1]) {
    const id = vimeoMatch[1]
    return {
      provider: 'vimeo',
      id,
      embedUrl: `https://player.vimeo.com/video/${id}?autoplay=1&title=0&byline=0&portrait=0`,
    }
  }

  return { provider: 'none' }
}
