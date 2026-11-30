import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import {
  MessageCircle,
  Mail,
  MapPin,
  Clock,
  Send,
  CheckCircle2,
  ChevronDown,
  ArrowRight,
  Phone,
  ShieldCheck,
  FileText,
  Truck,
  Scale,
} from 'lucide-react'
import toast from 'react-hot-toast'
import SEO from '../../components/common/SEO'
import { useCatalog } from '../../contexts/CatalogContext'
import { recordUserAction } from '../../services/catalogService'
import { faq } from '../../data/faq'
import PhoneInput from '../../components/common/PhoneInput'
import { formatPhone } from '../../utils/formatPhone'

// 1. PAGE CONTACT & DEVIS
export function ContactPage() {
  const { settings } = useCatalog()
  const [phone, setPhone] = useState('')
  const [subjectType, setSubjectType] = useState('Tarif par carton / Gros volume')
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [quantities, setQuantities] = useState('')
  const [message, setMessage] = useState('')

  const subjectOptions = [
    'Tarif par carton / Gros volume',
    'Bouteilles & Bidons de Bissap',
    'Boîtes repas & Sacs Kraft',
    'Impression de logo / Personnalisation',
    'Renseignement général',
  ]

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!name.trim() || !phone.trim()) {
      return toast.error('Veuillez renseigner votre nom et votre numéro de téléphone.')
    }

    const body = `Bonjour ${settings.shop_name},

Je vous contacte pour : *${subjectType}*

*COORDONNÉES CLIENT :*
- Nom : ${name}
- Téléphone : ${phone}
- E-mail : ${email || 'Non renseigné'}
- Quantités estimées : ${quantities || 'À définir'}

*MESSAGE / PRÉCISIONS :*
${message || 'Je souhaite obtenir plus d’informations et vos disponibilités.'}

Merci de votre retour rapide.`

    const waNumber = String(settings.whatsapp || '2290100000000').replace(/\D/g, '')
    const url = `https://wa.me/${waNumber}?text=${encodeURIComponent(body)}`
    window.open(url, '_blank', 'noopener,noreferrer')
    recordUserAction('contact_submit', subjectType).catch(() => {})
    toast.success('Votre demande a été transmise sur WhatsApp !')
    setName('')
    setPhone('')
    setEmail('')
    setQuantities('')
    setMessage('')
  }

  return (
    <>
      <SEO title="Contact & Devis Gros Volumes | FOOD PACK" />

      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="text-xs font-bold uppercase tracking-widest text-[#FF3333]">
            À votre écoute 6j/7
          </p>
          <h1 className="shop-title-display mt-3 text-3xl font-black text-black sm:text-5xl">
            CONTACT & DEVIS SUR MESURE
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-black/60">
            Vous avez un restaurant, une marque de jus ou un événement ?
            Contactez notre équipe pour obtenir nos tarifs dégressifs par cartons et palettes.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Left Column : Contact Details & Cards */}
          <div className="space-y-6 lg:col-span-5">
            <div className="rounded-[20px] bg-[#F0EEED] p-8 space-y-6">
              <h2 className="text-xl font-bold text-black">Nos Coordonnées</h2>

              <div className="space-y-4 text-sm">
                <a
                  href={`https://wa.me/${String(settings.whatsapp || '2290100000000').replace(/\D/g, '')}`}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-4 rounded-2xl bg-white p-4 transition hover:shadow-sm min-w-0"
                >
                  <div className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[#01AB31]/10 text-[#01AB31]">
                    <MessageCircle className="h-5 w-5" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-xs text-black/50">WhatsApp Direct</p>
                    <b className="block text-xs sm:text-sm font-bold text-black truncate whitespace-nowrap">
                      {formatPhone(settings.phone || settings.whatsapp || '+229 01 00 00 00 00')}
                    </b>
                  </div>
                </a>

                <a
                  href={`mailto:${settings.email || 'contact@foodpack.com'}?subject=${encodeURIComponent(`Demande d'information - ${settings.shop_name || 'FOOD PACK'}`)}`}
                  className="group flex items-center gap-4 rounded-2xl bg-white p-4 transition hover:shadow-sm active:scale-[0.99] min-w-0"
                >
                  <div className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-black/5 text-black transition group-hover:bg-black group-hover:text-white">
                    <Mail className="h-5 w-5" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-xs text-black/50">E-mail</p>
                    <b className="block text-xs sm:text-sm font-bold text-black group-hover:underline truncate whitespace-nowrap">
                      {settings.email || 'contact@foodpack.com'}
                    </b>
                  </div>
                </a>

                <div className="flex items-center gap-4 rounded-2xl bg-white p-4">
                  <div className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-black/5 text-black">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs text-black/50">Showroom & Retrait</p>
                    <b className="text-black">{settings.address || 'Cotonou, Bénin'}</b>
                  </div>
                </div>

                <div className="flex items-center gap-4 rounded-2xl bg-white p-4">
                  <div className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-black/5 text-black">
                    <Clock className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs text-black/50">Horaires d'ouverture</p>
                    <b className="text-black">Lundi - Samedi : 08h00 - 19h00</b>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column : Simple Contact Form */}
          <div className="rounded-[20px] border border-black/10 p-6 sm:p-10 lg:col-span-7 space-y-6">
            <div>
              <h2 className="text-xl font-bold text-black">Nous écrire en 1 clic</h2>
              <p className="mt-1 text-xs text-black/50">
                Pas besoin de long formulaire : cliquez directement sur WhatsApp ou laissez simplement votre nom et numéro.
              </p>
            </div>

            <a
              href={`https://wa.me/${String(settings.whatsapp || '2290100000000').replace(/\D/g, '')}?text=${encodeURIComponent(`Bonjour ${settings.shop_name || 'FOOD PACK'}, je souhaite commander ou avoir des renseignements.`)}`}
              target="_blank"
              rel="noreferrer"
              onClick={() => recordUserAction('whatsapp_click', 'Page Contact').catch(() => {})}
              className="flex w-full items-center justify-center gap-2.5 rounded-full bg-[#25D366] py-4 text-sm font-bold text-white transition hover:bg-[#1fb855] active:scale-[0.99]"
            >
              <MessageCircle className="h-5 w-5" />
              <span>Discuter directement sur WhatsApp</span>
            </a>

            <div className="relative flex items-center py-1">
              <div className="flex-grow border-t border-black/10" />
              <span className="mx-3 shrink text-[11px] font-bold uppercase tracking-wider text-black/40">ou laissez vos coordonnées</span>
              <div className="flex-grow border-t border-black/10" />
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="text-xs font-bold uppercase text-black/60">Votre Nom *</label>
                <input
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Ex. Aïcha"
                  className="mt-1 w-full rounded-full border border-black/15 bg-[#F0EEED] px-4 py-3.5 text-sm outline-none focus:border-black"
                />
              </div>

              <div>
                <label className="text-xs font-bold uppercase text-black/60">Votre Numéro / WhatsApp *</label>
                <div className="mt-1">
                  <PhoneInput required value={phone} onChange={setPhone} />
                </div>
              </div>

              <div>
                <label className="text-xs font-bold uppercase text-black/60">Votre Message (facultatif)</label>
                <textarea
                  rows={2}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Ex. Je veux le prix des bouteilles..."
                  className="mt-1 w-full resize-none rounded-2xl border border-black/15 bg-[#F0EEED] p-4 text-sm outline-none focus:border-black"
                />
              </div>

              <button
                type="submit"
                className="shop-btn-black flex w-full items-center justify-center gap-2 py-4 text-sm font-bold"
              >
                <span>Envoyer sur WhatsApp</span>
                <Send className="h-4 w-4" />
              </button>
            </form>
          </div>
        </div>
      </div>
    </>
  )
}

