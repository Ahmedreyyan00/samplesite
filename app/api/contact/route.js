export async function POST(request) {
  const body = await request.json();

  const res = await fetch('https://verify.uvzplugins.com/v1/siteverify', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ secret: process.env.UVZ_SECRET, token: body['uvz-token'], expected_action: 'contact_form' }),
  });
  const result = await res.json();

  if (!result.success || result.score < 0.5) {
    return Response.json({ error: 'verification failed', uvz: result }, { status: 403 });
  }
  return Response.json({ message: 'Human verified, message received', uvz: result });
}