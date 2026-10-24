"use client";

import Link from "next/link";
import { useState } from "react";
import type { Recipe } from "@/lib/types";
import { Icon } from "./icons";
import { RecipeTable } from "./recipe-table";

export function Library({ recipes }: { recipes: Recipe[] }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All recipes");
  const filtered = recipes.filter(
    (recipe) =>
      (category === "All recipes" || recipe.category === category) &&
      `${recipe.title} ${recipe.summary} ${recipe.tags.join(" ")} ${recipe.ingredients.map((i) => i.name).join(" ")}`
        .toLowerCase()
        .includes(query.toLowerCase().trim()),
  );
  return (
    <>
      <section className="library-intro">
        <div className="eyebrow">
          <span className="orange-square" /> THE RECIPE LIBRARY
        </div>
        <h1>
          Good food.
          <br />
          Clear instructions<span className="accent">.</span>
        </h1>
        <p>
          Your recipes, all laid out. Ingredients meet steps in a table
          <br className="desktop-break" /> you can actually cook from.
        </p>
        <div className="intro-note">
          <Icon name="table" />
          <span>
            Less scrolling.
            <br />
            More cooking.
          </span>
        </div>
      </section>
      <section aria-label="Recipe library" className="library-content">
        <div className="library-toolbar">
          <div className="filter-tabs" aria-label="Filter recipes">
            {["All recipes", "Sweet", "Savory"].map((tab) => (
              <button
                key={tab}
                aria-pressed={category === tab}
                onClick={() => setCategory(tab)}
              >
                {tab}
                {tab === "All recipes" ? <span>{recipes.length}</span> : null}
              </button>
            ))}
          </div>
          <label className="search-field">
            <Icon name="search" />
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Find a recipe or ingredient…"
              aria-label="Search recipes"
            />
            {query ? (
              <button
                className="clear-search"
                onClick={() => setQuery("")}
                aria-label="Clear search"
              >
                <Icon name="close" width="14" height="14" />
              </button>
            ) : (
              <kbd>⌕</kbd>
            )}
          </label>
        </div>
        <div className="results-label">
          <span>
            {filtered.length} {filtered.length === 1 ? "RECIPE" : "RECIPES"}
          </span>
          <span>Ready when you are.</span>
        </div>
        {filtered.length ? (
          <div className="recipe-grid">
            {filtered.map((recipe, index) => (
              <Link
                key={recipe.id}
                href={`/r/${recipe.id}`}
                className="recipe-card"
                style={{ animationDelay: `${index * 70}ms` }}
              >
                <div className="card-preview" aria-hidden="true" inert>
                  <div className="preview-paper">
                    <div className="preview-title">{recipe.title}</div>
                    <RecipeTable recipe={recipe} miniature />
                  </div>
                  <span className="preview-badge">
                    <Icon name="table" width="13" height="13" /> AT A GLANCE
                  </span>
                </div>
                <div className="card-body">
                  <div className="card-category">
                    <span
                      className={`category-dot ${recipe.category.toLowerCase()}`}
                    />
                    {recipe.category}
                    <span className="card-yield">
                      {recipe.yieldNote ||
                        `${recipe.servings} ${recipe.yieldUnit}`}
                    </span>
                  </div>
                  <h2>{recipe.title}</h2>
                  <p>{recipe.summary}</p>
                  <div className="card-bottom">
                    <span>
                      {recipe.ingredients.length} ingredients <span>·</span>{" "}
                      {recipe.steps.length} steps
                    </span>
                    <span className="card-arrow">
                      <Icon name="arrow" />
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <Icon name="search" width="28" height="28" />
            <h2>No recipes found.</h2>
            <p>Try another ingredient or browse the whole library.</p>
            <button
              className="button"
              onClick={() => {
                setQuery("");
                setCategory("All recipes");
              }}
            >
              Show all recipes
            </button>
          </div>
        )}
        <div className="library-end">
          <span className="end-line" />
          <Icon name="cook" />
          <span>A small collection, with room to grow.</span>
          <span className="end-line" />
        </div>
      </section>
    </>
  );
}
