import FadeIn from '../components/FadeIn';

const WHATSAPP_URL =
  'https://wa.me/5567981804794?text=Ol%C3%A1%2C%20Andrei!%20Tudo%20bem%3F%20Analisei%20seu%20perfil%20e%20achei%20suas%20experi%C3%AAncias%20interessantes.%20Gostaria%20de%20conversar%20com%20voc%C3%AA%20sobre%20algumas%20oportunidades%20profissionais.';

function LinkedinIcon() {
  return (
    <svg viewBox="0 0 24 24" className="w-7 h-7 sm:w-8 sm:h-8" fill="currentColor" aria-hidden="true">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" className="w-7 h-7 sm:w-8 sm:h-8" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <rect x="2.5" y="2.5" width="19" height="19" rx="5.5" />
      <circle cx="12" cy="12" r="4.3" />
      <circle cx="17.6" cy="6.4" r="1.1" fill="currentColor" stroke="none" />
    </svg>
  );
}

function WhatsappIcon() {
  return (
    <svg viewBox="0 0 24 24" className="w-7 h-7 sm:w-8 sm:h-8" fill="currentColor" aria-hidden="true">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}

const LINKS = [
  { name: 'LinkedIn', handle: 'andrei-jesus', href: 'https://www.linkedin.com/in/andrei-jesus-082125263/', Icon: LinkedinIcon },
  { name: 'Instagram', handle: '@ssouzandrei', href: 'https://www.instagram.com/ssouzandrei/', Icon: InstagramIcon },
  { name: 'WhatsApp', handle: '(67) 98180-4794', href: WHATSAPP_URL, Icon: WhatsappIcon },
];

export default function ContactSection() {
  return (
    <section id="contact" className="px-5 sm:px-8 md:px-10 pt-16 sm:pt-20 md:pt-24 pb-16 sm:pb-20" style={{ background: '#0C0C0C' }}>
      <FadeIn
        as="h2"
        y={40}
        className="hero-heading font-black uppercase leading-none tracking-tight text-center"
        style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}
      >
        Contato
      </FadeIn>
      <FadeIn
        as="p"
        delay={0.1}
        y={20}
        className="text-[#D7E2EA]/70 font-light text-center mx-auto max-w-[520px] mt-6 sm:mt-8 mb-12 sm:mb-16"
        style={{ fontSize: 'clamp(0.95rem, 1.6vw, 1.2rem)' }}
      >
        Vamos conversar sobre dados, projetos ou oportunidades. Escolha o canal que preferir.
      </FadeIn>

      <div className="max-w-5xl mx-auto grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-5">
        {LINKS.map(({ name, handle, href, Icon }, i) => (
          <FadeIn key={name} delay={0.15 + i * 0.1} y={30}>
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Abrir ${name} de Andrei`}
              className="group flex sm:flex-col items-center sm:items-start gap-4 sm:gap-6 rounded-[28px] sm:rounded-[36px] p-5 sm:p-7 transition-all duration-300 hover:-translate-y-1"
              style={{
                background:
                  'radial-gradient(circle at 20% 15%, rgba(39, 16, 157, 0.45), transparent 60%), radial-gradient(circle at 85% 90%, rgba(191, 155, 47, 0.18), transparent 55%), #121019',
                border: '1px solid rgba(215, 226, 234, 0.14)',
              }}
            >
              <span
                className="flex items-center justify-center w-14 h-14 sm:w-16 sm:h-16 rounded-2xl text-white shrink-0 transition-transform duration-300 group-hover:scale-105"
                style={{
                  background: 'linear-gradient(135deg, #27109D 0%, #5A3FA8 55%, #BF9B2F 100%)',
                  boxShadow: '0 8px 24px rgba(39, 16, 157, 0.45), inset 2px 2px 8px rgba(255, 255, 255, 0.3)',
                }}
              >
                <Icon />
              </span>
              <span className="flex flex-col min-w-0 flex-1">
                <span className="text-[#D7E2EA] font-medium uppercase tracking-wider text-base sm:text-lg">{name}</span>
                <span className="text-[#D7E2EA]/60 font-light text-sm truncate">{handle}</span>
              </span>
              <span className="text-[#BF9B2F] text-xl sm:self-end transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true">
                →
              </span>
            </a>
          </FadeIn>
        ))}
      </div>

      <p className="text-center text-[#D7E2EA]/35 text-xs sm:text-sm font-light mt-16 sm:mt-20">
        © {new Date().getFullYear()} Andrei Jesus · Análise de Dados e Business Intelligence
      </p>
    </section>
  );
}
