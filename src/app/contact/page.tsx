import ContactInfo from '@/components/ContactInfo';
import ContactForm from '@/components/ContactForm';
import { BookingSection } from '@/components/BookingSection';
import { PageIntro } from '@/components/PageIntro';

export default function Contact() {
  return (
    <main className="cinematic-home inner-page">
      <PageIntro
        label="Let’s connect"
        title="Good systems start"
        emphasis="with a conversation."
        description="Have a workflow to simplify, a product to build or a role that fits? Tell me what you have in mind."
      >
        <a href="#book" className="text-link">
          Book a discovery call
        </a>
      </PageIntro>
      <section className="wrap contact-main">
        <ContactForm />
        <ContactInfo />
      </section>
      <div className="wrap">
        <BookingSection />
      </div>
    </main>
  );
}
