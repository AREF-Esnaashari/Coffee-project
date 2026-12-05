'use client';

import { useEffect, useState } from 'react';
import { Quote } from 'lucide-react';
import Container from '@/app/Component/Shared/Container';
import SectionTitle from '@/app/Component/Shared/SectionTitle';

type Comment = {
  _id: string;
  userName: string;
  content: string;
  createdAt: string;
};

export default function Testimonials() {
  const [comments, setComments] = useState<Comment[]>([]);
  const [status, setStatus] = useState<'loading' | 'error' | 'success'>('loading');

  useEffect(() => {
    async function getComments() {
      try {
        const res = await fetch('/api/comment');
        if (!res.ok) throw new Error('Failed to fetch comments');

        const data: Comment[] = await res.json();
        setComments(data);
        setStatus('success');
      } catch {
        setStatus('error');
      }
    }

    getComments();
  }, []);

  return (
    <section className="py-16 lg:py-24">
      <Container>
        <SectionTitle
          eyebrow="KIND WORDS"
          title="What our regulars say"
          align="center"
          description="The best part of the job is the people who keep coming back."
        />

        {status !== 'success' || comments.length === 0 ? (
          <p className="mt-12 text-center text-sm text-muted-foreground">
            {status === 'loading' && 'Loading comments...'}
            {status === 'error' && 'Could not load comments.'}
            {status === 'success' && 'No comments yet.'}
          </p>
        ) : (
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {comments.map((comment) => (
              <figure
                key={comment._id}
                className="relative flex h-full flex-col rounded-3xl border border-border bg-card p-6 transition-all duration-300 hover:-translate-y-1 hover:border-gold/70 hover:shadow-lg"
              >
                <Quote size={28} className="text-gold" />

                <blockquote
                  dir="auto"
                  className="mt-4 flex-1 break-words text-sm leading-relaxed text-muted-foreground"
                >
                  {comment.content}
                </blockquote>

                <figcaption className="mt-6 border-t border-border pt-4">
                  <p className="font-semibold text-foreground">{comment.userName}</p>
                  <time dateTime={comment.createdAt} className="text-xs text-muted-foreground">
                    {new Date(comment.createdAt).toLocaleDateString('en-US', {
                      year: 'numeric',
                      month: 'short',
                      day: 'numeric',
                    })}
                  </time>
                </figcaption>
              </figure>
            ))}
          </div>
        )}
      </Container>
    </section>
  );
}
