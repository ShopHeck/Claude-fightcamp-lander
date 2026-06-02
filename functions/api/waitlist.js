export async function onRequest(context) {
  // Handle waitlist signup with MailerLite integration
  
  if (context.request.method !== 'POST') {
    return new Response('Method not allowed', { status: 405 });
  }

  try {
    const body = await context.request.json();
    const { email } = body;

    if (!email || !email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) {
      return new Response(
        JSON.stringify({ error: 'Valid email required' }),
        { status: 400, headers: { 'Content-Type': 'application/json' } }
      );
    }

    // Get MailerLite API key from environment
    const apiKey = context.env.MAILERLITE_API_KEY;
    if (!apiKey) {
      return new Response(
        JSON.stringify({ error: 'Email service not configured' }),
        { status: 500, headers: { 'Content-Type': 'application/json' } }
      );
    }

    // MailerLite API endpoint
    const response = await fetch('https://api.mailerlite.com/api/v1/subscribers', {
      method: 'POST',
      headers: {
        'X-MailerLite-ApiDocs-Example': 'true',
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        email: email,
        fields: {
          name: body.name || '',
        },
        tags: ['waitlist'],
        status: 'active',
      }),
    });

    if (!response.ok) {
      const error = await response.text();
      console.error('MailerLite error:', error);
      return new Response(
        JSON.stringify({ error: 'Failed to add email to waitlist' }),
        { status: 500, headers: { 'Content-Type': 'application/json' } }
      );
    }

    return new Response(
      JSON.stringify({ message: 'Successfully added to waitlist!' }),
      { status: 200, headers: { 'Content-Type': 'application/json' } }
    );
  } catch (error) {
    console.error('Error:', error);
    return new Response(
      JSON.stringify({ error: 'Internal server error' }),
      { status: 500, headers: { 'Content-Type': 'application/json' } }
    );
  }
}
