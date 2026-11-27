import { useEffect, useState } from "react"
import { Route, BrowserRouter, Routes, Link } from "react-router-dom"
import Problemy from "./formularz"
import View from "./WidokDashboard";
import "./Apps.css"

export interface Reports {
  id: number;
  tytul: string;
  opis: string;
  kategoria: string;
  status: boolean;
}

export type Category = 'Sprzet' | 'Internet' | 'Kod'

export function Dashboard() {

  const [report, setreport] = useState<Reports[]>(() => {
  const saved = localStorage.getItem("zgloszenia") 

  if(saved) {
    try {
      return JSON.parse(saved)
    } catch(error) {
      console.error("Utrata zapisanych danych")
    }
  }

return [
      {
      id: 1,
      tytul: "Problem z internetem",
      opis: "Brak internetu",
      kategoria: "Internet",
      status: false
    },
    {
      id: 2,
      tytul: "Problem z React",
      opis: "Niedopracowany AbortController w API",
      kategoria: "Kod",
      status: false
    }
  ]
  })



  useEffect(() => {
    localStorage.setItem("zgloszenia", JSON.stringify(report))
  } ,[report])

  
  const Add = (nowe: Omit<Reports, "id" | "status">) => {
    const NewReport: Reports = {
      ...nowe,
      id: Date.now(),
      status: false,
    }
    setreport((prev) => [...prev, NewReport])
  }

  const ChangeStatus = (idStatus: number) => {
    const newList = report.map((item) => {
      if (item.id === idStatus) {
        return { ...item, status: !item.status }
      }
      return item
    })
    setreport(newList)
  }

  const DeleteReport = (ProblemId: number) => {
    const nowaLista = report.filter((item) => ProblemId !== item.id)
    setreport(nowaLista)
  }

  return (
    <BrowserRouter>
      <nav>
        <Link to={"/"}>Dashboard</Link>
        <Link to={"/Add"}>Zgłoś problem</Link>
      </nav>

      <Routes>
        <Route 
  path="/" 
  element={
    <View
      reportlist={report} 
      ChangeStatus={ChangeStatus} 
      DeleteReport={DeleteReport} 
    />
  } 
/>
       
        <Route path="/Add" element={<Problemy Add={Add} />} />
      </Routes>
    </BrowserRouter>
  )
}

export default Dashboard