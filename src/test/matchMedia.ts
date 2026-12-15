// jsdom has no matchMedia. This fake answers `matches: true` only for the
// query given, so a test can pick the visitor's preferences.
export function createMatchMedia(matchingQuery?: string) {
  return (query: string): MediaQueryList => ({
    matches: query === matchingQuery,
    media: query,
    onchange: null,
    addListener: () => undefined,
    removeListener: () => undefined,
    addEventListener: () => undefined,
    removeEventListener: () => undefined,
    dispatchEvent: () => false,
  })
}
