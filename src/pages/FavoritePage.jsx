import RecipeGrid from "../components/makanan/RecipeGrid";

export default function FavoritePage({
  favorites,
  onRecipeClick,
  onToggleFavorite,
}) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-white to-red-50 pb-20 md:pb-8">
      <main className="max-w-7xl mx-auto px-4 md:px-8 py-8 md:py-12">
        <h1 className="text-3xl font-bold text-center text-gray-800 mb-8">
          ❤️ Resep Favorit Kamu
        </h1>

        {favorites.length > 0 ? (
          <RecipeGrid
            recipes={favorites}
            onRecipeClick={onRecipeClick}
            favorites={favorites}
            onToggleFavorite={onToggleFavorite}
          />
        ) : (
          <p className="text-center text-gray-500">
            Belum ada resep yang kamu tandai sebagai favorit.
          </p>
        )}
      </main>
    </div>
  );
}
