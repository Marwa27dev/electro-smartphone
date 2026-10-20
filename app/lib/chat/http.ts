export class ChatHttpError extends Error {
  readonly status: number
  constructor(status: number, message: string) { super(message); this.status = status }
}

export function sameOrigin(request: Request) {
  const origin = request.headers.get('origin')
  const site = process.env.SITE_URL
  // Next's Node adapter may use localhost in request.url even when the browser
  // used 127.0.0.1. The real Host header retains the incoming same-origin host.
  const incoming = new URL(request.url)
  const host = request.headers.get('host')
  const allowed = site ? new URL(site).origin : host && /^[a-zA-Z0-9.:[\]-]+$/.test(host) ? `${incoming.protocol}//${host}` : incoming.origin
  if (origin && origin !== allowed) throw new ChatHttpError(403, 'ORIGIN_REJECTED')
  if (request.headers.get('sec-fetch-site') === 'cross-site') throw new ChatHttpError(403, 'ORIGIN_REJECTED')
}

export async function readLimitedJson(request: Request, maxBytes = 40_000) {
  if (!request.headers.get('content-type')?.startsWith('application/json')) throw new ChatHttpError(415, 'JSON_REQUIRED')
  if (Number(request.headers.get('content-length') || 0) > maxBytes) throw new ChatHttpError(413, 'REQUEST_TOO_LARGE')
  const reader = request.body?.getReader()
  if (!reader) throw new ChatHttpError(400, 'INVALID_REQUEST')
  const chunks: Uint8Array[] = []
  let bytes = 0
  const timer = setTimeout(() => { void reader.cancel().catch(() => {}) }, 4000)
  try {
    while (true) {
      const { done, value } = await reader.read()
      if (done) break
      bytes += value.byteLength
      if (bytes > maxBytes) { await reader.cancel(); throw new ChatHttpError(413, 'REQUEST_TOO_LARGE') }
      chunks.push(value)
    }
    try { return JSON.parse(Buffer.concat(chunks).toString('utf8')) as unknown }
    catch { throw new ChatHttpError(400, 'INVALID_REQUEST') }
  } finally { clearTimeout(timer); reader.releaseLock() }
}

export function jsonResponse(data: unknown, status = 200) {
  return Response.json(data, { status, headers: { 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff', ...(status === 429 ? { 'Retry-After': '60' } : {}) } })
}
