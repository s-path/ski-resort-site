"use client";

import { useEffect, useState } from "react";

/** 「コピーしました」などの一時的な表示を、2秒で元（idle）に戻す */
export function useFlash<T extends string>(idle: T) {
  const [state, setState] = useState<T>(idle);
  useEffect(() => {
    if (state === idle) return;
    const t = setTimeout(() => setState(idle), 2000);
    return () => clearTimeout(t);
  }, [state, idle]);
  return [state, setState] as const;
}
