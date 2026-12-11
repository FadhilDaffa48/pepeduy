"use client";

import { useEffect, useRef, useState, type CSSProperties, type MouseEvent, type ReactNode, type UIEvent } from "react";
import { ArrowUpRight, BookOpen, CircleHelp, X } from "lucide-react";
import { Brand } from "@/components/brand";

function DialogScroll({ label, children }: { label: string; children: ReactNode }) {
  const scrollArea = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);
  const [hasOverflow, setHasOverflow] = useState(false);

  useEffect(() => {
    const element = scrollArea.current;
    if (!element) return;

    const dialog = element.closest("dialog");
    function resetScroll() {
      const currentElement = scrollArea.current;
      if (!currentElement) return;
      currentElement.scrollTo({ top: 0, behavior: "instant" });
      setProgress(0);
    }

    function measure() {
      const currentElement = scrollArea.current;
      if (!currentElement) return;

      const scrollableDistance = currentElement.scrollHeight - currentElement.clientHeight;
      setHasOverflow(scrollableDistance > 1);
      setProgress(scrollableDistance > 1
        ? Math.round((currentElement.scrollTop / scrollableDistance) * 100)
        : 0);
    }

    const observer = new ResizeObserver(measure);
    observer.observe(element);
    dialog?.addEventListener("close", resetScroll);
    measure();
    return () => {
      observer.disconnect();
      dialog?.removeEventListener("close", resetScroll);
    };
  }, []);

  function updateProgress(event: UIEvent<HTMLDivElement>) {
    const element = event.currentTarget;
    const scrollableDistance = element.scrollHeight - element.clientHeight;
    setProgress(scrollableDistance > 1
      ? Math.round((element.scrollTop / scrollableDistance) * 100)
      : 0);
  }

  return (
    <div className="footer-dialog-scroll-frame" data-scrolled={progress > 0} data-at-end={progress >= 99}>
      {hasOverflow && <div className="footer-dialog-progress" role="progressbar" aria-label={`${label} reading progress`} aria-valuemin={0} aria-valuemax={100} aria-valuenow={progress}>
        <span style={{ width: `${progress}%`, "--target-progress": `${progress}%` } as CSSProperties} />
      </div>}
      <div className="footer-dialog-fade footer-dialog-fade-top" aria-hidden="true" />
      {hasOverflow && <div className="footer-dialog-fade footer-dialog-fade-bottom" aria-hidden="true" />}
      <div className="footer-dialog-scroll" ref={scrollArea} onScroll={updateProgress}>{children}</div>
    </div>
  );
}

