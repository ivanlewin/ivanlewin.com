import { getRecipes } from "@/lib/recipes";
import { Library } from "@/components/library";

export const dynamic = "force-dynamic";

export default async function Home() {
  return (
    <main id="main" className="library-page">
      <Library recipes={await getRecipes()} />
    </main>
  );
}
