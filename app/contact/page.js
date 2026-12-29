import ContactForm from "@/components/ContactForm";

export default function Contact() {
  return (
    <section className="mx-auto max-w-lg">
      <h1 className="font-display text-4xl font-bold text-plum">Contact us</h1>
      <p className="mb-6 mt-2 text-muted">Ask about a product or an order.</p>
      <ContactForm />
    </section>
  );
}
