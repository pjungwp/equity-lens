import logo from '../../assets/logo.webp'

/** App icon (author's artwork). Decorative: the adjacent title names the app. */
export function LogoMark({ className = 'size-9' }: { className?: string }) {
  return <img src={logo} alt="" width={96} height={96} decoding="async" className={`${className} shrink-0 rounded-[22%] ring-1 ring-white/25`} />
}
