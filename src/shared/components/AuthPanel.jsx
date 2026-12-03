import { Sparkles } from 'lucide-react'
import { useAsync } from '../hooks/useAsync.js'
import { getApod } from '../utils/api/apod.js'

export function AuthPanel({ eyebrow, children }){
    const { data: apod } = useAsync(getApod, []);
    const backgroundStyle = apod?.image
      ? { '--stellaryx-auth-image': `url("${apod.image}")` }
      : undefined;

      return(
        <section className="auth-art" style={backgroundStyle}>
            <div className="auth-art-copy">
                <span className="eyebrow"><Sparkles size={13}/>{eyebrow}</span>
                {children}
            </div>
            <span className="auth-art-foot">IMAGEN ASTRONÓMICA DEL DÍA</span>

        </section>
      )
}

