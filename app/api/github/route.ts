import { fetchGitHubSnapshot } from '@/lib/github';

export const runtime = 'nodejs';

export async function GET() {
  const snapshot = await fetchGitHubSnapshot();

  return Response.json(snapshot, {
    headers: {
      'Cache-Control': 'public, s-maxage=300, stale-while-revalidate=900',
    },
  });
}
