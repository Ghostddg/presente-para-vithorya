import { createFileRoute } from "@tanstack/react-router";

import { LetterExperience } from "@/components/letter/letter-experience";

const title = "Para Vithorya — uma carta com carinho";
const description = "Algumas palavras sinceras, guardadas em uma carta para ser lida sem pressa.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Index,
});

function Index() {
  return <LetterExperience />;
}
