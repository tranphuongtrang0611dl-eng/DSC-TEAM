import { useState } from 'react';
import { Send } from 'lucide-react';
import { PagePlaceholder } from '../components/ui/PagePlaceholder';

export function ContactPage() {
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    console.log({ name, message });
    setSubmitted(true);
    setName('');
    setMessage('');
  };

  return (
    <PagePlaceholder
      eyebrow="02 / Contact"
      title="Contact"
      subtitle="HCM-UTE DSC 2026 · Connect with the team"
    >
      {/* Nội dung Form (Đã căn giữa bằng mx-auto) */}
      <div className="mx-auto max-w-xl">
        <h2 className="font-display text-2xl font-bold text-ink">
          Gửi tin nhắn
        </h2>
        <p className="mt-2 font-mono text-sm text-ink-muted">
          Điền thông tin bên dưới, team fastlearning sẽ phản hồi bạn sớm nhất.
        </p>

        <form onSubmit={handleSubmit} className="mt-8 space-y-6">
          <div>
            <label
              htmlFor="contact-name"
              className="mb-2 block font-mono text-sm font-semibold text-ink"
            >
              Tên
            </label>
            <input
              id="contact-name"
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Nhập tên của bạn"
              className="w-full rounded-sm border border-border-light bg-surface-light px-4 py-3 font-mono text-sm text-ink outline-none transition-colors focus:border-accent-primary"
            />
          </div>

          <div>
            <label
              htmlFor="contact-message"
              className="mb-2 block font-mono text-sm font-semibold text-ink"
            >
              Nội dung
            </label>
            <textarea
              id="contact-message"
              required
              rows={5}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Nhập nội dung liên hệ..."
              className="w-full resize-y rounded-sm border border-border-light bg-surface-light px-4 py-3 font-mono text-sm text-ink outline-none transition-colors focus:border-accent-primary"
            />
          </div>

          <button
            type="submit"
            className="inline-flex w-full items-center justify-center gap-2 rounded-sm bg-ink px-5 py-3 font-mono text-sm font-semibold text-white transition-colors hover:bg-accent-primary sm:w-auto"
          >
            <Send size={16} aria-hidden="true" />
            <span>Gửi</span>
          </button>

          {submitted && (
            <p className="font-mono text-sm font-semibold text-accent-primary">
              Cảm ơn bạn! Tin nhắn đã được ghi nhận.
            </p>
          )}
        </form>
      </div>
    </PagePlaceholder>
  );
}

