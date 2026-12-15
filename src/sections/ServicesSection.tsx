import FadeIn from '../components/FadeIn';

const SERVICES = [
  { name: 'Coleta e tratamento de dados', desc: 'Extrair, organizar, limpar e preparar dados de diferentes fontes.' },
  { name: 'Análise de dados', desc: 'Identificar padrões, tendências e oportunidades por meio de análises estatísticas.' },
  { name: 'Criação de dashboards e relatórios', desc: 'Desenvolver painéis interativos no Power BI para acompanhar indicadores e resultados.' },
  { name: 'Monitoramento de KPIs', desc: 'Acompanhar métricas de desempenho e avaliar resultados da empresa.' },
  { name: 'Geração de insights estratégicos', desc: 'Transformar dados em informações relevantes para apoiar a tomada de decisões.' },
];

export default function ServicesSection() {
  return (
    <section
      id="price"
      className="rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px] px-5 sm:px-8 md:px-10 py-20 sm:py-24 md:py-32"
      style={{ background: '#FFFFFF', color: '#0C0C0C' }}
    >
      <FadeIn
        as="h2"
        y={40}
        className="font-black uppercase text-center leading-none tracking-tight mb-16 sm:mb-20 md:mb-28"
        style={{ fontSize: 'clamp(3rem, 12vw, 160px)', color: '#0C0C0C' }}
      >
        Serviços
      </FadeIn>

      <div className="max-w-5xl mx-auto">
        {SERVICES.map((s, i) => (
          <FadeIn
            key={s.name}
            delay={i * 0.1}
            className="flex items-center gap-6 sm:gap-10 md:gap-14 py-8 sm:py-10 md:py-12"
            style={{
              borderTop: '1px solid rgba(12, 12, 12, 0.15)',
              borderBottom: i === SERVICES.length - 1 ? '1px solid rgba(12, 12, 12, 0.15)' : undefined,
            }}
          >
            <span className="font-black leading-none shrink-0" style={{ fontSize: 'clamp(3rem, 10vw, 140px)', color: '#0C0C0C' }}>
              {String(i + 1).padStart(2, '0')}
            </span>
            <div className="flex flex-col gap-2 sm:gap-3">
              <h3 className="font-medium uppercase" style={{ fontSize: 'clamp(1rem, 2.2vw, 2.1rem)' }}>
                {s.name}
              </h3>
              <p className="font-light leading-relaxed max-w-2xl" style={{ fontSize: 'clamp(0.85rem, 1.6vw, 1.25rem)', opacity: 0.6 }}>
                {s.desc}
              </p>
            </div>
          </FadeIn>
        ))}
      </div>
    </section>
  );
}
