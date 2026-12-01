import { NextRequest, NextResponse } from 'next/server';
import { revalidatePath, revalidateTag } from 'next/cache';

export async function POST(request: NextRequest) {
  const configuredSecret = process.env.WORDPRESS_REVALIDATE_SECRET || '';
  const body = (await request.json().catch(() => ({}))) as {
    secret?: string;
    path?: string;
  };

  if (configuredSecret && body.secret !== configuredSecret) {
    return NextResponse.json({ ok: false, error: 'Invalid revalidation secret.' }, { status: 401 });
  }

  revalidateTag('wordpress-cms');
  if (body.path) {
    revalidatePath(body.path);
  } else {
    revalidatePath('/', 'layout');
  }

  return NextResponse.json({
    ok: true,
    revalidated: true,
    timestamp: new Date().toISOString(),
  });
}
