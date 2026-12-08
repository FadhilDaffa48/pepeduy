import {
  ArrowRight, BookOpen, CalendarDays, Check, Download,
  ChevronDown, Clock3, Focus, GraduationCap, Layers3, ListOrdered, Sparkles, Timer,
} from "lucide-react";
import { Brand } from "@/components/brand";
import { Navigation } from "@/components/navigation";
import { HeroVisual, Phone, PriorityPreview } from "@/components/product-visuals";
import { Reveal } from "@/components/reveal";
import { StudyDemo } from "@/components/study-demo";
import { getDownloadOptions } from "@/lib/downloads";
import { downloadHref, faqs, navigation } from "@/lib/site";

const problems = [
  { Icon: Layers3, title: "Too much to cover", text: "Lecture slides, reading lists and notes all compete for your attention." },
  { Icon: CalendarDays, title: "Exams pile up", text: "When exam dates are close, it’s hard to decide what deserves your time first." },
  { Icon: Timer, title: "Study time is limited", text: "A plan has to fit around classes, work and everything else in your week." },
];

const steps = [
  { Icon: CalendarDays, title: "Add your exams", text: "Enter your exam dates, the topics they cover and how confident you feel about each one." },
  { Icon: Sparkles, title: "Get your recommendations", text: "Share when you’re free to study. ExamMate ranks your priorities and divides up your time." },
  { Icon: BookOpen, title: "Start studying", text: "Follow your schedule and update the plan if your availability changes." },
];

