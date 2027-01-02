import { useState, type FormEvent } from 'react'
import { Seo } from '../../components/seo/Seo'
import { Button } from '../../components/ui/Button'
import { Input, Label, Textarea } from '../../components/ui/Field'
import { useApp } from '../../hooks/useApp'
import type { Testimonial } from '../../types'

const empty = { author: '', city: '', quote: '', published: true }

export function AdminTestimonialsPage() {
  const { testimonials, saveTestimonial, removeTestimonial } = useApp()
  const [editing, setEditing] = useState<string | null>(null)
  const [form, setForm] = useState(empty)

  function edit(item: Testimonial) {
    setEditing(item.id)
    setForm({ author: item.author, city: item.city, quote: item.quote, published: item.published })
  }

  function onSubmit(event: FormEvent) {
    event.preventDefault()
    saveTestimonial(form, editing ?? undefined)
    setEditing(null)
    setForm(empty)
  }

  return (
    <>
      <Seo title="Témoignages | Admin Ivoire Motors" description="Gestion des témoignages" path="/admin/temoignages" noIndex />
      <h1 className="font-display text-[1.85rem] leading-none md:text-5xl">Témoignages</h1>
      <p className="mt-3 text-sm text-muted">Les avis publiés apparaissent sur l’accueil. Ils sont enregistrés dans ce navigateur, en attendant leur branchement à l’API.</p>
      <form onSubmit={onSubmit} className="mt-6 grid gap-4 bg-white p-4 md:p-6">
        <div className="grid gap-4 md:grid-cols-2">
          <div>
            <Label htmlFor="author">Nom</Label>
            <Input id="author" required value={form.author} onChange={(event) => setForm({ ...form, author: event.target.value })} />
          </div>
          <div>
            <Label htmlFor="city">Ville</Label>
            <Input id="city" required value={form.city} onChange={(event) => setForm({ ...form, city: event.target.value })} />
          </div>
        </div>
        <div>
          <Label htmlFor="quote">Citation</Label>
          <Textarea id="quote" required value={form.quote} onChange={(event) => setForm({ ...form, quote: event.target.value })} />
        </div>
        <label className="flex min-h-11 items-center gap-2 text-sm font-medium">
          <input type="checkbox" className="h-4 w-4" checked={form.published} onChange={(event) => setForm({ ...form, published: event.target.checked })} />
          Publié sur l’accueil
        </label>
        <div className="grid gap-2 sm:flex sm:gap-3">
          <Button type="submit" className="w-full sm:w-auto">{editing ? 'Mettre à jour' : 'Ajouter'}</Button>
          {editing ? <Button type="button" variant="ghost" className="w-full sm:w-auto" onClick={() => { setEditing(null); setForm(empty) }}>Annuler</Button> : null}
        </div>
      </form>
      <div className="mt-6 grid gap-4">
        {testimonials.map((item) => (
          <article key={item.id} className="bg-white p-4 md:p-5">
            <p className="font-display text-xl leading-snug break-words md:text-2xl">“{item.quote}”</p>
            <p className="mt-3 text-sm text-muted">{item.author} · {item.city} · {item.published ? 'Publié' : 'Masqué'}</p>
            <div className="mt-3 flex flex-wrap gap-x-4 text-sm font-semibold">
              <button type="button" className="inline-flex min-h-11 items-center" onClick={() => edit(item)}>Modifier</button>
              <button type="button" className="inline-flex min-h-11 items-center" onClick={() => saveTestimonial({ author: item.author, city: item.city, quote: item.quote, published: !item.published }, item.id)}>
                {item.published ? 'Masquer' : 'Publier'}
              </button>
              <button type="button" className="inline-flex min-h-11 items-center text-red-700" onClick={() => removeTestimonial(item.id)}>Supprimer</button>
            </div>
          </article>
        ))}
      </div>
    </>
  )
}
