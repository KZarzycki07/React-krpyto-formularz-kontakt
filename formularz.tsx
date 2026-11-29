import React, { useState } from "react";

function Formularz() {
  const [verdict, setVerdict] = useState<string>("SelectVer");
  const [spec, setSpec] = useState<string>("Wybierz");
  const [success, setSuccess] = useState<boolean | null>(null);
  const [data, setdata] = useState({
    verdict: "",
    Name: "",
    Surname: "",
    Mail: "",
    Corporation: "",
    specialization: "",
    corrections: [] as string[],
    Date: "",
  });
  const [loading, setloading] = useState<boolean | null>(null);

  const [elements, setelements] = useState("");

  const Date = (event: React.ChangeEvent<HTMLInputElement>) => {
    setdata({
      ...data,
      Date: event.target.value,
    });
  };

  const Name = (event: React.ChangeEvent<HTMLInputElement>) => {
    setdata({
      ...data,
      Name: event.target.value,
    });
  };

  const Surname = (event: React.ChangeEvent<HTMLInputElement>) => {
    setdata({
      ...data,
      Surname: event.target.value,
    });
  };

  const Mail = (event: React.ChangeEvent<HTMLInputElement>) => {
    setdata({
      ...data,
      Mail: event.target.value,
    });
  };

  const Corporation = (event: React.ChangeEvent<HTMLInputElement>) => {
    setdata({
      ...data,
      Corporation: event.target.value,
    });
  };

  const blockEnter = (event: React.KeyboardEvent<HTMLElement>) => {
    if (event.key === "Enter") {
      const Block = event.target as HTMLInputElement;
      if (Block.name === "poprawa") {
        event.preventDefault();
      }
    }
  };

  const Corrections = (e: React.KeyboardEvent<HTMLElement>) => {
    if (e.key === "Enter") {
      const cutSpace = elements.trim();
      if (cutSpace === "") return;
      if (data.corrections.includes(cutSpace)) return;

      setdata({
        ...data,
        corrections: [...data.corrections, cutSpace],
      });

      setelements("");
    }
  };

  const mail = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    try {
      setloading(true);

      const answer = await fetch(
        "https://formsubmit.co/ajax/zarzycki421@gmail.com",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify(data),
        },
      );

      if (answer.ok) {
        setSuccess(true);

        setdata({
          Name: "",
          Surname: "",
          Mail: "",
          Corporation: "",
          corrections: [] as string[],
          specialization: "",
          verdict: "",
          Date: "",
        });
      } else {
        setSuccess(false);
      }
    } catch (error) {
      setSuccess(false);
    } finally {
      setloading(false);
    }
  };

  return (
    <>
      <div id="layoutform">
        <form onSubmit={mail} onKeyDown={blockEnter}>
          <div id="boxform">
            <h3>Werdykt</h3>

            <select
              name="werdykt"
              value={verdict}
              onChange={(e) => {
                setVerdict(e.target.value);
                setdata({ ...data, verdict: e.target.value });
              }}
            >
              <option value="WybierzWer">--Wybierz Werdykt--</option>

              <option value="Rozmowa">Rozmowa Kwalfikacyjne</option>

              <option value="Odrzuczenie">Dalsza Nauka</option>
            </select>

            <input
              type="date"
              name="data"
              disabled={verdict === "Odrzuczenie"}
              value={data.Date}
              onChange={Date}
            />

            <input
              type="text"
              name="imie"
              value={data.Name}
              onChange={Name}
              placeholder="Imię"
              required
              disabled={verdict === "Odrzuczenie"}
            />

            <input
              type="text"
              name="nazwisko"
              value={data.Surname}
              onChange={Surname}
              placeholder="Nazwisko"
              required
              disabled={verdict === "Odrzuczenie"}
            />

            <input
              type="text"
              name="Firma"
              value={data.Corporation}
              onChange={Corporation}
              placeholder="Nazwa Firmy"
              required
              disabled={verdict === "Odrzuczenie"}
            />

            <input
              type="email"
              name="Mail"
              value={data.Mail}
              onChange={Mail}
              placeholder="E-mail"
              required
              disabled={verdict === "Odrzuczenie"}
            />

            <select
              name="specjalizacja"
              value={spec}
              disabled={verdict === "Odrzuczenie"}
              onChange={(e) => {
                setSpec(e.target.value);
                setdata({ ...data, specialization: e.target.value });
              }}
            >
              <option value="Wybierz">--Wybierz Specjalizację--</option>
              <option value="Frontend">Frontend</option>
              <option value="Backend">Backend</option>
              <option value="Fullstack">Fullstack</option>
            </select>

            {(spec === "Backend" || spec === "Fullstack") && (
              <p>Zajmuję się tylko Frontendem :)</p>
            )}

            <input
              type="text"
              name="poprawa"
              value={elements}
              onKeyDown={Corrections}
              placeholder="Co mogę poprawić ?"
              onChange={(e) => setelements(e.target.value)}
            />

            <ul>
              {data.corrections.map((item, index) => (
                <li key={`${item}-${index}`}>{item}</li>
              ))}
            </ul>

            <button type="submit" disabled={loading || success === true}>
              {loading ? "wysyłanie..." : success ? "Wysłano" : "Wyslij"}
            </button>

            {success === true && (
              <div>Sukces,serdecznie dziękuję za poświęcenie czasu</div>
            )}

            {success === false && (
              <div> Coś poszło nie tak,spróbuj ponownie pozniej</div>
            )}
          </div>
        </form>
      </div>
    </>
  );
}

export default Formularz;
