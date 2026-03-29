const ASSET_EXTENSIONS = ['.css', '.scss', '.sass', '.less', '.svg', '.png', '.jpg', '.jpeg', '.gif', '.webp', '.ico', '.woff', '.woff2', '.ttf', '.eot']

export async function resolve(specifier, context, nextResolve) {
  if (ASSET_EXTENSIONS.some(ext => specifier.endsWith(ext))) {
    return { shortCircuit: true, url: 'data:text/javascript,export default {}' }
  }
  const result = await nextResolve(specifier, context)
  if (result.url && ASSET_EXTENSIONS.some(ext => result.url.endsWith(ext))) {
    return { shortCircuit: true, url: 'data:text/javascript,export default {}' }
  }
  return result
}
