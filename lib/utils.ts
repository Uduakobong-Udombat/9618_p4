export function topicSlug(t: string): string {
  return encodeURIComponent(
    t.toLowerCase()
      .replace(/ /g, '-')
      .replace(/\//g, '_')
      .replace(/[^a-z0-9\-_]/g, '')
  )
}

export function slugToTopic(slug: string): string {
  return decodeURIComponent(slug)
    .replace(/-/g, ' ')
    .replace(/_/g, '/')
}
