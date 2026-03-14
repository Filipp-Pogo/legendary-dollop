type LegacyMediaQueryList = MediaQueryList & {
  addListener?: (listener: (event: MediaQueryListEvent) => void) => void;
  removeListener?: (listener: (event: MediaQueryListEvent) => void) => void;
};

export function subscribeMediaQuery(
  mediaQuery: MediaQueryList,
  listener: () => void,
): () => void {
  const query = mediaQuery as LegacyMediaQueryList;
  const eventListener = () => listener();

  if (typeof query.addEventListener === "function") {
    query.addEventListener("change", eventListener);
    return () => query.removeEventListener("change", eventListener);
  }

  if (typeof query.addListener === "function") {
    query.addListener(eventListener);
    return () => query.removeListener?.(eventListener);
  }

  return () => {};
}
