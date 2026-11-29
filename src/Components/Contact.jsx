import { useState } from 'react';
import { ArrowUpRight, Github, Linkedin, Mail, MapPin, Phone, Send } from 'lucide-react';
import SectionHeading from './SectionHeading';

const email = 'elbarae.akachar@gmail.com';

function ContactForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState(null);

  async function handleSubmit(event) {
    event.preventDefault();
    if (isSubmitting) return;

    const form = event.currentTarget;
    const fields = new FormData(form);
    const name = fields.get('name');
    const fromEmail = fields.get('email');
    setStatus(null);
    setIsSubmitting(true);

    try {
      const { default: emailjs } = await import('@emailjs/browser');
      await emailjs.send('service_ivx8hcj', 'template_exwnxvq', {
        from_name: name,
        from_email: fromEmail,
        message: fields.get('message'),
        to_name: 'Elbarae Akachar',
        reply_to: fromEmail,
        subject: `Portfolio Contact: Message de ${name}`,
        timestamp: new Date().toLocaleString('fr-FR', {
          timeZone: 'Africa/Casablanca',
          year: 'numeric', month: 'long', day: 'numeric', hour: '2-digit', minute: '2-digit'
        }),
        source: 'Portfolio Website',
        user_agent: navigator.userAgent.substring(0, 100)
      }, '_WrWbm2NpOsEz7DRm');
      form.reset();
      setStatus({ type: 'success', message: 'Thanks for reaching out. Your message was sent.' });
    } catch {
      setStatus({ type: 'error', message: 'Your message could not be sent. Try again or contact me by email.' });
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit} data-reveal>
      <h3>Send a message</h3>
      <fieldset disabled={isSubmitting}>
        <div className="form-fields">
          <label htmlFor="name">Name<input id="name" name="name" autoComplete="name" placeholder="Your name" required /></label>
          <label htmlFor="email">Email<input id="email" name="email" type="email" autoComplete="email" placeholder="you@example.com" required /></label>
        </div>
        <label htmlFor="message">Message<textarea id="message" name="message" rows={5} placeholder="Tell me about your project or opportunity." required /></label>
        <button className="button button-primary" type="submit">{isSubmitting ? 'Sending…' : 'Send message'} <Send size={16} aria-hidden="true" /></button>
      </fieldset>
      <div className="form-status" role="status">
        {status && <p className={`form-status-${status.type}`}>{status.message}</p>}
      </div>
    </form>
  );
}

export default function ContactSection() {
  return (
    <section id="contact" className="section section-contact" aria-labelledby="contact-title">
      <div className="page-frame contact-layout">
        <div>
          <SectionHeading section="contact" label="Contact" title="Let’s work together." description="I’m open to software engineering roles and freelance projects." />
          <ul className="contact-details" data-reveal>
            <li><Mail size={20} aria-hidden="true" /><a href={`mailto:${email}`}>{email}</a></li>
            <li><Phone size={20} aria-hidden="true" /><a href="tel:+212651587922">+212 651 587 922</a></li>
            <li><MapPin size={20} aria-hidden="true" />Tétouan, Morocco</li>
          </ul>
          <div className="contact-socials" data-reveal>
            <a className="button button-outline" href="https://github.com/el-barae" target="_blank" rel="noopener noreferrer"><Github size={17} aria-hidden="true" /> GitHub <ArrowUpRight size={15} aria-hidden="true" /></a>
            <a className="button button-outline" href="https://www.linkedin.com/in/el-barae-akachar/" target="_blank" rel="noopener noreferrer"><Linkedin size={17} aria-hidden="true" /> LinkedIn <ArrowUpRight size={15} aria-hidden="true" /></a>
          </div>
        </div>
        <ContactForm />
      </div>
    </section>
  );
}
