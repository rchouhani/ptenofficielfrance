import Link from "next/link";

export const metadata = {
  title: "Accueil",
  description:
    "PTEN Officiel France : une association de patientes créée en 2021 pour les personnes concernées par le syndrome de Cowden et le gène PTEN. Qui nous sommes, ce que nous proposons, et nos limites.",
};

// statut: "bientot" affiche le bandeau en biais ; à retirer quand la fonctionnalité est en ligne
// bandes: largeurs (en %) des rayures décoratives en haut de chaque encadré, différentes à chaque fois
const SERVICES = [
  {
    titre: "Un groupe d'entraide privé sur Facebook",
    texte:
      "Pour poser vos questions et échanger avec d'autres personnes concernées, en France, au Québec et en Belgique.",
    bandes: [12, 4, 20, 6, 9],
  },
  {
    titre: "Des pages d'information",
    texte:
      "Sur le gène PTEN, les syndromes associés, l'hérédité, le suivi médical et les démarches administratives, rédigées simplement et sourcées.",
    bandes: [6, 16, 5, 11, 4],
  },
  {
    titre: "Des événements et actions de sensibilisation",
    texte: "Comme notre partenariat avec la Color Run de Montmorency pour Octobre Rose.",
    bandes: [6, 15, 8, 13, 10],
  },
  {
    titre: "Un carnet de suivi personnel",
    texte:
      "Pour noter vos rendez-vous, examens et symptômes, et l'exporter en PDF pour vos consultations.",
    bandes: [8, 10, 4, 18, 6],
    statut: "bientot",
  },
] as const;

const LIMITES = [
  {
    lead: "Pas de diagnostic ni de conseil médical.",
    texte:
      "Seul un professionnel de santé peut confirmer un diagnostic ou adapter un suivi à votre situation.",
  },
  {
    lead: "Pas d'avis ni de notes sur les médecins.",
    texte:
      "L'annuaire se limite à des faits : spécialité, lieu, prise en charge du syndrome de Cowden.",
  },
  {
    lead: "Pas d'hébergement de dossier médical.",
    texte: "Votre carnet de suivi reste sur votre appareil. Rien n'est transmis à l'association.",
  },
  {
    lead: "Pas de promesse de traitement",
    texte: "ni de recommandation de produit.",
  },
] as const;

// Classes réutilisées (chaînes complètes, donc détectées par Tailwind)
const SECTION =
  "mx-auto max-w-[820px] border-t border-[#111111]/10 px-6 py-9 md:px-8 md:py-11";
const H2 =
  "mb-[18px] font-['Zilla_Slab',serif] text-[1.55rem] font-bold leading-tight";
const P = "mb-4 max-w-[680px] last:mb-0";

