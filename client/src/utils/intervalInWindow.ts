const nativeSetInterval = globalThis.setInterval.bind(globalThis);
const nativeClearInterval = globalThis.clearInterval.bind(globalThis);

type IntervalId = ReturnType<typeof globalThis.setInterval>;

interface IntervalMeta {
  handlerPreview: string;
  delay: number | undefined;
  createdAt: string;
  stack: string;
}

const intervalRegistry = new Map<IntervalId, IntervalMeta>();
let isInstalled = false;

const getHandlerPreview = (handler: TimerHandler): string => {
  if (typeof handler === "function") {
    const text = handler.toString().replaceAll(/\s+/g, " ").trim();
    return text.length > 200 ? `${text.slice(0, 200)}...` : text;
  }

  const text = String(handler).trim();
  return text.length > 200 ? `${text.slice(0, 200)}...` : text;
};

export const installIntervalDebugging = (): void => {
  if (isInstalled) {
    return;
  }

  globalThis.setInterval = ((handler: TimerHandler, delay?: number, ...args: unknown[]) => {
    const stack = new Error("setInterval call trace").stack ?? "stack unavailable";
    const id = nativeSetInterval(handler, delay, ...args);

    intervalRegistry.set(id, {
      handlerPreview: getHandlerPreview(handler),
      delay,
      createdAt: new Date().toISOString(),
      stack,
    });

    console.log("[interval-debug] registered", {
      id,
      delay,
      handler: getHandlerPreview(handler),
      stack,
    });

    return id;
  }) as typeof globalThis.setInterval;

  globalThis.clearInterval = ((id?: number) => {
    if (typeof id === "number" && intervalRegistry.has(id)) {
      console.log("[interval-debug] cleared", {
        id,
        meta: intervalRegistry.get(id),
      });
      intervalRegistry.delete(id);
    }

    nativeClearInterval(id);
  }) as typeof globalThis.clearInterval;

  isInstalled = true;
  console.log("[interval-debug] installed");
};

export const uninstallIntervalDebugging = (): void => {
  if (!isInstalled) {
    return;
  }

  globalThis.setInterval = nativeSetInterval;
  globalThis.clearInterval = nativeClearInterval;
  intervalRegistry.clear();
  isInstalled = false;
  console.log("[interval-debug] uninstalled");
};

export const listActiveIntervals = (): Array<{ id: IntervalId; meta: IntervalMeta }> => {
  return Array.from(intervalRegistry.entries()).map(([id, meta]) => ({ id, meta }));
};

// Usage without editing other files:
// Open the app with ?debugIntervals=1 and this module will auto-install.
if (new URLSearchParams(globalThis.location.search).get("debugIntervals") === "1") {
  installIntervalDebugging();
}

