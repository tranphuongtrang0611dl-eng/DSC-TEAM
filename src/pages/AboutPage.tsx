import { Code2 } from 'lucide-react';
import { PagePlaceholder } from '../components/ui/PagePlaceholder';

export function AboutPage() {
  return (
    <>
      <PagePlaceholder
        eyebrow="01 / About Us"
        title="About Us"
        subtitle="fastlearning · Our story and Study Jam journey"
        description="A detailed look at team fastlearning's learning journey, engineering culture, and Study Jam experience."
        icon={<Code2 size={26} aria-hidden="true" />}
      />

      <section
        id="member-26162156"
        className="max-w-4xl mx-auto px-6 py-12"
      >
        <div className="flex flex-col md:flex-row items-center gap-8 p-8 rounded-2xl border border-slate-200/20 bg-slate-900/40 shadow-sm">
          <img
            src="/images/phvy.jpg"
            alt="Nguyễn Trương Phương Vy"
            className="w-40 h-40 rounded-full object-cover border-2 border-sky-400 shrink-0"
          />

          <div className="space-y-3 text-center md:text-left">
            <span className="text-xs font-semibold uppercase tracking-wider text-sky-400">
              MEMBER / 2616215
            </span>
            <h2 className="text-2xl font-bold">
              Nguyễn Trương Phương Vy
            </h2>
            <p className="text-sm font-medium opacity-80">
              First-year Information Security Student
            </p>
            <p className="text-sm leading-relaxed opacity-90">
              Sinh viên năm nhất ngành An toàn thông tin với niềm đam mê tìm tòi,
              sáng tạo và khám phá công nghệ thông tin cùng nhiều lĩnh vực mới mẻ
              trong cuộc sống.
            </p>
            <div className="pt-2">
              <a
                href="/members/vy.html"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block px-4 py-2 text-sm font-medium rounded-lg bg-sky-500 text-white hover:bg-sky-600 transition"
              >
                Xem chi tiết hồ sơ (members/vy.html)
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}