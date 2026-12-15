// jsdom has no IntersectionObserver. This fake keeps the observed elements, so
// a test can say when one of them enters or leaves the screen.
const observers = new Set<FakeIntersectionObserver>()

export class FakeIntersectionObserver implements IntersectionObserver {
  readonly root = null
  readonly rootMargin = '0px'
  readonly scrollMargin = '0px'
  readonly thresholds = [0]
  readonly elements = new Set<Element>()
  readonly callback: IntersectionObserverCallback

  constructor(callback: IntersectionObserverCallback) {
    this.callback = callback
    observers.add(this)
  }

  observe(element: Element) {
    this.elements.add(element)
  }

  unobserve(element: Element) {
    this.elements.delete(element)
  }

  takeRecords(): IntersectionObserverEntry[] {
    return []
  }

  disconnect() {
    this.elements.clear()
    observers.delete(this)
  }
}

function notify(element: Element, isIntersecting: boolean) {
  // The component only reads these two fields of the entry.
  const entry = { target: element, isIntersecting } as IntersectionObserverEntry

  observers.forEach((observer) => {
    if (observer.elements.has(element)) {
      observer.callback([entry], observer)
    }
  })
}

export function enterScreen(element: Element) {
  notify(element, true)
}

export function leaveScreen(element: Element) {
  notify(element, false)
}
