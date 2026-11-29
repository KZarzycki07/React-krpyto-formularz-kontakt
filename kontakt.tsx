import { useState } from "react";
import { Link } from "react-router-dom";

function Kontakt() {
  const Numer = "Dostępny po kontakcie mailowym";
  const mail = "zarzycki421@gmail.com";
  const [value,setvalue] = useState("Proszę wybrać opcję kontaktu");

  return (
    <>
      <div id="calastrona">
        <div id="kontakt">
          <aside>
            <Link to="/formularz" className="przycisk-bok">
              {" "}
              Strona kontaktowa{" "}
            </Link>
            <button onClick={() => setvalue(Numer)} className="przycisk-bok">
              Numer telefonu
            </button>
            <button onClick={() => setvalue(mail)} className="przycisk-bok">
              E-mail
            </button>
            <div id="wartosc">
              <p>{value}</p>
            </div>
          </aside>
        </div>

        <div id="uslugi">
          <section id="html">
            HTML
            <p>
              HTML (HyperText Markup Language) to fundamentalny język znaczników
              używany do tworzenia struktury każdej strony internetowej, który
              za pomocą specjalnych tagów (takich jak nagłówki, akapity, tabele
              czy formularze) informuje przeglądarkę, czym dokładnie jest dany
              element treści, nie wpływając przy tym w żaden sposób na jego
              wygląd wizualny ani logikę działania.
            </p>
          </section>
          <section>
            CSS
            <p>
              CSS (Cascading Style Sheets) to kaskadowe arkusze stylów, które
              odpowiadają w całości za warstwę wizualną witryny, umożliwiając
              programistom precyzyjne określanie kolorów, czcionek, marginesów,
              animacji oraz zaawansowanych układów przestrzennych (za pomocą
              systemów Flexbox czy Grid), a także dostosowywanie wyglądu strony
              do różnych rozmiarów ekranów urządzeń mobilnych i komputerów
            </p>
          </section>
          <section>
            <span style={{ color: "green" }}>Vue</span>{" "}
            <span style={{ color: "rgb(218, 165, 32)" }}>.js</span>
            <p>
              Vue (Vue.js) to nowoczesny, progresywny framework stworzony jako
              niezależny projekt open-source przez Evana You, który realizuje
              dokładnie te same cele architektoniczne co React, lecz kładzie
              ogromny nacisk na niższy próg wejścia, czytelność oraz
              intuicyjność, łącząc kod HTML, style CSS oraz logikę JavaScript w
              obrębie jednego, zwięzłego i przejrzystego pliku komponentu.
            </p>
          </section>
          <section>
            {" "}
            <span style={{ color: "blue" }}>React</span>{" "}
            <span style={{ color: "rgb(218, 165, 32)" }}>.js</span>
            <p>
              React to stworzona i rozwijana przez korporację Meta (Facebook)
              niezwykle potężna biblioteka języka JavaScript, która
              zrewolucjonizowała tworzenie dynamicznych interfejsów użytkownika
              poprzez wprowadzenie koncepcji tzw. wirtualnego DOM-u oraz
              podziału strony na mniejsze, niezależne, samowystarczalne klocki
              zwane komponentami, które automatycznie i błyskawicznie odświeżają
              się na ekranie w momencie zmiany jakichkolwiek danych
            </p>
          </section>
          <section>
            TypeScript
            <p>
              TypeScript to opracowany przez firmę Microsoft zaawansowany język
              programowania będący nadzbiorem JavaScriptu, który wprowadza do
              świata stron internetowych tzw. statyczne typowanie, co oznacza,
              że kod staje się w pełni przewidywalny, a specjalny kompilator
              działa jak rygorystyczny audytor, który analizuje każdą linijkę i
              blokuje uruchomienie programu, jeśli wykryje najmniejszy błąd
              logiczny, literówkę czy niezgodność typów danych.
            </p>
          </section>
        </div>
      </div>
    </>
  );
}

export default Kontakt;
