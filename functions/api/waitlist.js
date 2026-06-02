export async function onRequest(context) {
  // Placeholder for future waitlist signup implementation
  // Currently returns a 404 as static export doesn't support API routes
  
  if (context.request.method !== 'POST') {
    return new Response('Method not allowed', { status: 405 });
  }

  // TODO: Connect to email service (Resend, ConvertKit, Mailchimp, etc)
  const body = await context.request.json().catch(() => ({}));
  
  return new Response(
    JSON.stringify({ message: 'Waitlist signup placeholder - wire to email service' }),
    { status: 200, headers: { 'Content-Type': 'application/json' } }
  );
}
