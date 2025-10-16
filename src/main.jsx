import { StrictMode, useState } from "react";
import { createRoot } from "react-dom/client";
import SplashScreen from "./pages/SplashScreen";
import HomePage from "./pages/HomePage";
import MakananPage from "./pages/MakananPage";
import MinumanPage from "./pages/MinumanPage";
import ProfilePage from "./pages/ProfilePage";
import RecipeDetailPage from "./pages/RecipeDetailPage";
import FavoritePage from "./pages/FavoritePage"; // ✅ NEW
import DesktopNavbar from "./components/navbar/DesktopNavbar";
import MobileNavbar from "./components/navbar/MobileNavbar";
import "./index.css";
import PWABadge from "./PWABadge";

function AppRoot() {
  const [showSplash, setShowSplash] = useState(true);
  const [currentPage, setCurrentPage] = useState("home");
  const [selectedRecipe, setSelectedRecipe] = useState(null);
  const [favorites, setFavorites] = useState([]);

  const handleSplashComplete = () => setShowSplash(false);
  const handleNavigation = (page) => setCurrentPage(page);

  const handleRecipeClick = (recipe) => {
    setSelectedRecipe(recipe);
    setCurrentPage("detail");
  };

  const handleBack = () => {
    setSelectedRecipe(null);
    setCurrentPage("home");
  };

  const toggleFavorite = (recipe) => {
    setFavorites((prev) => {
      const exists = prev.some((r) => r.id === recipe.id);
      if (exists) return prev.filter((r) => r.id !== recipe.id);
      return [...prev, recipe];
    });
  };

  const renderCurrentPage = () => {
    switch (currentPage) {
      case "home":
        return (
          <HomePage
            onRecipeClick={handleRecipeClick}
            favorites={favorites}
            onToggleFavorite={toggleFavorite}
          />
        );
      case "makanan":
        return (
          <MakananPage
            onRecipeClick={handleRecipeClick}
            favorites={favorites}
            onToggleFavorite={toggleFavorite}
          />
        );
      case "minuman":
        return (
          <MinumanPage
            onRecipeClick={handleRecipeClick}
            favorites={favorites}
            onToggleFavorite={toggleFavorite}
          />
        );
      case "favorite":
        return (
          <FavoritePage
            favorites={favorites}
            onRecipeClick={handleRecipeClick}
            onToggleFavorite={toggleFavorite}
          />
        );
      case "detail":
        return <RecipeDetailPage recipe={selectedRecipe} onBack={handleBack} />;
      case "profile":
        return <ProfilePage />;
      default:
        return <HomePage onRecipeClick={handleRecipeClick} />;
    }
  };

  if (showSplash) return <SplashScreen onComplete={handleSplashComplete} />;

  return (
    <div className="min-h-screen bg-gray-50">
      <DesktopNavbar currentPage={currentPage} onNavigate={handleNavigation} />
      <main className="min-h-screen">{renderCurrentPage()}</main>
      <MobileNavbar currentPage={currentPage} onNavigate={handleNavigation} />
      <PWABadge />
    </div>
  );
}

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <AppRoot />
  </StrictMode>
);
