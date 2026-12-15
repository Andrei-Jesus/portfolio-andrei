export default function ContactButton({ className = '' }: { className?: string }) {
  return (
    <a
      href="#contact"
      className={`inline-block rounded-full px-8 py-3 sm:px-10 sm:py-3.5 md:px-12 md:py-4 text-xs sm:text-sm md:text-base font-medium uppercase tracking-widest text-white transition-transform duration-200 hover:scale-[1.03] ${className}`}
      style={{
        background: 'linear-gradient(123deg, #0D0638 7%, #27109D 45%, #5A3FA8 70%, #BF9B2F 100%)',
        boxShadow: '0px 4px 4px rgba(39, 16, 157, 0.35), 4px 4px 12px rgba(255, 255, 255, 0.35) inset',
        outline: '2px solid #FFFFFF',
        outlineOffset: '-3px',
      }}
    >
      Fale Comigo
    </a>
  );
}
