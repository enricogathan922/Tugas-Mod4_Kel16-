import { Heart } from "lucide-react";

export default function RecipeGrid({
  recipes,
  onRecipeClick,
  favorites = [],
  onToggleFavorite,
}) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
      {recipes.map((recipe) => {
        const isFavorite = favorites.some((r) => r.id === recipe.id);
        return (
          <div
            key={recipe.id}
            className="relative bg-white rounded-xl shadow-md hover:shadow-lg transition-shadow"
          >
            {/* ❤️ Favorite Icon */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                onToggleFavorite(recipe);
              }}
              className="absolute top-3 right-3 bg-white/80 hover:bg-white rounded-full p-2 z-10"
            >
              <Heart
                className={`w-5 h-5 ${
                  isFavorite ? "fill-red-500 text-red-500" : "text-gray-400"
                } transition-colors`}
              />
            </button>

            {/* Kartu Resep */}
            <div
              onClick={() => onRecipeClick(recipe)}
              className="cursor-pointer"
            >
              <img
                src={recipe.image_url}
                alt={recipe.name}
                className="w-full h-48 object-cover rounded-t-xl"
              />
              <div className="p-4">
                <h3 className="text-lg font-semibold text-gray-800">
                  {recipe.name}
                </h3>
                <p className="text-gray-500 mt-2 text-sm line-clamp-2">
                  {recipe.ingredients.slice(0, 3).join(", ")}...
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
