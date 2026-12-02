import Link from '@/components/bulex/BulexLink';
import { ShieldCheck, FileCheck2, Euro, AlertTriangle, ArrowRight } from 'lucide-react';
import { href, type BulexLocale } from '@/config/bulex/routes';

const content: Record<
  BulexLocale,
  {
    eyebrow: string;
    heading: string;
    intro: string;
    cards: { title: string; body: string; points: string[] }[];
    faultTitle: string;
    faultIntro: string;
    faults: { code: string; meaning: string; check: string }[];
    faultLink: string;
    faultSlug: string;
    priceNote: string;
  }
> = {
  nl: {
    eyebrow: 'Belgische regelgeving, richtprijzen & foutcodes',
    heading: 'Wettelijk ketelonderhoud, duidelijke tarieven en snelle Bulex-diagnose',
    intro:
      'In België gelden strikte regels voor centrale verwarming op gas. Hieronder vindt u een helder overzicht van uw wettelijke verplichtingen, gangbare richtprijzen en de meest voorkomende Bulex-foutcodes.',
    cards: [
      {
        title: 'Verplicht tweejaarlijks onderhoud & attest',
        body: 'In Vlaanderen, Brussel en Wallonië is periodiek onderhoud van een centrale gasketel vanaf 20 kW wettelijk verplicht om de twee jaar door een erkend technicus gasvormige brandstoffen (G1/G2).',
        points: [
          'Reiniging van brander, warmtewisselaar en sifon',
          'Rookgasanalyse en veiligheidscontrole van verbranding',
          'Afgifte van het officiële reinigings- en verbrandingsattest (vereist door verzekeraar en verhuurder)',
        ],
      },
      {
        title: 'Transparante richtprijzen in België',
        body: 'U krijgt altijd vooraf duidelijkheid over de verwachte kostprijs. Onderstaande bedragen zijn gangbare Belgische richtprijzen en worden bevestigd in uw offerte.',
        points: [
          'Periodiek Bulex-ketelonderhoud met attest: doorgaans € 110 – € 150 (excl. btw)',
          '6% btw mogelijk voor privéwoningen ouder dan 10 jaar (anders 21% btw)',
          'Herstelling/depannage: verplaatsingskost + uurtarief; onderdelen enkel na akkoord',
        ],
      },
      {
        title: 'Alle Bulex-reeksen & erkende aanpak',
        body: 'Wij begeleiden onderhoud, herstelling en vervanging van zowel oudere als recente Bulex-toestellen volgens de fabrikantdocumentatie en geldende Belgische normen.',
        points: [
          'Condensatieketels: Thema Condens, ThemaFast Condens, Isotwin Condens',
          'Warmtepompen & warm water: GeniaAir Max/Classic, Opalia, Magna Aqua',
          'Regeling & comfort: MiPro Sense en MiGo Select thermostaten',
        ],
      },
    ],
    faultTitle: 'Meest voorkomende Bulex-foutcodes (F28, F22, F75)',
    faultIntro:
      'Toont uw Bulex-ketel een storing? Controleer veilig de basispunten hieronder en geef de volledige code en het toestelmodel door wanneer u ons contacteert.',
    faults: [
      {
        code: 'F28',
        meaning: 'Ontstekingsstoring (geen vlam gedetecteerd)',
        check: 'Controleer of de gaskraan openstaat en probeer eenmaal te resetten. Blijft F28 terugkomen, laat dan ontstekingselektrode, ionisatie en gasklep controleren.',
      },
      {
        code: 'F22',
        meaning: 'Te lage waterdruk / watergebrek',
        check: 'Bekijk de manometer: de ideale druk ligt tussen 1,0 en 1,5 bar. Vul indien nodig bij volgens de handleiding en ontlucht radiatoren.',
      },
      {
        code: 'F75',
        meaning: 'Geen drukverschil bij opstarten van de pomp',
        check: 'Controleer eerst of de waterdruk rond 1,2–1,5 bar staat. Bij aanhoudende F75 is onderzoek van de druksensor of circulatiepomp nodig.',
      },
    ],
    faultLink: 'Lees onze volledige Bulex-foutcodegids',
    faultSlug: 'foutcode-ketel',
    priceNote:
      'Alle vermelde prijzen zijn indicatief. Een definitieve prijs hangt af van uw toestel, bereikbaarheid en eventuele vervangstukken.',
  },
  en: {
    eyebrow: 'Belgian regulations, indicative pricing & fault codes',
    heading: 'Mandatory boiler maintenance, clear pricing and Bulex fault guidance',
    intro:
      'Gas central heating in Belgium follows clear regional safety rules. Below is a practical summary of legal maintenance requirements, typical Belgian pricing benchmarks and the most frequent Bulex error codes.',
    cards: [
      {
        title: 'Mandatory 2-year maintenance & official certificate',
        body: 'Across Flanders, Brussels and Wallonia, gas central-heating boilers require periodic maintenance every two years by an accredited gas heating technician (G1/G2).',
        points: [
          'Cleaning of burner, heat exchanger and condensate trap',
          'Flue-gas combustion analysis and safety check',
          'Official cleaning and combustion certificate (required by insurers and landlords)',
        ],
      },
      {
        title: 'Clear indicative pricing in Belgium',
        body: 'We discuss expected costs upfront before work begins. Typical Belgian market ranges below are confirmed in your quotation based on your installation.',
        points: [
          'Periodic Bulex gas boiler maintenance with certificate: typically €110 – €150 (excl. VAT)',
          '6% VAT applies to qualifying private homes over 10 years old (otherwise 21% VAT)',
          'Repairs: call-out + hourly labour; replacement parts only fitted after your approval',
        ],
      },
      {
        title: 'Full Bulex range & manufacturer-aligned care',
        body: 'We support maintenance, diagnostics and replacement across current and older Bulex heating and hot-water appliances.',
        points: [
          'Condensing boilers: Thema Condens, ThemaFast Condens, Isotwin Condens',
          'Heat pumps & hot water: GeniaAir Max/Classic, Opalia, Magna Aqua',
          'Smart controls: MiPro Sense and MiGo Select thermostats',
        ],
      },
    ],
    faultTitle: 'Most common Bulex error codes (F28, F22, F75)',
    faultIntro:
      'If your Bulex boiler locks out with a fault code, review these safe basic checks and share the exact code and appliance model when requesting a visit.',
    faults: [
      {
        code: 'F28',
        meaning: 'Ignition failure (no flame detected)',
        check: 'Verify the gas isolation valve is open and try one reset. If F28 returns, a technician must inspect the ignition electrode, ionisation sensor or gas valve.',
      },
      {
        code: 'F22',
        meaning: 'Low water pressure / water shortage',
        check: 'Check the pressure gauge: normal cold pressure is 1.0 to 1.5 bar. Top up according to your manual and bleed radiators if needed.',
      },
      {
        code: 'F75',
        meaning: 'Insufficient pressure rise when the pump starts',
        check: 'Confirm water pressure is around 1.2–1.5 bar first. Persistent F75 usually points to a pressure sensor or circulation pump fault.',
      },
    ],
    faultLink: 'Read our complete Bulex error-code guide',
    faultSlug: 'boiler-error-code',
    priceNote:
      'All figures shown are indicative Belgian ranges. Final pricing depends on the exact appliance, access and any required replacement parts.',
  },
  fr: {
    eyebrow: 'Réglementation belge, tarifs indicatifs & codes erreur',
    heading: 'Entretien obligatoire en Belgique, tarifs transparents et diagnostic Bulex',
    intro:
      'En Belgique, l’entretien d’une chaudière gaz répond à des obligations légales précises. Retrouvez ci-dessous l’essentiel sur les attestations obligatoires, les fourchettes de prix habituelles et les codes erreur Bulex les plus courants.',
    cards: [
      {
        title: 'Entretien obligatoire tous les 2 ans & attestation',
        body: 'À Bruxelles, en Flandre et en Wallonie, l’entretien périodique d’une chaudière gaz doit être effectué tous les deux ans par un technicien agréé (G1/G2).',
        points: [
          'Nettoyage complet du brûleur, de l’échangeur et du siphon',
          'Analyse des gaz de combustion et contrôle des organes de sécurité',
          'Remise de l’attestation officielle de nettoyage et de combustion (exigée par l’assurance et le propriétaire)',
        ],
      },
      {
        title: 'Tarifs indicatifs transparents en Belgique',
        body: 'Les coûts sont toujours clarifiés avant l’intervention. Voici les fourchettes courantes en Belgique, confirmées sur devis selon votre installation.',
        points: [
          'Entretien périodique chaudière Bulex avec attestation : généralement 110 € – 150 € (HTVA)',
          'TVA à 6 % applicable aux logements privés de plus de 10 ans (sinon 21 %)',
          'Dépannage : frais de déplacement + main-d’œuvre ; pièces remplacées uniquement après accord',
        ],
      },
      {
        title: 'Toute la gamme Bulex prise en charge',
        body: 'Nous intervenons pour l’entretien, le dépannage et le remplacement des chaudières, pompes à chaleur et chauffe-eau Bulex récents ou plus anciens.',
        points: [
          'Chaudières gaz à condensation : Thema Condens, ThemaFast Condens, Isotwin Condens',
          'Pompes à chaleur & eau chaude : GeniaAir Max/Classic, Opalia, Magna Aqua',
          'Régulations connectées : thermostats MiPro Sense et MiGo Select',
        ],
      },
    ],
    faultTitle: 'Codes erreur Bulex fréquents (F28, F22, F75)',
    faultIntro:
      'Votre chaudière Bulex s’est mise en sécurité ? Effectuez ces vérifications simples sans ouvrir l’appareil et communiquez-nous le code exact ainsi que le modèle.',
    faults: [
      {
        code: 'F28',
        meaning: 'Défaut d’allumage (absence de flamme)',
        check: 'Vérifiez que la vanne de gaz est ouverte et tentez un seul reset. Si F28 persiste, faites contrôler l’électrode, la sonde d’ionisation ou le bloc gaz.',
      },
      {
        code: 'F22',
        meaning: 'Pression d’eau trop basse / manque d’eau',
        check: 'Vérifiez le manomètre : la pression idéale se situe entre 1,0 et 1,5 bar. Remplissez le circuit selon la notice et purgez les radiateurs si besoin.',
      },
      {
        code: 'F75',
        meaning: 'Variation de pression insuffisante au démarrage de la pompe',
        check: 'Contrôlez d’abord que la pression est entre 1,2 et 1,5 bar. Si F75 revient, le capteur de pression ou le circulateur doit être vérifié.',
      },
    ],
    faultLink: 'Consulter notre guide complet des codes erreur Bulex',
    faultSlug: 'code-erreur-chaudiere-bulex',
    priceNote:
      'Les montants indiqués sont des fourchettes indicatives en Belgique. Le tarif définitif dépend de votre modèle, de l’accessibilité et des pièces éventuelles.',
  },
};

