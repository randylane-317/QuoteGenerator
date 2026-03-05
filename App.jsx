import { useEffect, useState } from "react";

const QUOTES = [
  {
    id: "1",
    content: "Simplicity is the ultimate sophistication.",
    author: "Leonardo da Vinci",
  },
  {
    id: "2",
    content: "The best way out is always through.",
    author: "Robert Frost",
  },
  {
    id: "3",
    content: "What we think, we become.",
    author: "Buddha",
  },
  {
    id: "4",
    content: "Action is the foundational key to all success.",
    author: "Pablo Picasso",
  },
  {
    id: "5",
    content: "Do what you can, with what you have, where you are.",
    author: "Theodore Roosevelt",
  },
  {
    id: "6",
    content: "Greatness from small beginnings.",
    author: "Sir Francis Drake",
  }
];

const FAVORITES_STORAGE_KEY = "lsa_quote_favorites";

function getRandomQuote() {
  const index = Math.floor(Math.random() * QUOTES.length);
  
  return QUOTES[index];
}

export default function App() {
  const [quote, setQuote] = useState(getRandomQuote());
  const [favorites, setFavorites] = useState(() => {
    try {
      const saved = localStorage.getItem(FAVORITES_STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });
  const quoteText = quote?.content ?? "";
  const characterCount = quoteText.length;

  function handleNewQuote() {
    setQuote(getRandomQuote());
  }

  function isFavorited(id) {
    return favorites.some((q) => q.id === id);
  }

  function handleAddFavorite() {
    // prevent duplicates
    if (isFavorited(quote.id)) return;
    setFavorites((prev) => [...prev, quote]);
  }

  function handleRemoveFavorite(id) {
    setFavorites((prev) => prev.filter((q) => q.id !== id));
  }

  useEffect(() => {
    try {
      localStorage.setItem(FAVORITES_STORAGE_KEY, JSON.stringify(favorites));
    } catch {
      // 
    }
  }, [favorites]);

  return (
    <div
      style={{
        padding: 24,
        fontFamily: "system-ui",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        width: "min(100%, 900px)",
        margin: "0 auto",
        textAlign: "center",
      }}
    >
      <h1>Quote Generator</h1>
      <div style={{ display: "flex", gap: 8, marginBottom: 12, justifyContent: "center", flexWrap: "wrap" }}>
        <button onClick={handleNewQuote}>New Quote</button>
        <button onClick={handleAddFavorite} disabled={isFavorited(quote.id)}>
          {isFavorited(quote.id) ? "Favorited" : "Add to Favorites"}
        </button>
      </div>
      <div
        style={{
          backgroundColor: "dodgerblue",
          padding: 16,
          border: "1px solid #ddd",
          borderRadius: 8,
          width: "100%",
          maxWidth: 680,
        }}
      >
        <p style={{ fontSize: 18 }}>&quot;{quote.content}&quot;</p>
        <p style={{ opacity: 0.7 }}>— {quote.author || "Unknown"}</p>
        <p style={{ opacity: 0.7, marginTop: 8 }}>Character count: {characterCount}</p>
      </div>
      <h2 style={{ marginTop: 20 }}>Favorites</h2>

      {favorites.length === 0 ? (
        <p style={{ opacity: 0.7 }}>No favorites yet.</p>
      ) : (
        <ul style={{ paddingLeft: 0, listStylePosition: "inside", width: "100%", maxWidth: 680 }}>
          {favorites.map((fav) => (
            <li key={fav.id} style={{ marginBottom: 10 }}>
              <div>
                <span>&quot;{fav.content}&quot; — {fav.author || "Unknown"}</span>
              </div>
              <button onClick={() => handleRemoveFavorite(fav.id)} style={{ marginTop: 4 }}>
                Remove
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
