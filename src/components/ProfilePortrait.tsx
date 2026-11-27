import { UserRound } from 'lucide-react'
import { profile } from '../data/profile'

export default function ProfilePortrait() {
  return profile.photo ? <img className="profile-portrait" src={profile.photo.src} alt={profile.photo.alt} /> : (
    <span className="profile-portrait" role="img" aria-label="Profile photo placeholder">
      <UserRound size={35} strokeWidth={1.4} aria-hidden="true" />
    </span>
  )
}
