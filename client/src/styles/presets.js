/**
 * Presets y recetas de estilos maestros de JJM Tecnologías Innovadoras
 * Catálogo centralizado para Cards, Botones, Formularios, Tablas, Badges y Secciones.
 */

export const presets = {
  card: {
    base: 'relative rounded-2xl border transition-all duration-300 text-bone-50 overflow-hidden group',
    default:
      'border-white/10 bg-navy-900/60 backdrop-blur-xl shadow-[0_8px_32px_-8px_rgba(0,0,0,0.5),inset_0_1px_0_0_rgba(255,255,255,0.08)]',
    interactive:
      'border-white/10 bg-navy-900/60 backdrop-blur-xl hover:border-teal-400/40 hover:bg-navy-850/80 hover:-translate-y-1 hover:shadow-[0_12px_40px_-8px_rgba(36,103,113,0.25),inset_0_1px_0_0_rgba(36,103,113,0.2)] cursor-pointer',
    featured:
      'border-gold-400/30 bg-navy-900/70 backdrop-blur-xl shadow-[0_0_30px_-5px_rgba(200,154,57,0.2),inset_0_1px_0_0_rgba(200,154,57,0.3)]',
    stat: 'border-white/10 bg-navy-950/70 backdrop-blur-lg p-5 md:p-6 flex flex-col justify-between',
  },
  button: {
    base: 'inline-flex items-center justify-center font-display font-semibold transition-all duration-200 select-none disabled:opacity-50 disabled:pointer-events-none active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-navy-950',
    primary:
      'bg-gold-400 text-navy-950 hover:bg-gold-500 shadow-[0_0_20px_rgba(200,154,57,0.35)] focus-visible:ring-gold-400',
    secondary:
      'border border-white/15 bg-white/[0.06] text-bone-50 hover:bg-white/[0.12] hover:border-teal-400/50 backdrop-blur-md focus-visible:ring-teal-400',
    ghost: 'text-bone-300 hover:text-bone-50 hover:bg-white/5 focus-visible:ring-teal-400',
    danger:
      'bg-red-500/20 text-red-300 border border-red-500/30 hover:bg-red-500/30 focus-visible:ring-red-400',
    size: {
      sm: 'h-9 px-3.5 text-xs rounded-lg gap-1.5 min-h-[36px]',
      md: 'h-11 px-5 text-sm rounded-xl gap-2 min-h-[44px]',
      lg: 'h-12 px-7 text-base rounded-xl gap-2.5 min-h-[48px]',
    },
  },
  form: {
    label: 'block text-sm font-medium text-bone-200 mb-1.5',
    input:
      'w-full h-11 px-4 rounded-xl bg-navy-950/80 border border-white/15 text-bone-50 placeholder:text-bone-400 text-base focus:outline-none focus:border-teal-400 focus:ring-2 focus:ring-teal-400/25 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed',
    select:
      'w-full h-11 px-4 rounded-xl bg-navy-950/80 border border-white/15 text-bone-50 text-base focus:outline-none focus:border-teal-400 focus:ring-2 focus:ring-teal-400/25 transition-all duration-200 cursor-pointer appearance-none',
    textarea:
      'w-full min-h-[120px] p-4 rounded-xl bg-navy-950/80 border border-white/15 text-bone-50 placeholder:text-bone-400 text-base focus:outline-none focus:border-teal-400 focus:ring-2 focus:ring-teal-400/25 transition-all duration-200 resize-y',
    error: 'text-xs font-medium text-red-400 mt-1.5 flex items-center gap-1',
    helper: 'text-xs text-bone-400 mt-1',
    checkbox:
      'w-5 h-5 rounded-md bg-navy-950/80 border-white/20 text-teal-400 focus:ring-teal-400/30 focus:ring-offset-0 cursor-pointer transition-all',
  },
  table: {
    wrapper:
      'w-full overflow-x-auto rounded-2xl border border-white/10 bg-navy-900/40 backdrop-blur-lg',
    root: 'w-full text-left text-sm text-bone-200 border-collapse',
    thead:
      'border-b border-white/10 bg-navy-950/80 text-xs uppercase tracking-wider text-bone-300 font-semibold select-none',
    th: 'py-3.5 px-4 font-display font-medium text-left',
    tbody: 'divide-y divide-white/5',
    row: 'transition-colors hover:bg-white/[0.04] focus-visible:bg-white/[0.06]',
    td: 'py-4 px-4 text-bone-50 align-middle',
    empty: 'py-12 text-center text-bone-400 flex flex-col items-center justify-center gap-3',
  },
  badge: {
    base: 'inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium gap-1',
    teal: 'bg-teal-400/15 text-teal-300 border border-teal-400/30',
    gold: 'bg-gold-400/15 text-gold-300 border border-gold-400/30',
    neutral: 'bg-white/10 text-bone-200 border border-white/15',
    success: 'bg-emerald-400/15 text-emerald-300 border border-emerald-400/30',
    warning: 'bg-amber-400/15 text-amber-300 border border-amber-400/30',
    danger: 'bg-rose-400/15 text-rose-300 border border-rose-400/30',
  },
  chip: {
    inactive:
      'px-4 py-2 rounded-xl text-sm font-medium border border-white/10 bg-white/[0.04] text-bone-300 hover:border-gold-400/40 hover:text-gold-300 hover:bg-gold-400/5 transition-all cursor-pointer min-h-[44px] flex items-center justify-center select-none',
    active:
      'px-4 py-2 rounded-xl text-sm font-medium border border-teal-400/50 bg-teal-400/15 text-teal-300 shadow-[0_0_15px_rgba(36,103,113,0.25)] transition-all cursor-pointer min-h-[44px] flex items-center justify-center font-semibold select-none',
  },
  section: {
    wrapper: 'py-16 md:py-24 lg:py-32 relative',
    container: 'w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10',
    headerWrapper: 'max-w-3xl mb-12 md:mb-16',
    eyebrow:
      'inline-block text-xs md:text-sm font-mono font-semibold uppercase tracking-[0.2em] text-teal-300 mb-3',
    title:
      'text-3xl sm:text-4xl md:text-5xl font-display font-bold text-bone-50 tracking-tight leading-tight mb-4',
    subtitle: 'text-base sm:text-lg md:text-xl text-bone-300 leading-relaxed font-normal',
  },
};
