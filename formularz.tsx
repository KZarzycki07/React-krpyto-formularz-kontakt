import { useState, type FormEvent, type ChangeEvent } from "react"
import { useNavigate } from "react-router-dom"
import type {Category, Reports } from "./App";

interface FormProps {
  Add: (Zgloszenie: Omit<Reports, "id" | "status">) => void
}

export function Problems({ Add }: FormProps) {
  const Navigate = useNavigate()

   interface FormState {
   tytul: string,
    opis: string,
    kategoria: Category
   }

const [form, setform] = useState<FormState>({
    tytul: "",
    opis: "",
    kategoria: "Sprzet"
  })

  const Changes = (e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
 setform(prev => ({
  ...prev,
  [e.target.name]: e.target.value 
 }))
}
 

  const SentReport = (e: FormEvent) => {
    e.preventDefault()
    Add(form)
    Navigate("/")
  }

  return (
    <div id="flex">
      <form onSubmit={SentReport}>
        <input 
          type="text" 
          name="tytul"
          placeholder="Tytuł problemu"
          value={form.tytul}
          onChange={Changes}
          required
        />

        <select name="kategoria" onChange={Changes} value={form.kategoria}>
          <option value="Sprzet">Sprzęt</option>
          <option value="Internet">Internet</option>
          <option value="Kod">Kod</option>
        </select>

        <textarea 
          name="opis" 
          placeholder="Opis problemu..."
          value={form.opis} 
          onChange={Changes}
          required
        />

        <button type="submit">Wyślij</button>
      </form>
    </div>
  )
} 


export default Problems