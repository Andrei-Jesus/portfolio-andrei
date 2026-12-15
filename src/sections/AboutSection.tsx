import FadeIn from '../components/FadeIn';
import AnimatedText from '../components/AnimatedText';
import ContactButton from '../components/ContactButton';

const DECOR = [
  { src: '/icons/database.svg', alt: 'Banco de dados', cls: 'w-[120px] sm:w-[160px] md:w-[210px] top-[4%] left-[1%] sm:left-[2%] md:left-[4%]', delay: 0.1, x: -80 },
  { src: '/icons/barchart.svg', alt: 'Gráfico de barras', cls: 'w-[100px] sm:w-[140px] md:w-[180px] bottom-[8%] left-[3%] sm:left-[6%] md:left-[10%]', delay: 0.25, x: -80 },
  { src: '/icons/spreadsheet.svg', alt: 'Planilha', cls: 'w-[120px] sm:w-[160px] md:w-[210px] top-[4%] right-[1%] sm:right-[2%] md:right-[4%]', delay: 0.15, x: 80 },
  { src: '/icons/piechart.svg', alt: 'Gráfico de pizza', cls: 'w-[130px] sm:w-[170px] md:w-[220px] bottom-[8%] right-[3%] sm:right-[6%] md:right-[10%]', delay: 0.3, x: 80 },
];

const ABOUT_TEXT =
  'Estudante de Sistemas de Informação, com direcionamento profissional em Análise de Dados e Business Intelligence. Possuo conhecimentos em SQL, Power BI, Excel e Python, aplicados à exploração, tratamento e visualização de dados. Tenho experiência no desenvolvimento de dashboards e projetos analíticos, com foco na identificação de indicadores, geração de insights e apoio à tomada de decisões estratégicas. Busco transformar dados em inteligência de negócio, contribuindo para a eficiência e os resultados das organizações.';

export default function AboutSection() {
  return (
    <section id="about" className="relative min-h-screen flex items-center justify-center px-5 sm:px-8 md:px-10 py-20">
      {DECOR.map((d) => (
        <FadeIn key={d.src} delay={d.delay} x={d.x} y={0} duration={0.9} className={`absolute pointer-events-none ${d.cls}`}>
          <img src={d.src} alt={d.alt} className="w-full h-auto" />
        </FadeIn>
      ))}

      <div className="relative z-10 flex flex-col items-center gap-16 sm:gap-20 md:gap-24">
        <div className="flex flex-col items-center gap-10 sm:gap-14 md:gap-16">
          <FadeIn
            as="h2"
            delay={0}
            y={40}
            className="hero-heading font-black uppercase leading-none tracking-tight text-center"
            style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}
          >
            Sobre mim
          </FadeIn>
          <AnimatedText
            text={ABOUT_TEXT}
            className="text-[#D7E2EA] font-medium text-center leading-relaxed max-w-[560px]"
            style={{ fontSize: 'clamp(1rem, 2vw, 1.35rem)' }}
          />
        </div>
        <ContactButton />
      </div>
    </section>
  );
}
