import { renderCountdownGif } from '@/lib/email-countdown/countdown';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

export function GET() {
  const gif = renderCountdownGif(Date.now());
  return new Response(new Uint8Array(gif), {
    headers: {
      'Content-Type': 'image/gif',
      'Cache-Control': 'no-store, no-cache, must-revalidate, max-age=0',
      Pragma: 'no-cache',
      Expires: '0',
    },
  });
}
