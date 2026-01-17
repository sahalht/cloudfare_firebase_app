/**
 * Cloudflare Worker for API routing and middleware
 */

interface Env {
  FIREBASE_API_KEY: string;
  FIREBASE_PROJECT_ID: string;
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);

    const corsHeaders = {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type, Authorization',
    };

    if (request.method === 'OPTIONS') {
      return new Response('OK', { headers: corsHeaders });
    }

    if (url.pathname.startsWith('/api/')) {
      const originUrl = new URL(request.url);
      originUrl.host = url.host;

      const response = await fetch(originUrl.toString(), {
        method: request.method,
        headers: request.headers,
        body: request.body,
      });

      const newResponse = new Response(response.body, response);
      Object.entries(corsHeaders).forEach(([key, value]) => {
        newResponse.headers.set(key, value);
      });

      return newResponse;
    }

    if (url.pathname.startsWith('/auth/')) {
      return handleAuth(request, env, corsHeaders);
    }

    return fetch(request);
  },
};

async function handleAuth(
  request: Request,
  env: Env,
  corsHeaders: Record<string, string>
): Promise<Response> {
  const url = new URL(request.url);

  if (url.pathname === '/auth/verify' && request.method === 'POST') {
    const { token } = await request.json();

    try {
      const response = await fetch(
        `https://www.googleapis.com/identitytoolkit/v3/relyingparty/verifyCustomToken?key=${env.FIREBASE_API_KEY}`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ token, returnSecureToken: true }),
        }
      );

      const data = await response.json();

      if (response.ok) {
        return new Response(JSON.stringify({ valid: true, user: data.email }), {
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
          status: 200,
        });
      } else {
        return new Response(JSON.stringify({ valid: false, error: data.error?.message }), {
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
          status: 401,
        });
      }
    } catch (error) {
      return new Response(JSON.stringify({ error: 'Token verification failed' }), {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        status: 500,
      });
    }
  }

  return new Response('Not Found', { status: 404, headers: corsHeaders });
}
