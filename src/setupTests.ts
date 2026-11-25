import '@testing-library/jest-dom/vitest';

// jsdom has no layout engine, so it doesn't provide ResizeObserver
globalThis.ResizeObserver ??= class {
  observe() {}
  unobserve() {}
  disconnect() {}
};
