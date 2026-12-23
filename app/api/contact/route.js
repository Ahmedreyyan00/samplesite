// Receives the contact form. Right now it accepts everything.
export async function POST(request) {
  const body = await request.json();
  return Response.json({ message: 'Message received', received: { name: body.name, email: body.email } });
}