export function Footer() {
  const aboutDialog = useRef<HTMLDialogElement>(null);
  const privacyDialog = useRef<HTMLDialogElement>(null);
  const termsDialog = useRef<HTMLDialogElement>(null);

  function openDialog(dialogRef: { current: HTMLDialogElement | null }) {
    const dialog = dialogRef.current;
    if (!dialog) return;
    dialog.showModal();
    requestAnimationFrame(() => {
      dialog.querySelector<HTMLElement>(".footer-dialog-scroll")?.scrollTo({ top: 0, behavior: "instant" });
    });
  }

  function closeOnBackdrop(event: MouseEvent<HTMLDialogElement>) {
    const bounds = event.currentTarget.getBoundingClientRect();
    const { clientX, clientY } = event;
    if (clientX < bounds.left || clientX > bounds.right || clientY < bounds.top || clientY > bounds.bottom) {
      event.currentTarget.close();
    }
  }

  return (
    <footer className="footer">
      <div className="shell footer-inner">
        <div className="footer-main">
          <div className="footer-brand">
            <Brand />
            <p className="footer-tagline">A clearer way through exam season.</p>
            <p className="footer-description">Know what to study first, and make the time you have count.</p>
            <div className="footer-shortcuts" aria-label="Quick links">
              <a href="#features" aria-label="Explore ExamMate features"><BookOpen size={18} aria-hidden="true" /></a>
              <a href="#faq" aria-label="Read frequently asked questions"><CircleHelp size={18} aria-hidden="true" /></a>
            </div>
          </div>

          <div className="footer-columns">
            <nav className="footer-column" aria-label="Product">
              <h2>Product</h2>
              <ul>
                <li><a href="#features">Features</a></li>
                <li><a href="#how-it-works">How it works</a></li>
                <li><a href="#demo">Interactive demo</a></li>
              </ul>
            </nav>
            <nav className="footer-column" aria-label="Company">
              <h2>Company</h2>
              <ul>
                <li><button type="button" onClick={() => openDialog(aboutDialog)}>About ExamMate</button></li>
                <li><a href="#how-it-works">Our approach</a></li>
              </ul>
            </nav>
            <nav className="footer-column" aria-label="Resources">
              <h2>Resources</h2>
              <ul>
                <li><a href="#faq">FAQs</a></li>
                <li><a href="#demo">Try the demo</a></li>
              </ul>
            </nav>
            <nav className="footer-column" aria-label="Legal">
              <h2>Legal</h2>
              <ul>
                <li><button type="button" onClick={() => openDialog(privacyDialog)}>Privacy</button></li>
                <li><button type="button" onClick={() => openDialog(termsDialog)}>Terms</button></li>
              </ul>
            </nav>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© 2026 ExamMate. Made for more focused study days.</p>
          <a className="footer-back-top" href="#top">Back to top <ArrowUpRight size={15} aria-hidden="true" /></a>
        </div>
      </div>

      <dialog className="footer-dialog footer-dialog-scrollable" ref={aboutDialog} aria-labelledby="about-dialog-title" onClick={closeOnBackdrop}>
        <DialogScroll label="About ExamMate">
        <form method="dialog"><button className="footer-dialog-close" aria-label="Close dialog"><X size={20} aria-hidden="true" /></button></form>
        <p className="eyebrow">About ExamMate</p>
        <h2 id="about-dialog-title">Less stress. Better plans. Smarter studying.</h2>
        <p>ExamMate was created with a simple belief: studying effectively shouldn’t mean spending hours figuring out what to study next.</p>
        <p>We understand how overwhelming exam season can be. Between multiple subjects, competing deadlines, and limited study time, students often struggle to decide where to begin.</p>
        <p>ExamMate brings clarity to that process by helping students prioritize subjects, organize their study schedules, and build personalized study plans around their available time.</p>
        <h3 className="footer-dialog-subheading">Our Mission</h3>
        <p>To make academic planning simpler, smarter, and more accessible, empowering students to approach every exam with confidence.</p>
        <p>We believe that better preparation begins with a better plan.</p>
        <a className="button button-primary button-pill" href="#how-it-works" onClick={() => aboutDialog.current?.close()}>See how it works <ArrowUpRight size={16} aria-hidden="true" /></a>
        </DialogScroll>
      </dialog>

      <dialog className="footer-dialog footer-dialog-scrollable" ref={privacyDialog} aria-labelledby="privacy-dialog-title" onClick={closeOnBackdrop}>
        <DialogScroll label="Privacy Policy">
        <form method="dialog"><button className="footer-dialog-close" aria-label="Close dialog"><X size={20} aria-hidden="true" /></button></form>
        <p className="eyebrow">Last updated: December 2026</p>
        <h2 id="privacy-dialog-title">Privacy Policy</h2>
        <p>At ExamMate, we believe that your privacy matters. This policy explains how information may be handled when you interact with our platform.</p>
        <h3 className="footer-dialog-subheading">Information We Collect</h3>
        <p>Depending on the features you use, ExamMate may process information such as study preferences, subject details, exam schedules, available study time, and basic usage information.</p>
        <h3 className="footer-dialog-subheading">How We Use Information</h3>
        <p>Information may be used to:</p>
        <ul className="footer-dialog-list">
          <li>Personalize your study planning experience.</li>
          <li>Improve platform functionality and usability.</li>
          <li>Understand how students interact with our features.</li>
          <li>Maintain the reliability and security of our services.</li>
        </ul>
        <h3 className="footer-dialog-subheading">Data Privacy</h3>
        <p>ExamMate is designed with privacy in mind. We aim to minimize unnecessary data collection and encourage users to avoid entering sensitive personal information into the online demo.</p>
        <h3 className="footer-dialog-subheading">Cookies and Local Storage</h3>
        <p>Our website may use cookies or browser storage to support essential functionality and improve your browsing experience.</p>
        <h3 className="footer-dialog-subheading">Policy Updates</h3>
        <p>This Privacy Policy may be updated as ExamMate evolves and introduces new features. Any changes will be reflected on this page.</p>
        <form method="dialog"><button className="button button-primary footer-dialog-done">Close</button></form>
        </DialogScroll>
      </dialog>

      <dialog className="footer-dialog footer-dialog-scrollable" ref={termsDialog} aria-labelledby="terms-dialog-title" onClick={closeOnBackdrop}>
        <DialogScroll label="Terms of Service">
        <form method="dialog"><button className="footer-dialog-close" aria-label="Close dialog"><X size={20} aria-hidden="true" /></button></form>
        <p className="eyebrow">Last updated: December 2026</p>
        <h2 id="terms-dialog-title">Terms of Service</h2>
        <p>Welcome to ExamMate. By accessing or using our platform, you agree to the following terms.</p>
        <h3 className="footer-dialog-subheading">Use of Our Services</h3>
        <p>ExamMate is designed to help students organize their academic activities, prioritize study materials, and create personalized study plans.</p>
        <p>You agree to use the platform responsibly and for lawful purposes.</p>
        <h3 className="footer-dialog-subheading">Study Recommendations</h3>
        <p>ExamMate provides study planning recommendations based on the information available. These recommendations are intended to support your academic preparation and should not replace your own judgment.</p>
        <p>ExamMate does not guarantee specific academic results, examination scores, or educational outcomes.</p>
        <h3 className="footer-dialog-subheading">Intellectual Property</h3>
        <p>The ExamMate brand, interface, design, and original content may not be reproduced or distributed without appropriate permission.</p>
        <h3 className="footer-dialog-subheading">Service Availability</h3>
        <p>Features and functionality may evolve over time as we continue improving the ExamMate experience. Certain features may be modified, updated, or discontinued.</p>
        <h3 className="footer-dialog-subheading">Limitation of Liability</h3>
        <p>Users remain responsible for their study decisions, schedules, and academic preparation.</p>
        <h3 className="footer-dialog-subheading">Changes to These Terms</h3>
        <p>These terms may be revised periodically to reflect improvements to our platform and services.</p>
        <form method="dialog"><button className="button button-primary footer-dialog-done">Close</button></form>
        </DialogScroll>
      </dialog>
    </footer>
  );
}
