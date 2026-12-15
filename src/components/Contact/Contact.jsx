import { useState } from 'react';
import Reveal from '../UI/Reveal/Reveal';
import SectionHeader from '../UI/SectionHeader/SectionHeader';
import Button from '../UI/Button/Button';
import { contacts } from '../../data/contacts';
import { site } from '../../data/site';

function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const text =
      `Olá, Davi! Vim pelo seu portfólio.\n\n` +
      `*Nome:* ${formData.name}\n` +
      `*E-mail:* ${formData.email}\n` +
      `*Mensagem:* ${formData.message}`;

    const whatsappUrl = `${site.contact.whatsapp.url}?text=${encodeURIComponent(text)}`;

    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');

    setFormData({ name: '', email: '', message: '' });
  };

  const inputClass =
    'w-full rounded-lg border border-line bg-background-deep px-4 py-3.5 text-[15px] text-foreground outline-none transition-shadow placeholder:text-muted focus:border-primary focus:ring-[3px] focus:ring-primary/10';

  return (
    <section id="contact" className="bg-background-deep px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <SectionHeader title="Vamos Conversar?" />

        <Reveal delay={1} className="mx-auto mb-16 max-w-xl text-center text-lg text-secondary">
          <p>Pronto para dar vida às suas ideias? Preencha o formulário abaixo ou me chame diretamente.</p>
        </Reveal>

        <div className="mx-auto grid max-w-5xl grid-cols-1 gap-12 lg:grid-cols-[1fr_1.2fr] lg:items-start">
          <Reveal delay={2} className="flex flex-col gap-5">
            {contacts.map((contact) => (
              <a
                key={contact.label}
                href={contact.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-5 rounded-xl border border-line bg-surface p-5 no-underline transition-all duration-300 hover:translate-x-2 hover:border-primary sm:p-6"
              >
                <div className="flex h-[52px] w-[52px] min-w-[52px] items-center justify-center rounded-[10px] bg-primary/10 transition-colors group-hover:bg-primary/20">
                  <img
                    src={contact.icon}
                    alt=""
                    loading="lazy"
                    width="26"
                    height="26"
                    className="h-[26px] w-[26px] object-contain"
                  />
                </div>
                <div className="flex flex-col gap-1">
                  <span className="text-sm font-medium uppercase tracking-wide text-muted">
                    {contact.label}
                  </span>
                  <span className="text-base font-semibold text-foreground transition-colors group-hover:text-primary-hover">
                    {contact.info}
                  </span>
                </div>
              </a>
            ))}
          </Reveal>

          <Reveal delay={3} className="rounded-xl border border-line bg-surface p-6 sm:p-8">
            <form className="flex flex-col gap-6" onSubmit={handleSubmit}>
              <div className="flex flex-col gap-2">
                <label htmlFor="name" className="text-sm font-medium text-foreground">
                  Nome completo
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Seu nome"
                  className={inputClass}
                  required
                />
              </div>

              <div className="flex flex-col gap-2">
                <label htmlFor="email" className="text-sm font-medium text-foreground">
                  Seu e-mail
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="seu@email.com"
                  className={inputClass}
                  required
                />
              </div>

              <div className="flex flex-col gap-2">
                <label htmlFor="message" className="text-sm font-medium text-foreground">
                  Sua mensagem
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows="4"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Como posso te ajudar?"
                  className={`${inputClass} min-h-[120px] resize-y`}
                  required
                ></textarea>
              </div>

              <Button type="submit" variant="primary" className="mt-2 w-full">
                Enviar pelo WhatsApp
              </Button>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export default Contact;
