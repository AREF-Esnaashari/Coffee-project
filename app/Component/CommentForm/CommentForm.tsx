'use client';

import { useState } from 'react';
import { LockKeyhole, Send, MessageSquareText } from 'lucide-react';

interface CommentFormProps {
  userName: string | undefined;
}

export default function CommentForm({ userName }: CommentFormProps) {
  const [content, setContent] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (!content.trim()) {
      setMessage('Please write a comment.');
      return;
    }

    setLoading(true);
    setMessage('');

    try {
      const res = await fetch('/api/comment', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ content }),
      });

      const data = await res.json();

      if (!res.ok) {
        setMessage(data.error || 'Something went wrong.');
        return;
      }

      setContent('');
      setMessage('Your comment was submitted!');
    } catch {
      setMessage('Could not send your comment.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="mx-auto w-full max-w-2xl rounded-3xl border border-[#38291e] bg-[#19110c] p-6 sm:p-8"
    >
      <div className="mb-6 flex items-center gap-3">
        <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#f7c744] text-[#19110c]">
          <MessageSquareText size={21} />
        </div>

        <div>
          <h3 className="text-xl font-bold text-[#f5eee5]">Leave a Comment</h3>
          <p className="text-sm text-[#a99a8c]">Share your experience with us</p>
        </div>
      </div>

      <label className="mb-2 block text-sm text-[#d6c6b6]">Your Name</label>

      <div className="mb-5 flex items-center justify-between rounded-xl border border-[#38291e] bg-[#211710] px-4 py-3">
        <span className="text-[#f5eee5]">{userName}</span>
        <LockKeyhole size={17} className="text-[#f7c744]" />
      </div>

      <label className="mb-2 block text-sm text-[#d6c6b6]">Your Comment</label>

      <textarea
        value={content}
        onChange={(e) => setContent(e.target.value)}
        maxLength={300}
        placeholder="Write your thoughts..."
        rows={5}
        className="w-full resize-none rounded-xl border border-[#38291e] bg-[#211710] p-4 text-[#f5eee5] outline-none placeholder:text-[#75675b] focus:border-[#f7c744]"
      />

      <div className="mt-2 flex items-center justify-between">
        <span className="text-xs text-[#8e7c6d]">Be kind and respectful.</span>
        <span className="text-xs text-[#a99a8c]">{content.length}/300</span>
      </div>

      {message && <p className="mt-4 text-sm text-[#f7c744]">{message}</p>}

      <button
        type="submit"
        disabled={loading}
        className="mt-5 flex w-full items-center justify-center gap-2 rounded-full bg-[#f7c744] px-6 py-3 font-semibold text-[#19110c] transition hover:bg-[#ffda68] disabled:cursor-not-allowed disabled:opacity-50"
      >
        {loading ? 'Sending...' : 'Post Comment'}
        <Send size={17} />
      </button>
    </form>
  );
}
