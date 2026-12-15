import { motion, useScroll, useTransform, type MotionValue } from 'framer-motion';
import { useRef } from 'react';
import FadeIn from '../components/FadeIn';
import LiveProjectButton from '../components/LiveProjectButton';

const GITHUB = 'https://github.com/Andrei-Jesus';

interface Project {
  name: string;
  category: string;
  description: string;
  highlightsTitle: string;
  highlights: { label: string; value?: string }[];
  tech: string[];
  art: string;
  url: string;
  note?: string;
}

const PROJECTS: Project[] = [
  {
    name: 'Concessionária de Veículos',
    category: 'Banco de dados + Dashboard',
    description:
      'Banco de dados modelado no MySQL, consultas SQL para responder perguntas de negócio e dashboard no Power BI com medidas em DAX, simulando estoque, vendas, vendedores, clientes e test drives.',
    highlightsTitle: 'Principais insights',
    highlights: [
      { label: 'Faturamento total', value: 'R$ 2,72 mi' },
      { label: 'Veículos vendidos', value: '35' },
      { label: 'Ticket médio', value: 'R$ 77,79 mil' },
      { label: 'Conversão de test drive', value: '20%' },
    ],
    tech: ['MySQL', 'SQL', 'Power BI', 'DAX'],
    art: '/projects/concessionaria.svg',
    url: `${GITHUB}/analisedados-concessionaria`,
    note: 'Dados fictícios, criados para estudo.',
  },
  {
    name: 'Uso de IA por Estudantes e Profissionais',
    category: 'Análise de dados',
    description:
      'Análise de uma base do Kaggle sobre o uso de ferramentas de IA, investigando impactos na produtividade, satisfação, precisão e economia de tempo, com tratamento em SQL e dashboard interativo no Power BI.',
    highlightsTitle: 'Indicadores analisados',
    highlights: [
      { label: 'Horas diárias de uso da IA' },
      { label: 'Produtividade por faixa de uso' },
      { label: 'Satisfação por ferramenta' },
      { label: 'Tempo economizado por profissão' },
    ],
    tech: ['MySQL', 'Power BI', 'DAX', 'Excel'],
    art: '/projects/ia.svg',
    url: `${GITHUB}/analisedados-ia`,
  },
  {
    name: 'Sistema de Cadastro e Notas',
    category: 'Python',
    description:
      'Aplicação em Python, executada pelo terminal, que cadastra alunos e notas, calcula médias automaticamente e permite consultar o boletim de cada estudante.',
    highlightsTitle: 'Funcionalidades',
    highlights: [
      { label: 'Cadastro de alunos e notas' },
      { label: 'Cálculo automático da média' },
      { label: 'Boletim geral formatado' },
      { label: 'Consulta de notas por aluno' },
    ],
    tech: ['Python', 'Estruturas de dados', 'Lógica'],
    art: '/projects/notas.svg',
    url: `${GITHUB}/sistema-cadastramentoal`,
  },
];

const RADIUS = 'rounded-[28px] sm:rounded-[40px] md:rounded-[50px]';
const PANEL_BG = {
  background:
    'radial-gradient(circle at 20% 15%, rgba(39, 16, 157, 0.45), transparent 60%), radial-gradient(circle at 85% 90%, rgba(191, 155, 47, 0.18), transparent 55%), #121019',
  border: '1px solid rgba(215, 226, 234, 0.12)',
};

interface CardProps {
  project: Project;
  index: number;
  total: number;
  progress: MotionValue<number>;
}

