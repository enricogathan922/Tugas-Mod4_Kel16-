export default function RecipeDetailPage({ recipe, onBack }) {
  if (!recipe) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-gray-600">Resep tidak ditemukan 😢</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-yellow-50 via-white to-orange-50">
      <main className="max-w-4xl mx-auto px-4 py-10">
        <button
          onClick={onBack}
          className="mb-6 px-4 py-2 bg-gray-200 hover:bg-gray-300 rounded-lg"
        >
          ← Kembali
        </button>

        <div className="bg-white shadow-lg rounded-xl overflow-hidden">
          <img
            src={recipe.image_url}
            alt={recipe.name}
            className="w-full h-72 object-cover"
          />
          <div className="p-6">
            <h1 className="text-3xl font-bold text-gray-800 mb-4">
              {recipe.name}
            </h1>

            <h2 className="text-xl font-semibold mb-2 text-gray-700">
              🧂 Bahan-bahan:
            </h2>
            <ul className="list-disc list-inside text-gray-700 mb-6">
              {recipe.ingredients.map((item, index) => (
                <li key={index}>{item}</li>
              ))}
            </ul>

            <h2 className="text-xl font-semibold mb-2 text-gray-700">
              🍳 Langkah-langkah:
            </h2>
            <ol className="list-decimal list-inside text-gray-700 space-y-2">
              {recipe.steps.map((step, index) => (
                <li key={index}>{step}</li>
              ))}
            </ol>
          </div>
        </div>
      </main>
    </div>
  );
}
