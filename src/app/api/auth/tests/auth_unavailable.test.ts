// @vitest-environment node
import { describe, expect, it } from 'vitest';
import { GET as loginGet, POST as loginPost } from '@/app/api/auth/login/route';
import { GET as registerGet, POST as registerPost } from '@/app/api/auth/register/route';
import { GET as verifyGet, POST as verifyPost } from '@/app/api/auth/verify/route';

type Handler = (request: Request) => Promise<Response>;
const routes: Array<{ name: string; get: Handler; post: Handler }> = [
  { name: 'login', get: loginGet, post: loginPost },
  { name: 'register', get: registerGet, post: registerPost },
  { name: 'verify', get: verifyGet, post: verifyPost },
];

describe.each(routes)('Authentication placeholder: $name', ({ name, get, post }) => {
  const url = 'https://example.test/api/auth/' + name;

  it('fails closed for GET without issuing a session', async () => {
    const response = await get(new Request(url));
    expect(response.status).toBe(501);
    expect(response.headers.get('cache-control')).toBe('no-store');
    expect(response.headers.get('set-cookie')).toBeNull();
    expect(await response.json()).toMatchObject({
      success: false, data: null, error: 'NOT_IMPLEMENTED',
      errorCode: 'AUTH.SERVICE.NOT_IMPLEMENTED', statusCode: 501,
    });
  });

  it('does not consume or reflect submitted credentials or tenant claims', async () => {
    const secret = 'synthetic-fixture-only';
    const request = new Request(url, { method: 'POST', body: JSON.stringify({
      password: secret, token: secret, ownerId: 'fixture-owner',
    }) });
    const response = await post(request);
    expect(response.status).toBe(501);
    expect(request.bodyUsed).toBe(false);
    expect(response.headers.get('cache-control')).toBe('no-store');
    expect(response.headers.get('set-cookie')).toBeNull();
    const text = await response.text();
    expect(text).not.toContain(secret);
    expect(text).not.toContain('fixture-owner');
    expect(JSON.parse(text)).toMatchObject({ success: false, data: null });
  });

  it('rejects malformed input without parsing and uses unique request IDs', async () => {
    const request = new Request(url, { method: 'POST', body: 'invalid JSON' });
    const first = await post(request);
    const second = await get(new Request(url));
    expect(first.status).toBe(501);
    expect(request.bodyUsed).toBe(false);
    const a = await first.json();
    const b = await second.json();
    expect(a.requestId).toMatch(/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i);
    expect(a.requestId).not.toBe(b.requestId);
  });
});
