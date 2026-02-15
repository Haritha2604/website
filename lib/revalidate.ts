// Shared ISR timeout so content editors see changes quickly without a full rebuild.
// Faster previewing locally (10s) and a safer cache window in other environments (300s).
const baseUrl = process.env.NEXT_PUBLIC_BASE_URL?.trim()
const fallbackInterval = baseUrl === 'http://localhost:3000' ? 10 : 900

const DEFAULT_REVALIDATE =
  Number(
    process.env.NEXT_REVALIDATE_SECONDS ??
      process.env.NEXT_PUBLIC_REVALIDATE_SECONDS ??
      fallbackInterval,
  ) || fallbackInterval

export { DEFAULT_REVALIDATE }
