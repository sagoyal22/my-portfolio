import { Image } from 'lucide-react'
import { publicAsset } from '../data/mediaAssets'

export default function MediaArtwork({ file }: { file?: string }) {
  return file ? <img className="media-artwork" src={publicAsset(file)} alt="" loading="lazy" /> : (
    <span className="media-artwork" aria-hidden="true"><Image size={24} strokeWidth={1.4} /></span>
  )
}
