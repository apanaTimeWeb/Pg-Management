/** Existing authentication placeholder. Never report successful auth or echo request data. */
function unavailable(): Response {
  return Response.json({
    success: false,
    message: 'Authentication service is not implemented.',
    data: null,
    error: 'NOT_IMPLEMENTED',
    errorCode: 'AUTH.SERVICE.NOT_IMPLEMENTED',
    statusCode: 501,
    requestId: crypto.randomUUID(),
  }, { status: 501, headers: { 'Cache-Control': 'no-store' } });
}

export async function GET(): Promise<Response> {
  return unavailable();
}

export async function POST(): Promise<Response> {
  return unavailable();
}
