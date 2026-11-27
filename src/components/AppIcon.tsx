import { FileText, UserRound } from 'lucide-react'
import { appIconUrl, type Application } from '../data/apps'

export default function AppIcon({ app }: { app: Application }) {
  if (app.iconPath) return <img src={appIconUrl(app.iconPath)} alt="" draggable={false} />

  const Icon = app.id === 'about' ? UserRound : FileText
  return <span className="app-icon-fallback" aria-hidden="true"><Icon strokeWidth={1.6} /></span>
}
