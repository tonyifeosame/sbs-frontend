/** Test helper: emulate a viewport width for window.matchMedia (min-width queries in rem). */
export function setViewportWidth(px: number) {
  window.matchMedia = (query: string) => {
    const rem = /min-width:\s*([\d.]+)rem/.exec(query)?.[1];
    const matches = rem ? px >= Number(rem) * 16 : false;
    return {
      matches,
      media: query,
      onchange: null,
      addEventListener: () => {},
      removeEventListener: () => {},
      addListener: () => {},
      removeListener: () => {},
      dispatchEvent: () => false,
    } as MediaQueryList;
  };
}
