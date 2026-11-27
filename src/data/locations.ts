import { profile } from './profile'

export interface JourneyLocation {
  id: string
  city: string
  region: string
  latitude: number
  longitude: number
  detail?: string
}

export const journeyLocations: readonly JourneyLocation[] = [
  { id: 'mumbai', city: 'Mumbai', region: 'India', latitude: 19.08, longitude: 72.88 },
  { id: 'madison', city: 'Madison', region: 'Wisconsin, USA', latitude: 43.07, longitude: -89.40, detail: profile.education.university },
]
