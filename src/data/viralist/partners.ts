export interface ViralistPartner {
  name: string
  status: 'pending' | 'confirmed'
  /** Filename relative to public/projects/viralist/partners/. */
  logo?: string
  website?: string
}

/** Historical leads. Only independently confirmed entries belong in the published carousel. */
export const viralistPartners: readonly ViralistPartner[] = [
  "Ian's Pizza", 'Roxxy', 'Pure Green', 'August', 'Okashi', 'Tap Tap',
  'Theory Madison', 'Pink Flamingo', 'Ebyns Coffee', 'The Stuffed Olive',
  'Freedom Skateboard', 'Tavernakaya', 'University Book Store', 'The Deliciouser',
  'Singlestitch', 'The Shop',
].map((name) => ({ name, status: 'pending' }))
