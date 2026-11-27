import { useState } from 'react'
import { dockSizes, wallpapers, type DesktopPreferences } from '../store/useDesktopPreferences'
import '../styles/settings.css'

interface SettingsProps {
  preferences: DesktopPreferences
  onChange: (update: Partial<DesktopPreferences>) => void
  onResetLayout: () => void
  onRestoreDefaults: () => void
}

const wallpaperOptions = Object.keys(wallpapers) as (keyof typeof wallpapers)[]

export default function Settings({ preferences, onChange, onResetLayout, onRestoreDefaults }: SettingsProps) {
  const [status, setStatus] = useState('')

  return (
    <div className="settings-app">
      <fieldset>
        <legend>Wallpaper</legend>
        <div className="settings-wallpapers">
          {wallpaperOptions.map((wallpaper) => (
            <label key={wallpaper}>
              <input type="radio" name="wallpaper" checked={wallpaper === preferences.wallpaper} onChange={() => onChange({ wallpaper })} />
              <span className="wallpaper-surface settings-swatch" data-wallpaper={wallpaper} aria-hidden="true" />
              {wallpapers[wallpaper]}
            </label>
          ))}
        </div>
      </fieldset>

      <fieldset>
        <legend>Appearance</legend>
        <div className="settings-inline">
          <label><input type="radio" name="appearance" checked={preferences.appearance === 'light'} onChange={() => onChange({ appearance: 'light' })} /> Light</label>
          <label><input type="radio" name="appearance" checked={preferences.appearance === 'dark'} onChange={() => onChange({ appearance: 'dark' })} /> Dark</label>
        </div>
      </fieldset>

      <fieldset>
        <legend>Dock</legend>
        <div className="settings-inline">
          <label><input type="checkbox" checked={preferences.magnification} onChange={(event) => onChange({ magnification: event.target.checked })} /> Magnification</label>
          <label>Dock size
            <select value={preferences.dockSize} onChange={(event) => {
              const dockSize = dockSizes.find((size) => size === event.target.value)
              if (dockSize) onChange({ dockSize })
            }}>
              {dockSizes.map((size) => <option key={size}>{size}</option>)}
            </select>
          </label>
        </div>
      </fieldset>

      <div className="settings-inline settings-actions">
        <button type="button" onClick={() => { onResetLayout(); setStatus('Desktop layout reset.') }}>Reset desktop layout</button>
        <button type="button" onClick={() => { onRestoreDefaults(); setStatus('Default settings restored.') }}>Restore default settings</button>
      </div>
      <p className="settings-status" role="status">{status}</p>
    </div>
  )
}
