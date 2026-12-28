// Screenshots in /shots have a half-size copy for small screens. Images added
// from the admin panel are plain links and are used as they are.
export default function ShotImage({ src, alt = '', sizes, eager = false }) {
  const local = src.startsWith('/shots/') && src.endsWith('.webp')
  return (
    <img
      src={src}
      srcSet={local ? `${src.replace('.webp', '-640.webp')} 640w, ${src} 1280w` : undefined}
      sizes={local ? sizes : undefined}
      width="1280"
      height="800"
      alt={alt}
      loading={eager ? 'eager' : 'lazy'}
      fetchPriority={eager ? 'high' : undefined}
      decoding="async"
    />
  )
}