// 2. PAGE À PROPOS
export function AboutPage() {
  return (
    <>
      <SEO title="À Propos | FOOD PACK" />
      <div className="mx-auto max-w-5xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="text-xs font-bold uppercase tracking-widest text-[#FF3333]">Notre Mission</p>
          <h1 className="shop-title-display mt-3 text-3xl font-black text-black sm:text-5xl">
            L’EMBALLAGE AU SERVICE DE VOS CRÉATIONS
          </h1>
        </div>

        <div className="mt-12 space-y-8 text-base leading-relaxed text-black/70">
          <p>
            Présente à <b>Cotonou</b> et <b>Parakou</b> au Bénin, <b>FOOD PACK</b> est spécialisée dans la distribution
            d’emballages alimentaires et contenants de haute qualité destinés aux professionnels
            de la restauration, aux producteurs de boissons et jus artisanaux (bissap, baobab, sirops),
            aux pâtissiers et traiteurs.
          </p>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
            <div className="rounded-[20px] bg-[#F0EEED] p-6 text-center">
              <b className="block text-3xl font-black text-black">100%</b>
              <p className="mt-2 text-xs font-bold uppercase text-black/60">Sécurité alimentaire</p>
            </div>
            <div className="rounded-[20px] bg-[#F0EEED] p-6 text-center">
              <b className="block text-3xl font-black text-black">Express</b>
              <p className="mt-2 text-xs font-bold uppercase text-black/60">Cotonou, Parakou & Tout le Bénin</p>
            </div>
            <div className="rounded-[20px] bg-[#F0EEED] p-6 text-center">
              <b className="block text-3xl font-black text-black">Grossistes</b>
              <p className="mt-2 text-xs font-bold uppercase text-black/60">Tarifs dégressifs</p>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

// 3. PAGE FAQ
export function FaqPage() {
  const [openIndex, setOpenIndex] = useState(null)

  return (
    <>
      <SEO title="Questions Fréquentes | FOOD PACK" />
      <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="text-xs font-bold uppercase tracking-widest text-[#FF3333]">FAQ</p>
          <h1 className="shop-title-display mt-3 text-3xl font-black text-black sm:text-5xl">
            QUESTIONS FRÉQUENTES
          </h1>
        </div>

        <div className="mt-12 space-y-4">
          {faq.map((item, i) => (
            <div
              key={i}
              className="rounded-[20px] border border-black/10 p-6 transition hover:border-black/30"
            >
              <button
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className="flex w-full items-center justify-between text-left text-base font-bold text-black"
              >
                <span>{item.question}</span>
                <ChevronDown
                  className={`h-5 w-5 text-black/40 transition-transform ${
                    openIndex === i ? 'rotate-180 text-black' : ''
                  }`}
                />
              </button>
              {openIndex === i && (
                <p className="mt-3 text-sm leading-relaxed text-black/60">
                  {item.answer}
                </p>
              )}
            </div>
          ))}
        </div>
      </div>
    </>
  )
}

// 4. PAGE CONFIRMATION DE COMMANDE
export function ConfirmationPage() {
  return (
    <>
      <SEO title="Commande Confirmée | FOOD PACK" />
      <div className="mx-auto max-w-2xl px-4 py-24 text-center sm:px-6 lg:px-8">
        <div className="mx-auto grid h-20 w-20 place-items-center rounded-full bg-[#01AB31]/10 text-[#01AB31]">
          <CheckCircle2 className="h-10 w-10" />
        </div>
        <h1 className="shop-title-display mt-6 text-3xl font-black text-black">
          COMMANDE TRANSMISSE AVEC SUCCÈS
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-black/60">
          Votre récapitulatif a été ouvert dans WhatsApp. Notre équipe commerciale vous confirme
          la disponibilité et l’heure exacte de livraison sous quelques minutes.
        </p>
        <div className="mt-8 flex justify-center gap-4">
          <Link to="/" className="shop-btn-black px-8 py-3.5 text-sm font-bold">
            Retour à l'accueil
          </Link>
          <Link to="/collections" className="shop-btn-white px-8 py-3.5 text-sm font-bold">
            Continuer mes achats
          </Link>
        </div>
      </div>
    </>
  )
}

// 5. PAGE GALERIE / SOLUTIONS
export function GalleryPage() {
  const { categories } = useCatalog()

  return (
    <>
      <SEO title="Nos Solutions d'Emballages | FOOD PACK" />
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="text-center">
          <h1 className="shop-title-display text-3xl font-black text-black sm:text-5xl">
            NOS SOLUTIONS PAR UNIVERS
          </h1>
        </div>
        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((cat) => (
            <Link
              key={cat.slug}
              to={`/categories/${cat.slug}`}
              className="group relative h-80 overflow-hidden rounded-[20px] bg-[#F0EEED]"
            >
              <img
                src={cat.image}
                alt={cat.name}
                className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent p-6 flex flex-col justify-end text-white">
                <h3 className="text-xl font-bold">{cat.name}</h3>
                <p className="mt-1 text-xs text-white/70">{cat.description}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </>
  )
}

// 6. PAGE MENTIONS LÉGALES, CONDITIONS & POLITIQUE DE CONFIDENTIALITÉ
export function LegalPage({ title }) {
  const { settings } = useCatalog()
  const location = useLocation()
  const path = location.pathname

  // Identifier le document actif selon l'URL ou le titre
  let activeTab = 'privacy'
  if (path.includes('conditions-generales') || title?.toLowerCase().includes('condition')) {
    activeTab = 'terms'
  } else if (path.includes('mentions-legales') || title?.toLowerCase().includes('mention')) {
    activeTab = 'legal'
  } else if (path.includes('livraison') || title?.toLowerCase().includes('livraison')) {
    activeTab = 'shipping'
  }

  const navTabs = [
    {
      id: 'privacy',
      label: 'Confidentialité',
      to: '/politique-de-confidentialite',
      icon: ShieldCheck,
      desc: 'Protection de vos données (Loi béninoise & APDP)',
    },
    {
      id: 'terms',
      label: 'Conditions Générales',
      to: '/conditions-generales',
      icon: Scale,
      desc: 'Vente, commandes, tarifs & paiements',
    },
    {
      id: 'shipping',
      label: 'Livraison & Retours',
      to: '/livraison-et-retours',
      icon: Truck,
      desc: 'Délais, expédition Bénin & hygiène',
    },
    {
      id: 'legal',
      label: 'Mentions Légales',
      to: '/mentions-legales',
      icon: FileText,
      desc: 'Éditeur, hébergement & propriété',
    },
  ]

  const phoneFormatted = formatPhone(settings?.phone || settings?.whatsapp || '+229 01 65 29 91 58')
  const emailContact = settings?.email || 'contact@maurellefoodpack.store'
  const shopName = settings?.shop_name || 'FOODPACK by Maurelle'
  const shopAddress = settings?.address || 'Cotonou & Parakou, République du Bénin'
  const waNumber = String(settings?.whatsapp || '2290165299158').replace(/\D/g, '')

  return (
    <>
      <SEO
        title={`${title || 'Informations Légales'} | ${shopName}`}
        description={`Consultez les dispositions officielles, la politique de protection des données (APDP Bénin) et les conditions de vente de ${shopName}.`}
      />

      <div className="bg-[#FAF9F8] border-b border-black/5 py-10 sm:py-14">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <span className="inline-block text-[11px] font-bold uppercase tracking-widest text-[#FF3333]">
            Cadre Réglementaire & Sécurité
          </span>
          <h1 className="shop-title-display mt-2 text-2xl sm:text-3xl lg:text-4xl font-black text-black">
            {activeTab === 'privacy' && 'Politique de Confidentialité'}
            {activeTab === 'terms' && 'Conditions Générales de Vente (CGV)'}
            {activeTab === 'shipping' && 'Livraison, Expédition & Retours'}
            {activeTab === 'legal' && 'Mentions Légales & Éditeur'}
          </h1>
          <p className="mt-2 max-w-2xl text-xs sm:text-sm text-black/60 leading-relaxed">
            FOODPACK s’engage pour une transparence totale vis-à-vis de ses clients au Bénin : respect strict de vos données personnelles, emballages certifiés pour contact alimentaire et livraisons fiables.
          </p>

          {/* Navigation Tabs */}
          <div className="mt-8 flex flex-wrap gap-2 sm:gap-3">
            {navTabs.map((tab) => {
              const Icon = tab.icon
              const isActive = activeTab === tab.id
              return (
                <Link
                  key={tab.id}
                  to={tab.to}
                  className={`inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-xs font-bold transition shadow-2xs ${
                    isActive
                      ? 'bg-black text-white shadow-sm'
                      : 'bg-white text-black/70 hover:bg-black/5 hover:text-black border border-black/10'
                  }`}
                >
                  <Icon className={`h-3.5 w-3.5 ${isActive ? 'text-[#FF3333]' : 'text-black/50'}`} />
                  <span>{tab.label}</span>
                </Link>
              )
            })}
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="rounded-[24px] border border-black/10 bg-white p-6 sm:p-10 lg:p-12 shadow-xs">
          {/* ========================================================= */}
          {/* 1. POLITIQUE DE CONFIDENTIALITÉ */}
          {/* ========================================================= */}
          {activeTab === 'privacy' && (
            <div className="space-y-8 text-sm text-black/80 leading-relaxed">
              <div className="rounded-2xl border border-emerald-200 bg-emerald-50/50 p-4 sm:p-5 flex items-start gap-3.5">
                <ShieldCheck className="h-5 w-5 text-emerald-600 shrink-0 mt-0.5" />
                <div className="text-xs text-emerald-900 leading-relaxed">
                  <b>Conformité réglementaire Bénin (Code du Numérique & APDP) :</b> Vos données sont protégées conformément à la <b>Loi béninoise n° 2017-20 du 20 avril 2018 portant Code du numérique</b> (Livre V relatif à la protection des données à caractère personnel). Nous ne commercialisons ni ne transmettons jamais vos coordonnées.
                </div>
              </div>

              <section className="space-y-3">
                <h2 className="text-base sm:text-lg font-black uppercase tracking-tight text-black flex items-center gap-2">
                  <span className="grid h-6 w-6 place-items-center rounded-md bg-black text-[11px] font-black text-white">1</span>
                  <span>Responsable du traitement</span>
                </h2>
                <p>
                  Le traitement de vos données personnelles est placé sous la responsabilité de <b>{shopName}</b>, structure commerciale spécialisée dans la distribution d’emballages alimentaires au Bénin, ayant ses dépôts et points de retrait à <b>{shopAddress}</b>.
                </p>
                <p>
                  Pour toute interrogation relative à la gestion de vos données, vous pouvez nous joindre directement :
                </p>
                <ul className="list-disc pl-5 space-y-1 text-black/70 text-xs sm:text-sm">
                  <li>Par WhatsApp / Téléphone : <b>{phoneFormatted}</b></li>
                  <li>Par e-mail : <b>{emailContact}</b></li>
                </ul>
              </section>

              <section className="space-y-3">
                <h2 className="text-base sm:text-lg font-black uppercase tracking-tight text-black flex items-center gap-2">
                  <span className="grid h-6 w-6 place-items-center rounded-md bg-black text-[11px] font-black text-white">2</span>
                  <span>Données strictement collectées</span>
                </h2>
                <p>
                  Dans le but d’assurer un service rapide et sans lourdeur administrative, nous limitons la collecte aux informations strictement indispensables :
                </p>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 pt-1">
                  <div className="rounded-xl border border-black/10 bg-[#F9F8F7] p-3.5">
                    <b className="block text-black text-xs font-bold uppercase tracking-wider">Lors d’une commande</b>
                    <p className="mt-1 text-xs text-black/70">
                      Votre nom ou nom de commerce, votre numéro de téléphone (utilisé pour WhatsApp et l’appel du livreur), et votre ville/adresse de livraison au Bénin.
                    </p>
                  </div>
                  <div className="rounded-xl border border-black/10 bg-[#F9F8F7] p-3.5">
                    <b className="block text-black text-xs font-bold uppercase tracking-wider">Navigation sur le site</b>
                    <p className="mt-1 text-xs text-black/70">
                      Données techniques anonymisées de navigation (pages visitées, type de terminal mobile ou ordinateur) pour améliorer la fluidité du catalogue.
                    </p>
                  </div>
                </div>
                <p className="text-xs text-black/60 pt-1">
                  🔒 <b>Important :</b> Nous ne collectons et ne stockons <b>aucun numéro de carte bancaire</b>. Les paiements électroniques s’effectuent en direct via les canaux sécurisés des opérateurs (MTN Mobile Money, Moov Money, Celtiis Cash).
                </p>
              </section>

              <section className="space-y-3">
                <h2 className="text-base sm:text-lg font-black uppercase tracking-tight text-black flex items-center gap-2">
                  <span className="grid h-6 w-6 place-items-center rounded-md bg-black text-[11px] font-black text-white">3</span>
                  <span>Finalités de l’utilisation de vos données</span>
                </h2>
                <p>Vos coordonnées sont utilisées uniquement pour :</p>
                <ul className="list-disc pl-5 space-y-1.5 text-black/70">
                  <li>Valider, préparer et expédier vos commandes d'emballages (bouteilles, boîtes, barquettes).</li>
                  <li>Vous contacter par WhatsApp ou téléphone pour confirmer la livraison et le montant exact.</li>
                  <li>Répondre à vos demandes de devis et tarifs par carton formulées sur le site.</li>
                  <li>Établir les reçus et bons de livraison conformes à nos obligations commerciales.</li>
                </ul>
              </section>

              <section className="space-y-3">
                <h2 className="text-base sm:text-lg font-black uppercase tracking-tight text-black flex items-center gap-2">
                  <span className="grid h-6 w-6 place-items-center rounded-md bg-black text-[11px] font-black text-white">4</span>
                  <span>Non-revente et confidentialité absolue</span>
                </h2>
                <p>
                  <b>{shopName}</b> s’interdit formellement de vendre, louer, échanger ou céder vos données personnelles à des régies publicitaires, courtiers de données ou tiers quelconques.
                </p>
                <p>
                  Seuls nos collaborateurs internes et nos livreurs/transporteurs habilités ont accès à votre numéro et adresse dans le seul but de vous remettre vos colis en main propre.
                </p>
              </section>

              <section className="space-y-3">
                <h2 className="text-base sm:text-lg font-black uppercase tracking-tight text-black flex items-center gap-2">
                  <span className="grid h-6 w-6 place-items-center rounded-md bg-black text-[11px] font-black text-white">5</span>
                  <span>Vos droits et suppression immédiate</span>
                </h2>
                <p>
                  Conformément aux dispositions de l’Autorité de Protection des Données Personnelles (APDP) du Bénin, vous disposez d’un <b>droit d’accès, de rectification et d’effacement intégral</b> de vos données.
                </p>
                <p>
                  Si vous souhaitez que vos coordonnées soient définitivement retirées de nos fichiers, envoyez simplement un message WhatsApp à <b>{phoneFormatted}</b> ou un e-mail à <b>{emailContact}</b> avec pour mention « Suppression de mes coordonnées ». Votre demande est exécutée sous 48 heures ouvrées.
                </p>
              </section>
            </div>
          )}

          {/* ========================================================= */}
          {/* 2. CONDITIONS GÉNÉRALES DE VENTE (CGV) */}
          {/* ========================================================= */}
          {activeTab === 'terms' && (
            <div className="space-y-8 text-sm text-black/80 leading-relaxed">
              <section className="space-y-3">
                <h2 className="text-base sm:text-lg font-black uppercase tracking-tight text-black flex items-center gap-2">
                  <span className="grid h-6 w-6 place-items-center rounded-md bg-black text-[11px] font-black text-white">1</span>
                  <span>Objet & Champ d’application</span>
                </h2>
                <p>
                  Les présentes Conditions Générales de Vente régissent l'ensemble des transactions commerciales conclues entre <b>{shopName}</b> et ses clients (professionnels de la restauration, traiteurs, fabricants de jus, particuliers), que la commande soit initiée sur le site web, par WhatsApp ou par téléphone.
                </p>
                <p>
                  Toute commande validée implique l’adhésion pleine et entière du client aux présentes conditions.
                </p>
              </section>

              <section className="space-y-3">
                <h2 className="text-base sm:text-lg font-black uppercase tracking-tight text-black flex items-center gap-2">
                  <span className="grid h-6 w-6 place-items-center rounded-md bg-black text-[11px] font-black text-white">2</span>
                  <span>Produits & Qualité contact alimentaire</span>
                </h2>
                <p>
                  FOODPACK commercialise des emballages alimentaires et contenants neufs de qualité supérieure : bouteilles PET cristal (pour jus, bissap, baobab, cocktails), bouchons de sécurité inviolables, boîtes kraft étanches pour repas chauds, barquettes micro-ondables et accessoires.
                </p>
                <p>
                  Tous nos produits sont certifiés aptes au <b>contact alimentaire direct</b>, préservant l’hygiène, le goût et l’intégrité sanitaire des boissons et préparations culinaires.
                </p>
              </section>

              <section className="space-y-3">
                <h2 className="text-base sm:text-lg font-black uppercase tracking-tight text-black flex items-center gap-2">
                  <span className="grid h-6 w-6 place-items-center rounded-md bg-black text-[11px] font-black text-white">3</span>
                  <span>Passation et confirmation de commande</span>
                </h2>
                <p>
                  Pour garantir un parcours simple et rapide à tous nos clients :
                </p>
                <ol className="list-decimal pl-5 space-y-1.5 text-black/70">
                  <li>Le client sélectionne ses produits sur le site et valide avec son nom et son numéro de téléphone.</li>
                  <li>La commande est instantanément transmise à notre service commercial.</li>
                  <li>Un conseiller contacte le client via WhatsApp ou appel pour confirmer la disponibilité des stocks, convenir du mode de remise (livraison ou retrait direct) et arrêter le montant total.</li>
                </ol>
              </section>

              <section className="space-y-3">
                <h2 className="text-base sm:text-lg font-black uppercase tracking-tight text-black flex items-center gap-2">
                  <span className="grid h-6 w-6 place-items-center rounded-md bg-black text-[11px] font-black text-white">4</span>
                  <span>Tarifs & Offres dégressives au carton</span>
                </h2>
                <p>
                  Les prix sont affichés en <b>Francs CFA (XOF)</b>.
                </p>
                <p>
                  Des tarifs préférentiels et dégressifs sont accordés pour les achats par carton complet ou par gros volume. FOODPACK se réserve le droit d’ajuster ses tarifs selon les cours des matières premières, mais les produits sont toujours facturés au prix convenu et validé au moment de la commande.
                </p>
              </section>

              <section className="space-y-3">
                <h2 className="text-base sm:text-lg font-black uppercase tracking-tight text-black flex items-center gap-2">
                  <span className="grid h-6 w-6 place-items-center rounded-md bg-black text-[11px] font-black text-white">5</span>
                  <span>Modalités de paiement</span>
                </h2>
                <p>Au Bénin, nous acceptons les modes de règlement suivants :</p>
                <ul className="list-disc pl-5 space-y-1 text-black/70">
                  <li><b>Mobile Money :</b> MTN Moov Money ou Celtiis Cash (avant expédition ou au coursier).</li>
                  <li><b>Espèces :</b> Au comptoir lors du retrait direct dans nos dépôts à Cotonou ou Parakou.</li>
                  <li><b>Virement bancaire :</b> Réservé aux commandes institutionnelles et entreprises sur facture proforma.</li>
                </ul>
              </section>

              <section className="space-y-3">
                <h2 className="text-base sm:text-lg font-black uppercase tracking-tight text-black flex items-center gap-2">
                  <span className="grid h-6 w-6 place-items-center rounded-md bg-black text-[11px] font-black text-white">6</span>
                  <span>Litiges & Droit applicable</span>
                </h2>
                <p>
                  Les présentes conditions sont régies par le droit en vigueur en <b>République du Bénin</b>. En cas de différend, le client et FOODPACK s’engagent à rechercher en priorité un arrangement amiable via le service client. À défaut d’entente, compétence exclusive est attribuée aux tribunaux compétents de Cotonou.
                </p>
              </section>
            </div>
          )}

          {/* ========================================================= */}
          {/* 3. LIVRAISON & RETOURS */}
          {/* ========================================================= */}
          {activeTab === 'shipping' && (
            <div className="space-y-8 text-sm text-black/80 leading-relaxed">
              <section className="space-y-3">
                <h2 className="text-base sm:text-lg font-black uppercase tracking-tight text-black flex items-center gap-2">
                  <Truck className="h-5 w-5 text-[#FF3333]" />
                  <span>Zones de livraison & Couverture Bénin</span>
                </h2>
                <p>
                  FOODPACK assure l'acheminement de vos emballages sur l'ensemble du territoire béninois :
                </p>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 pt-1 text-xs">
                  <div className="rounded-xl border border-black/10 bg-[#F9F8F7] p-3.5">
                    <b className="block text-black font-bold uppercase">Cotonou & Calavi</b>
                    <p className="mt-1 text-black/70">Livraison rapide par coursiers dédiés (Akpakpa, Haie Vive, Agla, Fidjrossè, Zogbadjè, Tankpè, Akassato, etc.).</p>
                  </div>
                  <div className="rounded-xl border border-black/10 bg-[#F9F8F7] p-3.5">
                    <b className="block text-black font-bold uppercase">Parakou & Régions</b>
                    <p className="mt-1 text-black/70">Point de distribution direct à Parakou et expédition interurbaine sécurisée via les compagnies de transport partenaires (Porto-Novo, Bohicon, Natitingou, etc.).</p>
                  </div>
                </div>
              </section>

              <section className="space-y-3">
                <h2 className="text-base sm:text-lg font-black uppercase tracking-tight text-black flex items-center gap-2">
                  <Clock className="h-5 w-5 text-black" />
                  <span>Délais de traitement</span>
                </h2>
                <p>
                  Les commandes sont traitées et préparées avec le plus grand soin. Les livraisons locales à Cotonou et Parakou s’effectuent en règle générale sous <b>24 heures ouvrées</b> suivant la confirmation. Pour les autres localités du Bénin, le délai moyen d’expédition est de <b>24h à 48h</b>.
                </p>
              </section>

              <section className="space-y-3">
                <h2 className="text-base sm:text-lg font-black uppercase tracking-tight text-black flex items-center gap-2">
                  <MapPin className="h-5 w-5 text-black" />
                  <span>Retrait direct sans frais au dépôt</span>
                </h2>
                <p>
                  Les clients disposant de leur propre moyen de transport peuvent opter pour le <b>retrait direct gratuit</b> dans nos points de stockage à Cotonou ou Parakou après confirmation préalable de la disponibilité de leur commande.
                </p>
              </section>

              <section className="space-y-3">
                <h2 className="text-base sm:text-lg font-black uppercase tracking-tight text-black flex items-center gap-2">
                  <ShieldCheck className="h-5 w-5 text-emerald-600" />
                  <span>Politique de retour & Normes sanitaires</span>
                </h2>
                <p>
                  En raison de la nature des produits (emballages destinés au contact alimentaire humain) et par respect strict des <b>règles d'hygiène et de sécurité sanitaire</b> :
                </p>
                <ul className="list-disc pl-5 space-y-1.5 text-black/70">
                  <li>Les cartons ouverts, déconditionnés, utilisés ou souillés <b>ne peuvent en aucun cas faire l’objet d’un retour</b> afin de protéger l’ensemble des consommateurs.</li>
                  <li>Le client est invité à vérifier l’état extérieur des colis et la conformité des références dès réception en présence du transporteur ou du livreur.</li>
                  <li>En cas d’erreur de référence imputable à FOODPACK ou de défaut avéré de fabrication signalé sous <b>48 heures</b> avec photos justificatives via WhatsApp, nous procédons immédiatement à l'échange ou à l'avoir correspondant.</li>
                </ul>
              </section>
            </div>
          )}

          {/* ========================================================= */}
          {/* 4. MENTIONS LÉGALES */}
          {/* ========================================================= */}
          {activeTab === 'legal' && (
            <div className="space-y-8 text-sm text-black/80 leading-relaxed">
              <section className="space-y-3">
                <h2 className="text-base sm:text-lg font-black uppercase tracking-tight text-black flex items-center gap-2">
                  <FileText className="h-5 w-5 text-black" />
                  <span>Éditeur de la plateforme</span>
                </h2>
                <p>
                  Le site web <b>https://www.maurellefoodpack.store</b> est édité et exploité par :
                </p>
                <div className="rounded-xl border border-black/10 bg-[#F9F8F7] p-4 text-xs space-y-1.5">
                  <p><b>Nom commercial :</b> {shopName}</p>
                  <p><b>Activité :</b> Grossiste & distributeur d’emballages alimentaires et contenants professionnels</p>
                  <p><b>Implantation :</b> {shopAddress}</p>
                  <p><b>Téléphone / WhatsApp officiel :</b> {phoneFormatted}</p>
                  <p><b>E-mail officiel :</b> {emailContact}</p>
                </div>
              </section>

              <section className="space-y-3">
                <h2 className="text-base sm:text-lg font-black uppercase tracking-tight text-black flex items-center gap-2">
                  <Scale className="h-5 w-5 text-black" />
                  <span>Propriété intellectuelle</span>
                </h2>
                <p>
                  L’ensemble des éléments figurant sur le site <b>FOODPACK by Maurelle</b> (marques, logos, photographies de contenants, charte graphique, textes, structure ergonomique) constitue des œuvres protégées par les lois relatives à la propriété intellectuelle.
                </p>
                <p>
                  Toute reproduction, représentation, diffusion ou exploitation, partielle ou intégrale, de ces contenus sans l’autorisation écrite expresse préalable de FOODPACK est strictement interdite.
                </p>
              </section>

              <section className="space-y-3">
                <h2 className="text-base sm:text-lg font-black uppercase tracking-tight text-black flex items-center gap-2">
                  <ShieldCheck className="h-5 w-5 text-black" />
                  <span>Hébergement & Infrastructure technique</span>
                </h2>
                <p>
                  La plateforme bénéficie d'une infrastructure cloud sécurisée avec certificat SSL/TLS :
                </p>
                <ul className="list-disc pl-5 space-y-1 text-black/70 text-xs sm:text-sm">
                  <li><b>Hébergement applicatif :</b> Vercel Inc., 340 S Lemon Ave #4133, Walnut, CA 91789, USA.</li>
                  <li><b>Base de données sécurisée :</b> Supabase Inc., infrastructures cloud chiffrées.</li>
                  <li><b>Nom de domaine :</b> maurellefoodpack.store</li>
                </ul>
              </section>
            </div>
          )}

          {/* Contact Assistance Footer Card */}
          <div className="mt-12 rounded-2xl border border-black/10 bg-[#F0EEED] p-5 sm:p-6 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div>
              <b className="block text-sm font-bold text-black">Une question ou une demande spécifique ?</b>
              <p className="mt-0.5 text-xs text-black/60">Notre équipe commerciale et logistique vous répond 6j/7 sur WhatsApp.</p>
            </div>
            <a
              href={`https://wa.me/${waNumber}?text=${encodeURIComponent(`Bonjour ${shopName}, j'ai une question concernant les conditions et emballages.`)}`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#25D366] px-5 py-2.5 text-xs font-bold text-white transition hover:bg-[#1fb855] active:scale-95"
            >
              <MessageCircle className="h-4 w-4" />
              <span>Contacter sur WhatsApp</span>
            </a>
          </div>
        </div>
      </div>
    </>
  )
}
