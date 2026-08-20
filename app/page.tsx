import { Analytics } from '@/components/chrome/Analytics'
import { Footer } from '@/components/chrome/Footer'
import { Header } from '@/components/chrome/Header'
import { WhatsAppFab } from '@/components/chrome/WhatsAppFab'
import { CardGrid } from '@/components/sections/CardGrid'
import { ComoAgendar } from '@/components/sections/ComoAgendar'
import { Convenios } from '@/components/sections/Convenios'
import { CtaFinal } from '@/components/sections/CtaFinal'
import { Diferenciais } from '@/components/sections/Diferenciais'
import { Hero } from '@/components/sections/Hero'
import { Localizacao } from '@/components/sections/Localizacao'
import { Resultados } from '@/components/sections/Resultados'
import { TileGrid } from '@/components/sections/TileGrid'
import { TrustBar } from '@/components/sections/TrustBar'
import { especialidades, exames, odontologia, procedimentos } from '@/content/lp'

/**
 * Ordem espelha a estrutura do site real da SAMEDE: promessa (hero) → prova em
 * número → por que escolher → o catálogo completo (especialidades, exames,
 * procedimentos, odontologia) → convênios → depoimentos → localização →
 * como agendar → pedido final.
 */
export default function Page() {
  return (
    <>
      <div className="atmos" aria-hidden />
      <Header />

      <main id="topo">
        <Hero />
        <TrustBar />
        <Diferenciais />
        <CardGrid data={especialidades} id="especialidades" />
        <TileGrid data={exames} id="exames" tint />
        <TileGrid data={procedimentos} id="procedimentos" />
        <CardGrid data={odontologia} id="odontologia" tint />
        <Convenios />
        <Resultados />
        <Localizacao />
        <ComoAgendar />
        <CtaFinal />
      </main>

      <Footer />
      <WhatsAppFab />
      <Analytics />
    </>
  )
}
