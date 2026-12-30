import { Link } from "@tanstack/react-router";
import { ArrowRight, BookOpen } from "lucide-react";
import { permanentProgrammes } from "@/lib/training-catalogue";
import diplomatie from "@/assets/formation-diplomatie-numerique.jpeg.asset.json";
import leadership from "@/assets/formation-leadership-data.jpeg.asset.json";
import finances from "@/assets/formation-gestion-budgetaire.jpeg.asset.json";
import protocole from "@/assets/formation-protocole-cooperation.jpeg.asset.json";
import gouvernance from "@/assets/formation-gouvernance-data.jpeg.asset.json";
import audit from "@/assets/formation-finances-audit.jpeg.asset.json";
import marches from "@/assets/formation-marches-contrats.jpeg.asset.json";
import integrite from "@/assets/formation-integrite-govtech.jpeg.asset.json";
import changement from "@/assets/formation-changement-institutionnel.jpeg.asset.json";
import recettes from "@/assets/formation-recettes-fiscales.jpeg.asset.json";
import municipalites from "@/assets/formation-municipalites-digitales.jpeg.asset.json";

// Keep the supplied poster order; practical programme details come from the shared catalogue.
const posters = [
  { image: diplomatie, slug: "diplomatie-territoriale", title: "Diplomatie territoriale & numérique" },
  { image: leadership, slug: "leadership", title: "Leadership politique, data analytics et communication publique" },
  { image: finances, slug: "finances", title: "Gestion financière, ingénierie budgétaire à l’ère du numérique" },
  { image: protocole, slug: "protocole", title: "Protocole, diplomatie locale et coopération" },
  { image: gouvernance, slug: "gouvernance", title: "Gouvernance publique et pilotage par la data" },
  { image: audit, slug: "audit-finances-locales", title: "Finances publiques locales & audit algorithmique" },
  { image: marches, slug: "marches-publics", title: "Marchés publics et contrats locaux" },
  { image: integrite, slug: "integrite-govtech", title: "Intégrité publique, GovTech anti-corruption et transparence des données locales" },
  { image: changement, slug: "changement-institutionnel", title: "Pilotage du changement institutionnel et agilité publique locale" },
  { image: recettes, slug: "recettes-fiscales", title: "Sécurisation numérique des recettes fiscales locales" },
  { image: municipalites, slug: "municipalites-digitales", title: "Gouvernance digitale des municipalités" },
];

export function TrainingPosterGallery() {
  return (
    <section aria-labelledby="training-posters-title" className="border-y border-border bg-secondary/40 py-24 md:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="mx-auto mb-14 max-w-3xl text-center">
          <div className="mb-4 inline-flex rounded-full bg-crimson/10 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-crimson">
            Formations exécutives
          </div>
          <h2 id="training-posters-title" className="text-3xl font-bold leading-tight text-anthracite md:text-4xl">
            Nos formations en images
          </h2>
          <p className="mt-5 text-base leading-relaxed text-muted-foreground">
            Découvrez les parcours InPolitics Institute pour renforcer votre maîtrise de la décision stratégique, de la diplomatie et de la gouvernance digitale.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {posters.map((poster) => {
            const programme = permanentProgrammes.find((item) => item.slug === poster.slug)!;
            return (
              <article key={poster.slug} className="pillar-card flex flex-col overflow-hidden rounded-3xl border border-border bg-background">
                <div className="aspect-square border-b border-border bg-background">
                  <img src={poster.image.url} alt={poster.title} width={1080} height={1080} loading="lazy" className="h-full w-full object-contain" />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <div className="mb-4 inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.12em] text-crimson">
                    <BookOpen className="size-4 shrink-0" aria-hidden="true" />
                    Formation exécutive
                  </div>
                  <h3 className="text-lg font-bold leading-snug text-anthracite">{poster.title}</h3>
                  <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-muted-foreground">{programme.description}</p>
                  <div className="mt-auto pt-6">
                    <Link to="/schools-of-politics/apply" search={{ program: poster.slug }} className="inline-flex w-full items-center justify-between gap-3 border-t border-border pt-5 text-xs font-semibold uppercase tracking-wide text-anthracite transition-colors hover:text-crimson focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-crimson focus-visible:ring-offset-4">
                      Déposer ma candidature
                      <ArrowRight className="size-4 shrink-0 text-crimson" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}