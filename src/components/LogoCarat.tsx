interface LogoCaratProps {
  variant?: 'dark' | 'light'
  size?: 'sm' | 'md' | 'lg'
}

export default function LogoCarat({ variant = 'dark', size = 'md' }: LogoCaratProps) {
  const color = variant === 'light' ? 'text-white' : 'text-brand-black'
  const sizes = {
    sm: { title: 'text-sm tracking-[0.4em]', sub: 'text-[8px] tracking-[0.55em]', gap: 'my-0.5' },
    md: { title: 'text-lg tracking-[0.45em]', sub: 'text-[9px] tracking-[0.6em]', gap: 'my-1' },
    lg: { title: 'text-2xl tracking-[0.5em]', sub: 'text-[10px] tracking-[0.65em]', gap: 'my-1' },
  }
  const s = sizes[size]
  return (
    <div className={`flex flex-col items-center select-none ${color}`}>
      <span className={`font-serif font-light uppercase ${s.title}`}>Carat</span>
      <div className={`w-full h-px bg-current opacity-50 ${s.gap}`} />
      <span className={`font-sans font-light uppercase ${s.sub}`}>Groupe</span>
    </div>
  )
}
