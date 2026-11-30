import { createFileRoute } from "@tanstack/react-router";
import { RichSubPageWithBanner } from "@/lib/subpage-content";
import banner from "@/assets/banner2.png";

export const Route = createFileRoute("/programmes/seminaires-immersion")({
  component: () => <RichSubPageWithBanner k="programmes/seminaires-immersion" bannerImage={banner} />,
  head: () => ({
    meta: [
      { title: "Séminaires d'Immersion — InPolitics Institute" },
      {
        name: "description",
        content:
          "Formations courtes et intensives de 3 à 5 jours pour l'élite publique et privée sur le site Europe.",
      },
      { property: "og:title", content: "Séminaires d'Immersion — InPolitics Institute" },
      {
        property: "og:description",
        content:
          "Formations courtes et intensives de 3 à 5 jours pour l'élite publique et privée sur le site Europe.",
      },
      {
        property: "og:url",
        content: "https://inpoliticsinstitute.com/programmes/seminaires-immersion",
      },
      { property: "og:type", content: "article" },
    ],
    links: [
      { rel: "canonical", href: "https://inpoliticsinstitute.com/programmes/seminaires-immersion" },
    ],
  }),
});
