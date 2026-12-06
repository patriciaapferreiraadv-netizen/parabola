import { marked } from 'marked'
import privacidade from '../data/legal/privacidade.md?raw'
import termos from '../data/legal/termos.md?raw'

const TEXTOS = { termos, privacidade }

/** Termos de Uso e Política de Privacidade (textos em src/data/legal). */
export default function Legal({ doc }: { doc: keyof typeof TEXTOS }) {
  return <div className="body legal" dangerouslySetInnerHTML={{ __html: marked.parse(TEXTOS[doc], { async: false }) }} />
}
