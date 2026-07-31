import { Compass } from 'lucide-react'
import { Brand, PrimaryLink } from '@/components/forge/primitives'

export default function NotFound() { return <main className="not-found"><Brand /><Compass className="not-found-icon" size={42} /><div className="not-found-code">404</div><h1>This path has not been forged yet.</h1><p>The page you are looking for does not exist or may have moved.</p><PrimaryLink href="/">Back to Forge</PrimaryLink></main> }
