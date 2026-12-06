import { Clock, CookingPot, Users } from "lucide-react";

/** Recipe summary, ingredients and method. */
export default function RecipeCard({ recipe }) {
  const facts = [
    { icon: Users, label: "Serves", value: recipe.serves },
    { icon: Clock, label: "Prep", value: recipe.prepTime.label },
    { icon: CookingPot, label: "Cook", value: recipe.cookTime.label },
  ];

  return (
    <>
      <dl className="!mt-10 grid grid-cols-3 divide-x divide-line rounded-sm border border-line bg-cream">
        {facts.map(({ icon: Icon, label, value }) => (
          <div key={label} className="flex flex-col items-center gap-1 px-3 py-5 text-center">
            <Icon aria-hidden="true" className="size-5 text-terracotta" strokeWidth={1.5} />
            <dt className="mt-1 text-xs font-medium tracking-eyebrow text-ink-soft uppercase">{label}</dt>
            <dd className="font-display text-xl text-ink">{value}</dd>
          </div>
        ))}
      </dl>

      <h2>Ingredients</h2>
      {recipe.ingredients.map((group) => (
        <div key={group.group}>
          <h3>{group.group}</h3>
          <ul>
            {group.items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      ))}

      <h2>Method</h2>
      <ol>
        {recipe.method.map((step) => (
          <li key={step.slice(0, 32)}>{step}</li>
        ))}
      </ol>
    </>
  );
}
