import { describe, expect, it } from 'vitest'
import { bloqueado, chaveEp, dataCurta, disponivel, infoLancamento, item, proximo, proximoDaSerie, serie } from './conteudo'

describe('conteúdo', () => {
  it('formata data curta', () => expect(dataCurta('2026-12-08')).toBe('ter, 8 dez'))
  it('respeita data de estreia', () => {
    expect(disponivel({ titulo: 'x', estreia: '2026-12-08' }, '2026-12-07')).toBe(false)
    expect(disponivel({ titulo: 'x', estreia: '2026-12-08' }, '2026-12-08')).toBe(true)
    expect(disponivel({ titulo: 'x', status: 'roteiro' }, '2030-01-01')).toBe(false)
  })
  it('acha o próximo episódio, inclusive na temporada seguinte', () => {
    expect(proximo(chaveEp('segunda', 1, 2), '2026-12-06')).toBe('e:segunda:1:3')
    expect(proximo(chaveEp('segunda', 1, 6), '2026-12-06')).toBeNull()
    expect(proximo(chaveEp('segunda', 1, 6), '2026-12-08')).toBe('e:segunda:1:7')
    expect(proximo(chaveEp('casa', 1, 10), '2026-12-06')).toBe('e:casa:2:1')
  })
  it('continua do episódio em andamento ou do seguinte', () => {
    const s = serie('heranca')!
    expect(proximoDaSerie(s, [], {})).toBe('e:heranca:1:1')
    expect(proximoDaSerie(s, ['e:heranca:1:2'], { 'e:heranca:1:2': 100 })).toBe('e:heranca:1:2')
    expect(proximoDaSerie(s, ['e:heranca:1:2'], { 'e:heranca:1:2': 9999 })).toBe('e:heranca:1:3')
  })
  it('mostra a próxima estreia', () => expect(infoLancamento(serie('segunda')!, '2026-12-06')).toBe('Próximo episódio: ter, 8 dez'))
  it('simula bloqueio da assinatura', () => {
    expect(bloqueado('e:segunda:1:3', 'assinatura')).toBe(false)
    expect(bloqueado('e:segunda:1:4', 'assinatura')).toBe(true)
    expect(bloqueado('f:mar', 'assinatura')).toBe(true)
    expect(bloqueado('f:mar', 'doacoes')).toBe(false)
  })
  it('monta o item de episódio', () => expect(item('e:muros:1:1')?.passagem).toBe('Gênesis 16:13'))
})
