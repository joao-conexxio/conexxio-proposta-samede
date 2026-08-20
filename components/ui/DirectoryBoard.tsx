import type { CSSProperties } from 'react'
import { hero } from '@/content/lp'

/**
 * Assinatura visual da proposta: um quadro de diretório, como o painel de
 * especialidades que fica na recepção de uma policlínica de verdade. Cada
 * linha acende a vez em sequência, em CSS puro (sem JS, sem WebGL).
 *
 * Decorativo: a lista real e acessível de especialidades vive na seção
 * #especialidades, então o quadro inteiro sai da árvore de acessibilidade.
 */
export function DirectoryBoard() {
  return (
    <div className="board" aria-hidden="true">
      <div className="board__head">
        <span className="board__title">{hero.board.title}</span>
        <span className="board__sub">{hero.board.subtitle}</span>
      </div>
      <ol className="board__rows">
        {hero.board.rows.map((row, i) => (
          <li className="board__row" key={row.code} style={{ '--i': i } as CSSProperties}>
            <span className="board__code">{row.code}</span>
            <span className="board__name">{row.name}</span>
          </li>
        ))}
      </ol>
    </div>
  )
}
