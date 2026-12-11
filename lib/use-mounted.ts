import * as React from "react"

const emptySubscribe = () => () => {}

/** Subscribe-free mount flag that avoids hydration mismatch without setState-in-effect. */
export function useMounted(): boolean {
  return React.useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false,
  )
}
