"use client";

import { useEffect } from "react";
import { asset } from "@/lib/site";

export function ServiceWorkerRegistrar() {
  useEffect(() => {
    if (!("serviceWorker" in navigator)) {
      return;
    }

    void navigator.serviceWorker.register(asset("/sw.js")).catch(() => undefined);
  }, []);

  return null;
}
