import { useEffect, useState } from "react";
import { Routes, Route, NavLink, HashRouter } from "react-router-dom";
import Kontakt from "./kontakt";
import Formularz from "./formularz";
import "./Apps.css";
import AppLoader from "./AppLoader";

interface Product {
  name: string;
  current_price: number;
  price_change_percentage_24h: number;
  id: string;
}

function App() {
  return (
    <HashRouter>
      <nav>
        <NavLink id="nav1" to="/">
          Home
        </NavLink>
        <NavLink id="nav2" to="/kontakt">
          Kontakt
        </NavLink>
        <NavLink id="nav3" to="/formularz">
          Formularz
        </NavLink>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/kontakt" element={<Kontakt />} />
        <Route path="/formularz" element={<Formularz />} />
      </Routes>
    </HashRouter>
  );
}

function Home() {
  type LoadingOf = "Ładowanie" | "Błąd" | "Sukces";
  const [status, setStatus] = useState<LoadingOf>("Ładowanie");
  const [products, setProducts] = useState<Product[]>([]);
  const [filter, setFilter] = useState<string>("");
  const [currency, setCurrency] = useState<string>("pln");

  useEffect(() => {
    let controller = new AbortController();
    let active = true;
    async function Download() {
      try {
        const data = await fetch(
          `https://api.coingecko.com/api/v3/coins/markets?vs_currency=${currency}&order=market_cap_desc&per_page=100&page=1`,
          { signal: controller.signal },
        );

        if (!data.ok) {
          throw new Error(
            `Błąd pobierania danych: ${data.status} ${data.statusText}`,
          );
        }

        const unpack = await data.json();

        if (active) {
          setProducts(unpack);
          setStatus("Sukces");
        }
      } catch (error) {
        if ((error as Error).name !== "AbortError") {
          setStatus("Błąd");
        }
      }
    }

    const refresh = setInterval(() => {
    Download();
    }, 30000);

    Download();

    return () => {
      active = false;
      controller.abort();
      clearInterval(refresh);
    };
  }, [currency]);

  const ProductFilter = products.filter((produkt) =>
    produkt.name.toLowerCase().includes(filter.toLowerCase()),
  );

  return (
    <div>
      <input
        type="text"
        value={filter}
        onChange={(e) => setFilter(e.target.value)}
        placeholder="Wyszukaj walute"
      />

      {status === "Ładowanie" && (
        <div>
          <AppLoader />
        </div>
      )}

      <select value={currency} onChange={(e) => setCurrency(e.target.value)}>
        <option value="usd">USD</option>
        <option value="pln">PLN</option>
        <option value="eur">EUR</option>
      </select>

      {status === "Sukces" && (
        <>
          <p style={{ color: "green" }}>Dane pobrane poprawnie</p>

          {ProductFilter.length === 0 ? (
            <p>Brak wyników dla wyszukiwania</p>
          ) : (
            <ul className="uklad">
              {ProductFilter.map((waluta) => (
                <li key={waluta.id} className="grid">
                  <span>{waluta.name}</span>
                  <span>{waluta.current_price}</span>
                  <span
                    style={{
                      color:
                        waluta.price_change_percentage_24h >= 0
                          ? "green"
                          : "red",
                    }}
                  >
                    {waluta.price_change_percentage_24h?.toFixed(2)}%
                  </span>
                </li>
              ))}
            </ul>
          )}
        </>
      )}

      {status === "Błąd" && <p style={{ color: "red" }}>Nastąpił błąd</p>}
    </div>
  );
}

export default App;
