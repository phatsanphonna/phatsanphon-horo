/**
 * Simple API Key validation for public API routes.
 * Checks for 'appid' query parameter (OpenWeather style) 
 * or 'x-api-key' header.
 */
async function validateApiKey(request: Request) {
  const url = new URL(request.url)
  const queryKey = url.searchParams.get('appid')
  const headerKey = request.headers.get('x-api-key')
  
  const masterKey = process.env.LUNAR_API_KEY

  if (!masterKey) {
    console.error('LUNAR_API_KEY is not defined in environment variables')
    return new Response(
      JSON.stringify({ error: 'Server configuration error' }), 
      { status: 500, headers: { 'Content-Type': 'application/json' } }
    )
  }

  const providedKey = queryKey || headerKey

  if (!providedKey || providedKey !== masterKey) {
    return new Response(
      JSON.stringify({ error: 'Unauthorized: Invalid or missing API key. Use ?appid=YOUR_KEY or x-api-key header.' }), 
      { status: 401, headers: { 'Content-Type': 'application/json' } }
    )
  }

  return null // Validation passed
}

/**
 * Middleware wrapper for API handlers in createFileRoute server handlers.
 */
export function withApiKey(handler: (args: { request: Request }) => Promise<Response> | Response) {
  return async (args: { request: Request }) => {
    const errorResponse = await validateApiKey(args.request)
    if (errorResponse) return errorResponse
    return handler(args)
  }
}