function ProjectCard({ project, index, total, progress }: CardProps) {
  const targetScale = 1 - (total - 1 - index) * 0.03;
  const scale = useTransform(progress, [index / total, 1], [1, targetScale]);

  return (
    <div className="h-[85vh] sticky top-24 md:top-32 flex justify-center">
      <motion.div
        className="relative w-full max-w-7xl h-fit rounded-[40px] sm:rounded-[50px] md:rounded-[60px] border-2 border-[#D7E2EA] p-4 sm:p-6 md:p-8 flex flex-col gap-4 sm:gap-6 origin-top"
        style={{ background: '#0C0C0C', scale, top: `${index * 28}px` }}
      >
        <div className="flex flex-wrap items-end justify-between gap-4 px-2 sm:px-4">
          <div className="flex items-end gap-4 sm:gap-6 min-w-0">
            <span className="hero-heading font-black leading-none shrink-0" style={{ fontSize: 'clamp(3rem, 10vw, 140px)' }}>
              {String(index + 1).padStart(2, '0')}
            </span>
            <div className="flex flex-col gap-1 pb-1 sm:pb-3 min-w-0">
              <span className="text-[#D7E2EA]/60 font-light uppercase tracking-widest text-xs sm:text-sm">{project.category}</span>
              <h3 className="text-[#D7E2EA] font-medium uppercase leading-tight" style={{ fontSize: 'clamp(1rem, 2.2vw, 2.1rem)' }}>
                {project.name}
              </h3>
            </div>
          </div>
          <div className="pb-1 sm:pb-3">
            <LiveProjectButton href={project.url} />
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
          <div className="sm:w-[55%] md:w-[50%] flex flex-col gap-3 sm:gap-4">
            <div className={`${RADIUS} p-5 sm:p-7 md:p-8 flex flex-col justify-between gap-4`} style={PANEL_BG}>
              <p className="text-[#D7E2EA]/85 font-light leading-relaxed" style={{ fontSize: 'clamp(0.85rem, 1.15vw, 1.05rem)' }}>
                {project.description}
              </p>
              <div className="flex flex-wrap gap-2">
                {project.tech.map((t) => (
                  <span
                    key={t}
                    className="rounded-full px-3 py-1 text-[0.7rem] sm:text-xs uppercase tracking-wider text-[#D7E2EA]"
                    style={{ border: '1px solid rgba(191, 155, 47, 0.6)', background: 'rgba(191, 155, 47, 0.08)' }}
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>

            <div className={`${RADIUS} p-5 sm:p-7 md:p-8`} style={PANEL_BG}>
              <span className="block text-[#BF9B2F] uppercase tracking-widest text-xs sm:text-sm mb-3 sm:mb-4">{project.highlightsTitle}</span>
              {project.highlights[0].value ? (
                <div className="grid grid-cols-2 gap-x-4 gap-y-3 sm:gap-y-4">
                  {project.highlights.map((h) => (
                    <div key={h.label} className="flex flex-col">
                      <span className="text-[#D7E2EA] font-semibold leading-none" style={{ fontSize: 'clamp(1.1rem, 2vw, 1.9rem)' }}>
                        {h.value}
                      </span>
                      <span className="text-[#D7E2EA]/60 font-light text-xs sm:text-sm mt-1">{h.label}</span>
                    </div>
                  ))}
                </div>
              ) : (
                <ul className="flex flex-col gap-2">
                  {project.highlights.map((h) => (
                    <li key={h.label} className="flex items-center gap-3 text-[#D7E2EA]/85 font-light" style={{ fontSize: 'clamp(0.85rem, 1.15vw, 1.05rem)' }}>
                      <span className="w-2 h-2 rounded-full shrink-0" style={{ background: '#BF9B2F' }} />
                      {h.label}
                    </li>
                  ))}
                </ul>
              )}
              {project.note && <span className="block text-[#D7E2EA]/40 text-xs mt-4">{project.note}</span>}
            </div>
          </div>

          <div className={`hidden sm:flex sm:w-[45%] md:w-[50%] ${RADIUS} items-center justify-center p-6 md:p-10`} style={PANEL_BG}>
            <img src={project.art} alt="" loading="lazy" className="w-full max-w-[360px] h-auto" />
          </div>
        </div>
      </motion.div>
    </div>
  );
}

export default function ProjectsSection() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] });

  return (
    <section
      id="projects"
      className="relative z-10 -mt-10 sm:-mt-12 md:-mt-14 rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px] px-5 sm:px-8 md:px-10 pt-20 sm:pt-24 md:pt-32 pb-20"
      style={{ background: '#0C0C0C' }}
    >
      <FadeIn
        as="h2"
        y={40}
        className="hero-heading font-black uppercase leading-none tracking-tight text-center mb-16 sm:mb-20 md:mb-28"
        style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}
      >
        Projetos
      </FadeIn>

      <div ref={ref}>
        {PROJECTS.map((p, i) => (
          <ProjectCard key={p.name} project={p} index={i} total={PROJECTS.length} progress={scrollYProgress} />
        ))}
      </div>
    </section>
  );
}