export default function HomePage() {
  return (
    <main className="font-['Inter',sans-serif] leading-relaxed text-[#111111]">
      {/* Hero */}
      <header className="mx-auto max-w-[820px] px-6 pb-9 pt-14 md:px-8 md:pb-[50px] md:pt-[90px]">
        <p className="mb-4 text-sm text-[#6b6b66]">PTEN <span className="text-accent-text">Officiel</span> France</p>
        <h1 className="mb-6 font-['Zilla_Slab',serif] text-[clamp(2rem,4.6vw,3rem)] font-bold leading-[1.12] tracking-tight">
          Une association de patientes, pour les personnes concernées par le gène PTEN
        </h1>
        <p className="max-w-[620px] text-xl text-[#2b2b28]">
          Personne ne devrait traverser une maladie rare dans l&apos;isolement, ni passer des
          années sans savoir qu&apos;elle porte un nom.
        </p>
      </header>

      {/* Qui sommes-nous */}
      <section className={SECTION} aria-labelledby="qui">
        <h2 id="qui" className={H2}>
          Qui sommes-nous ?
        </h2>
        <p className={P}>
          PTEN Officiel France est une association loi 1901 créée en 2021 par Sophie Da Mota,
          Delphine Chouhani, trois femmes concernées par le syndrome de Cowden.
          Nous sommes des patientes et des proches, pas des médecins.
        </p>
      </section>

      {/* Services */}
      <section className={SECTION} aria-labelledby="propose">
        <h2 id="propose" className={H2}>
          Ce que nous proposons
        </h2>
        <ul className="m-0 grid list-none grid-cols-1 gap-5 p-0 sm:grid-cols-2">
          {SERVICES.map((s) => (
            <li
              key={s.titre}
              className="group relative overflow-hidden rounded-[2px] border-2 border-[#111111] bg-[#fbfaf6] transition-all duration-150 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[5px_5px_0_#111111]"
            >
              {/* Rayures irrégulières, comme la barre du haut du site */}
              <div className="flex h-2 w-full" aria-hidden="true">
                {s.bandes.map((w, i) => (
                  <span
                    key={i}
                    className={i % 2 === 0 ? "bg-[#111111]" : "bg-[#e85d3d]"}
                    style={{ width: `${w}%` }}
                  />
                ))}
              </div>

              {/* Bandeau « Bientôt » en biais, coin supérieur droit */}
              {"statut" in s && (
                <span className="absolute -right-[38px] top-[22px] w-[140px] rotate-45 bg-[#e85d3d] py-1 text-center font-['Inter',sans-serif] text-xs font-bold text-[#111111] shadow-[0_1px_0_#111111]">
                  Bientôt
                </span>
              )}

              <div className="px-6 pb-7 pt-6">
                <h3
                  className={`mb-3 font-['Zilla_Slab',serif] text-[1.2rem] font-bold leading-snug ${
                    "statut" in s ? "pr-10" : ""
                  }`}
                >
                  {s.titre}
                </h3>
                <p className="text-[0.98rem] text-[#3a3a36]">{s.texte}</p>
              </div>
            </li>
          ))}
        </ul>

        {/* Cinquième service, en bandeau pleine largeur */}
        {/* <div className="mt-5 border-l-[3px] border-[#e85d3d] py-3 pl-5">
          <h3 className="mb-1 font-['Zilla_Slab',serif] text-lg font-bold">{EVENEMENTS.titre}</h3>
          <p className="text-[0.98rem] text-[#3a3a36]">{EVENEMENTS.texte}</p>
        </div> */}
      </section>

      {/* Ce que vous trouverez */}
      <section className={SECTION} aria-labelledby="trouverez">
        <h2 id="trouverez" className={H2}>
          Ce que vous trouverez ici
        </h2>
        <p className={P}>
          Des informations médicales vulgarisées avec leurs sources, une communauté qui comprend ce
          que vous vivez sans que vous ayez à tout expliquer, des repères pour vous orienter dans le
          système de santé, et la possibilité de rencontrer d&apos;autres personnes concernées près
          de chez vous.
        </p>
      </section>

      {/* Fonctionnement */}
      <section className={SECTION} aria-labelledby="fonctionnement">
        <h2 id="fonctionnement" className={H2}>
          Comment nous fonctionnons
        </h2>
        <p className={P}>
          L&apos;association repose sur des bénévoles. Le groupe Facebook est animé par des
          modératrices et administratrices qui ont plusieurs années de suivi et une bonne
          connaissance des pathologies associées. Elles partagent leur expérience, avec une retenue
          médicale, et orientent vers les professionnels de santé quand c&apos;est nécessaire. Le
          site est alimenté par l&apos;équipe de l&apos;association.
        </p>
        <p className={P}>
          Nous recherchons des bénévoles pour faire vivre ce travail : si vous souhaitez donner un
          peu de temps,{" "}
          <Link
            href="/contact"
            className="border-b-2 border-[#e85d3d] font-semibold text-[#111111] no-underline hover:text-[#e85d3d]"
          >
            contactez-nous
          </Link>
          .
        </p>
      </section>

      {/* Limites : bloc noir pour lui donner du poids */}
      <section
        className="mt-10 bg-[#111111] px-6 pb-16 pt-14 text-[#f7f5f0] md:px-8 md:pb-20 md:pt-[70px]"
        aria-labelledby="limites"
      >
        <div className="mx-auto max-w-[820px]">
          <h2
            id="limites"
            className="mb-3 font-['Zilla_Slab',serif] text-[1.7rem] font-bold leading-tight"
          >
            Ce que vous ne trouverez pas ici
          </h2>
          <p className="mb-8 text-[#cfcdc6]">
            Nous préférons être clairs sur nos limites, parce qu&apos;elles vous protègent.
          </p>
          <ul className="m-0 list-none p-0">
            {LIMITES.map((l) => (
              <li
                key={l.lead}
                className="max-w-[680px] border-t border-[#f7f5f0]/20 py-[18px] last:border-b"
              >
                <strong className="font-semibold text-[#e85d3d]">{l.lead}</strong> {l.texte}
              </li>
            ))}
          </ul>
        </div>
      </section>
    </main>
  );
}