export default function Home() {
  const downloadOptions = getDownloadOptions();
  const appAvailable = downloadOptions.length > 0;

  return (
    <div id="top">
      <a className="skip-link" href="#main">Skip to content</a>
      <Navigation />
      <main id="main" tabIndex={-1}>
        <section className="hero" aria-labelledby="hero-title">
          <div className="shell hero-grid">
            <div className="hero-copy">
              <div className="hero-label"><GraduationCap size={17} aria-hidden /> Made for university exam season</div>
              <h1 id="hero-title">Less stressing.<br /><span>More studying.</span></h1>
              <p>Know what to study first. ExamMate turns your exam dates, topics and free time into a study plan that fits your week.</p>
              <div className="hero-actions">
                <a className="button button-primary button-download" href={downloadHref}><Download size={20} aria-hidden /> Download ExamMate</a>
                <a className="button button-secondary" href="#how-it-works">See how it works <ArrowRight size={17} aria-hidden /></a>
              </div>
              {!appAvailable && <p className="hero-availability">Mobile download is not available yet.</p>}
            </div>
            <Reveal className="hero-visual"><HeroVisual /></Reveal>
          </div>
        </section>

        <section className="problem section" aria-labelledby="problem-title">
          <div className="shell">
            <div className="section-intro section-intro-split">
              <div><p className="eyebrow">The exam-week problem</p><h2 id="problem-title">Where do I even start?</h2></div>
              <p>Planning can take up the time you meant to spend studying. ExamMate helps you make those decisions and get started.</p>
            </div>
            <div className="problem-grid">
              {problems.map(({ Icon, title, text }) => (
                <article key={title} className="problem-item">
                  <span className="problem-icon"><Icon size={22} aria-hidden /></span>
                  <div><h3>{title}</h3><p>{text}</p></div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section features" id="features" tabIndex={-1} aria-labelledby="features-title">
          <div className="shell">
            <div className="section-intro">
              <p className="eyebrow">The study toolkit</p>
              <h2 id="features-title">A plan for what matters most.</h2>
              <p>See where to start, what to cover, and how much time to spend on it.</p>
            </div>
            <div className="bento">
              <article className="feature-card feature-priority">
                <div className="feature-copy"><span className="feature-icon"><ListOrdered size={22} aria-hidden /></span><h3>Decide what to study first</h3><p>See which exams need your attention and why each one ranks where it does.</p></div>
                <PriorityPreview />
              </article>
              <article className="feature-card feature-time">
                <div className="feature-copy"><span className="feature-icon"><Clock3 size={22} aria-hidden /></span><h3>Make your time count</h3><p>Divide the hours you have across exams and topics.</p></div>
                <div className="allocation-preview" aria-hidden="true">
                  <div><strong>3 hours</strong><span>available to study</span></div>
                  <div className="allocation-bar"><i /><i /><i /></div>
                </div>
              </article>
              <article className="feature-card feature-topics">
                <div className="feature-copy"><span className="feature-icon"><Focus size={22} aria-hidden /></span><h3>Focus on specific topics</h3><p>Get an ordered list of topics based on what you know and what still needs practice.</p></div>
                <div className="mini-decoration" aria-hidden="true"><BookOpen size={35} strokeWidth={1.45} /><Sparkles size={18} /></div>
              </article>
              <article className="feature-card feature-exams">
                <div className="feature-copy"><span className="feature-icon"><CalendarDays size={22} aria-hidden /></span><h3>Keep exams in one place</h3><p>Organise your dates and material before you build your study schedule.</p></div>
                <div className="calendar-decoration" aria-hidden="true"><span>Thu</span><strong>03</strong></div>
              </article>
            </div>
          </div>
        </section>

        <section className="section showcase" aria-labelledby="showcase-title">
          <div className="shell">
            <div className="section-intro section-intro-center">
              <p className="eyebrow">A look inside ExamMate</p>
              <h2 id="showcase-title">From priorities to a schedule</h2>
              <p>See how the ExamMate mobile prototype turns your exam details into a plan. The original screens are in Indonesian.</p>
            </div>
            <div className="showcase-row">
              <Reveal className="showcase-art showcase-priority">
                <Phone screen="detail" alt="Course detail showing the factors behind a high priority, including exam urgency and topic understanding" className="phone-back" />
                <Phone screen="priority" alt="Study plan showing a recommendation to start with Databases and the time allocated to the course" className="phone-front" />
              </Reveal>
              <div className="showcase-copy">
                <span className="showcase-icon"><ListOrdered size={24} aria-hidden /></span>
                <h3>See why a subject comes first.</h3>
                <p>Open a course to see how the exam date, your understanding, the amount of material and the grade weight affect its priority.</p>
                <ul className="check-list">
                  <li><Check size={19} aria-hidden /> See your highest-priority exam at a glance.</li>
                  <li><Check size={19} aria-hidden /> See what to review first within each course.</li>
                </ul>
              </div>
            </div>
            <div className="showcase-row showcase-reverse">
              <Reveal className="showcase-art showcase-schedule">
                <Phone screen="schedule" alt="Study schedule displaying dated study sessions and their durations" className="phone-schedule" />
                <div className="showcase-tag" aria-hidden="true"><Clock3 size={20} /> Study in your free time</div>
              </Reveal>
              <div className="showcase-copy">
                <span className="showcase-icon"><CalendarDays size={24} aria-hidden /></span>
                <h3>Fit studying into your week.</h3>
                <p>Turn the time you have free into specific study sessions, with a topic and duration for each one.</p>
                <ul className="check-list">
                  <li><Check size={19} aria-hidden /> See what to study in each session.</li>
                  <li><Check size={19} aria-hidden /> Recalculate the plan when your time changes.</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section className="section how-section" id="how-it-works" tabIndex={-1} aria-labelledby="how-title">
          <div className="shell">
            <div className="section-intro section-intro-center"><p className="eyebrow">How it works</p><h2 id="how-title">Build your plan in three steps.</h2></div>
            <ol className="steps">
              {steps.map(({ Icon, title, text }) => (
                <li key={title}>
                  <span className="step-icon"><Icon size={25} aria-hidden /></span>
                  <h3>{title}</h3><p>{text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="section demo-section" id="demo" tabIndex={-1} aria-labelledby="demo-title">
          <div className="shell demo-shell">
            <div className="section-intro">
              <p className="eyebrow">Interactive demo</p>
              <h2 id="demo-title">Try a sample study plan.</h2>
              <p>Pick an exam and change how much time you have. See how the time for each topic changes.</p>
            </div>
            <StudyDemo />
          </div>
        </section>

        <section className="section about" id="about" tabIndex={-1} aria-labelledby="about-title">
          <div className="shell about-grid">
            <div><p className="eyebrow">About ExamMate</p><h2 id="about-title">Built for the decisions before you study.</h2></div>
            <p>ExamMate started as a university Digital Product Management project. It helps students prepare for overlapping exams by explaining what to study first and building a schedule around the time they have.</p>
          </div>
        </section>

        <section className="section faq" id="faq" tabIndex={-1} aria-labelledby="faq-title">
          <div className="shell faq-grid">
            <div className="section-intro"><p className="eyebrow">FAQ</p><h2 id="faq-title">Common questions</h2></div>
            <div className="faq-items">
              {faqs.map(({ question, answer }) => (
                <details name="exammate-faq" key={question}>
                  <summary>{question}<ChevronDown size={21} aria-hidden /></summary>
                  <p>{answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="final-section" id="download" tabIndex={-1} aria-labelledby="final-title">
          <div className="shell final-panel">
            <div className="final-motif" aria-hidden="true"><i /><i /><i /></div>
            <div className="final-content">
              <h2 id="final-title">Download ExamMate</h2>
              {appAvailable
                ? <p>Get ExamMate on your phone and plan what to study for exam week.</p>
                : <p>The mobile app isn’t available to download yet. You can explore a sample study plan in your browser.</p>}
              <div className="final-actions">
                {downloadOptions.map(({ label, href, download }) => (
                  <a key={label} className="button button-inverse button-download" href={href} download={download}>
                    <Download size={19} aria-hidden /> {label}
                  </a>
                ))}
                {!appAvailable && <a className="button button-inverse" href="#demo">Explore the online demo <ArrowRight size={18} aria-hidden /></a>}
              </div>
            </div>
          </div>
        </section>
      </main>
      <footer className="footer">
        <div className="shell footer-inner">
          <Brand />
          <nav aria-label="Footer"><ul>{[...navigation, { href: "#about", label: "About" }].map(({ href, label }) => <li key={href}><a href={href}>{label}</a></li>)}</ul></nav>
          <p>University launch simulation</p>
        </div>
      </footer>
    </div>
  );
}
