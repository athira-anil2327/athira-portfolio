import { Presentation } from 'lucide-react';

export default function TeachingSharing() {
  const sessions = [
    {
      badge: "15-Minute Weekday Sessions",
      organization: "Web Development with SWAG",
      topic: "Topic: Introduction to HTML — Tags and Elements",
      description: "Conducted a short student-led introductory session covering HTML fundamentals, tags and elements.",
      tags: ['Technical Knowledge', 'Communication', 'Leadership', 'Mentoring']
    },
    {
      badge: "AI & ML SESSION",
      organization: "MAR BASELIOS PUBLIC SCHOOL, KOTTAYAM",
      date: "1 OCTOBER 2026",
      topic: "Topic: Introduction to Artificial Intelligence & Machine Learning",
      description: "Conducted a session on Artificial Intelligence and Machine Learning for 10th grade students, covering the three domains of AI — Data Science, Computer Vision, and Natural Language Processing.",
      tags: ['AI & MACHINE LEARNING', 'DATA SCIENCE', 'COMPUTER VISION', 'NATURAL LANGUAGE PROCESSING']
    }
  ];

  return (
    <section className="py-12 px-6 md:px-12 relative">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl font-serif font-bold text-text-cream mb-8 flex items-center gap-4">
          <span className="w-12 h-px bg-sakura"></span>
          TEACHING & KNOWLEDGE SHARING
        </h2>

        <div className="flex flex-col gap-6">
          {sessions.map((session, index) => (
            <div key={index} className="glass-card p-8 md:p-10 flex flex-col md:flex-row gap-8 items-start md:items-center hover:border-sakura/50 transition-colors duration-500">
              <div className="w-16 h-16 rounded-full bg-brand-bg border border-sakura/30 flex items-center justify-center text-sakura shrink-0">
                <Presentation size={32} strokeWidth={1.5} />
              </div>
              <div>
                <div className="flex flex-wrap items-center gap-3 mb-2">
                  <span className="text-xs font-sans bg-sakura text-dark-chocolate px-2 py-1 rounded font-medium tracking-wide uppercase">
                    {session.badge}
                  </span>
                  <span className="text-milk-tea text-xs font-sans uppercase tracking-widest flex items-center gap-2">
                    {session.organization} 
                    {session.date && (
                      <>
                        <span className="w-1 h-1 rounded-full bg-aloewood/50"></span>
                        {session.date}
                      </>
                    )}
                  </span>
                </div>
                <h3 className={`text-xl font-serif font-medium text-text-cream ${session.description ? 'mb-3' : 'mb-4'}`}>
                  {session.topic}
                </h3>
                {session.description && (
                  <p className="text-text-beige text-[15px] font-sans leading-relaxed max-w-3xl mb-4">
                    {session.description}
                  </p>
                )}
                <div className="flex flex-wrap gap-2">
                  {session.tags.map((tag, idx) => (
                    <span key={idx} className="bg-brand-bg-card-hover border border-aloewood/50 text-text-beige text-[11px] uppercase tracking-wider px-3 py-1 rounded-full">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
