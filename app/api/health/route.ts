/**
 * Health check API route
 */
import { NextResponse } from 'next/server';

// Required so the route also works in the static export used for SIT.
export const dynamic = 'force-static';

export async function GET() {
  return NextResponse.json({
    status: 'healthy',
    timestamp: new Date().toISOString(),
  });
}
