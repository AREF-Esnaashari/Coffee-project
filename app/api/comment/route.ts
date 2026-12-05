import { auth } from '@/lib/auth/auth';
import Comment from '@/model/reviewSiteComent';
import { error } from 'console';
import { headers } from 'next/headers';

export async function POST(request: Request) {
  const session = await auth.api.getSession({ headers: await headers() });
  console.log(session);
  if (!session) {
    return Response.json({ error: 'Unauthorized' }, { status: 401 });
  }
  const lastComment = await Comment.findOne({
    userId: session.user.id,
  }).sort({ createdAt: -1 });

  if (lastComment) {
    const twoMinutes = 30 * 1000;

    const elapsed = Date.now() - lastComment.createdAt.getTime();

    if (elapsed < twoMinutes) {
      return Response.json({ error: 'Please wait before commenting again.' }, { status: 429 });
    }
  }
  const body = await request.json();

  if (typeof body.content !== 'string') {
    return Response.json({ error: 'Invalid comment content.' }, { status: 400 });
  }

  const content = body.content.trim();

  if (!content) {
    return Response.json({ error: 'Please write a comment.' }, { status: 400 });
  }

  if (content.length > 300) {
    return Response.json({ error: 'Comment must be less than 300 characters.' }, { status: 400 });
  }

  const Comments = await Comment.create({
    content: body.content,
    userId: session.user.id,
    userName: session.user.name,
  });
  return Response.json(Comments, { status: 201 });
}
export async function GET() {
  const comments = await Comment.find().sort({ createdAt: -1 }).limit(3);

  return Response.json(comments);
}
