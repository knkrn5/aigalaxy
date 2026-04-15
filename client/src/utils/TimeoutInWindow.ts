const originalSetTimeout = window.setTimeout;

window.setTimeout = function (fn, delay, ...args) {
  console.log("setTimeout registered:", {
    fn: fn.toString(),
    delay,
    stack: new Error().stack
  });

  return originalSetTimeout(fn, delay, ...args);
};