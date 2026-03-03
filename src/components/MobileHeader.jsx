import { Menu, Zap } from 'lucide-react'

export default function MobileHeader({ onMenuClick }) {
  return (
    <header className="flex h-14 items-center gap-4 border-b border-line bg-surface px-4 lg:hidden">
      <button
        onClick={onMenuClick}
        className="rounded-lg p-2 text-ink-light hover:bg-canvas"
        aria-label="Open menu"
      >
        <Menu className="h-5 w-5" />
      </button>
      <div className="flex items-center gap-2">
        <div className="flex h-7 w-7 items-center justify-center rounded-md bg-brand-500">
          <Zap className="h-4 w-4 text-white" />
        </div>
        <span className="text-sm font-bold text-ink">TaskFlow</span>
      </div>
    </header>
  )
}
