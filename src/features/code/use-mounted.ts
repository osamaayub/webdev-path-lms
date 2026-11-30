"use client";

import { useSyncExternalStore } from "react";

const noop = () => () => {};

/** False during server rendering and hydration, true after. For UI that reads localStorage on first render. */
export const useMounted = () => useSyncExternalStore(noop, () => true, () => false);