export default function BelgiumAuthority({ locale }: { locale: BulexLocale }) {
  const t = content[locale];
  const icons = [FileCheck2, Euro, ShieldCheck];
  return (
    <section className="bx-section bx-authority-section" aria-labelledby="bx-authority-heading">
      <div className="bx-container">
        <div className="bx-section-heading">
          <span className="bx-eyebrow">{t.eyebrow}</span>
          <h2 id="bx-authority-heading">{t.heading}</h2>
          <p>{t.intro}</p>
        </div>

        <div className="bx-authority-grid">
          {t.cards.map((card, i) => {
            const Icon = icons[i];
            return (
              <article key={card.title} className="bx-authority-card">
                <span className="bx-authority-icon" aria-hidden="true">
                  <Icon size={24} strokeWidth={1.8} />
                </span>
                <h3>{card.title}</h3>
                <p>{card.body}</p>
                <ul className="bx-authority-points">
                  {card.points.map((pt) => (
                    <li key={pt}>{pt}</li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>

        <div className="bx-authority-faults">
          <div className="bx-authority-faults-head">
            <h3>
              <AlertTriangle size={20} aria-hidden="true" />
              <span>{t.faultTitle}</span>
            </h3>
            <p>{t.faultIntro}</p>
          </div>
          <dl className="bx-authority-fault-list">
            {t.faults.map((f) => (
              <div key={f.code} className="bx-authority-fault-row">
                <dt className="bx-authority-fault-term">
                  <span className="bx-fault-badge">{f.code}</span>
                  <span className="bx-fault-meaning">{f.meaning}</span>
                </dt>
                <dd className="bx-authority-fault-desc">{f.check}</dd>
              </div>
            ))}
          </dl>
          <div className="bx-authority-faults-foot">
            <Link href={href(locale, 'blog', t.faultSlug)} className="bx-authority-fault-link">
              <span>{t.faultLink}</span>
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
            <p className="bx-authority-note">{t.priceNote}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
