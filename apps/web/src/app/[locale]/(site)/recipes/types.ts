export type Ingredient = {
  name: string;
  quantity: number;
  unit: string;
  alternative?: { quantity: number; unit: string };
};

export type RecipeStep = {
  label: string;
  start: number;
  end: number;
  column: number;
};

/** A recipe's words in another language. Each list is in the same order as in the recipe. */
export type RecipeText = {
  title: string;
  summary: string;
  tags: string[];
  yieldUnit: string;
  yieldNote?: string;
  prep: string[];
  /** The ingredient names. */
  ingredients: string[];
  /** The step labels. */
  steps: string[];
};

export type Recipe = {
  id: string;
  title: string;
  summary: string;
  category: "Sweet" | "Savory";
  tags: string[];
  servings: number;
  yieldUnit: string;
  yieldNote?: string;
  author: string;
  source: string;
  prep: string[];
  ingredients: Ingredient[];
  steps: RecipeStep[];
  /** The recipe is written in English; this has its words in the other languages. */
  translations?: { es?: RecipeText };
};
