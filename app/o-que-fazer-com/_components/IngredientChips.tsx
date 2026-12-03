// Same look as the chips in the recipe form, so visitors recognise them there
export default function IngredientChips({ items }: { items: string[] }) {
  return (
    <ul className="mt-3 flex flex-wrap gap-2" aria-label="Ingredientes que vão para o formulário">
      {items.map((item) => (
        <li key={item} className="rounded-md bg-secondary/10 px-2.5 py-1 text-sm font-medium text-secondary">
          {item}
        </li>
      ))}
    </ul>
  );
}
