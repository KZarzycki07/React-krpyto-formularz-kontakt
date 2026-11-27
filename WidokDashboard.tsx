import type { Category, Reports } from "./App"
import "./Apps.css"
import { useState } from "react";



interface PropsView {
    reportlist: Reports[],
    ChangeStatus: (id:number) => void;
    DeleteReport: (id:number) => void;
}



    export default function View({reportlist,ChangeStatus,DeleteReport} : PropsView) {
    const [category,setcategory] = useState<"all" | Category>("all")

    const FilteredCategory = 
    category === 'all' ?
    reportlist
    :reportlist.filter((item) => item.kategoria === category)
    
    return(
        <>
            <div id="flexbox">
            <h2>Dashboard Problemow Firmy X</h2>
            <select value={category} onChange={(e) => setcategory(e.target.value as "all" | Category)}>
              <option value="all">Wszystkie</option>
               <option value="Sprzet">Sprzęt</option>
          <option value="Internet">Internet</option>
          <option value="Kod">Kod</option>
            </select>
          <div>
            <ul>
       
                    {FilteredCategory.map((item) =>
                        <li key={item.id}>
                            {item.kategoria} {item.tytul} {item.opis} {item.status ? 'Rozwiązano' : 'Nierozwiązano'}
                            <button onClick={() => ChangeStatus(item.id)}>
                                {item.status ? 'Rozwiązano' : 'Problem wciąż wystepuje'}
                                {item.status ? '✅' : '❌'}
                            </button>
                            <button onClick={() => DeleteReport(item.id)} disabled={item.status === false}>
                                Zarchiwizuj
                            </button>
                        </li>
                    )}
                </ul>
          </div>
          
          </div>
          </>
            )
        }