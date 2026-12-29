import { useState, type FormEvent } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { Seo } from '../../components/seo/Seo'
import { Button, ButtonLink } from '../../components/ui/Button'
import { Input, Label, Select, Textarea } from '../../components/ui/Field'
import { useApp } from '../../hooks/useApp'
import { api } from '../../services/api'
import type {
  BodyType,
  FuelType,
  Transmission,
  RentStatus,
  VehicleCondition,
  VehicleInput,
  VehicleStatus,
} from '../../types'
import { vehicleToInput } from '../../lib/offers'
import { VehicleVideo } from '../../components/vehicles/VehicleVideo'

const emptyForm: VehicleInput = {
  brand: '',
  model: '',
  year: new Date().getFullYear(),
  price: 0,
  mileage: 0,
  fuel: 'Essence',
  transmission: 'Automatique',
  color: '',
  body_type: 'SUV',
  doors: 5,
  seats: 5,
  condition: 'Très bon',
  status: 'available',
  for_sale: true,
  for_rent: false,
  rental_daily_price: null,
  rent_status: 'available',
  featured: false,
  description: '',
  video_url: null,
  equipment: [],
  images: [],
}

export function AdminVehicleFormPage() {
  const { id } = useParams()
  const { vehicles, loading } = useApp()
  const existing = vehicles.find((vehicle) => vehicle.id === id)

  if (loading) return <p className="text-muted">Chargement…</p>
  if (id && !existing) {
    return (
      <div>
        <h1 className="font-display text-3xl font-semibold">Véhicule introuvable</h1>
        <ButtonLink to="/admin/vehicules" className="mt-6">Retour à la liste</ButtonLink>
      </div>
    )
  }

  return <VehicleForm key={id ?? 'nouveau'} vehicleId={id} initial={existing ? vehicleToInput(existing) : emptyForm} />
}

function VehicleForm({ vehicleId, initial }: { vehicleId?: string; initial: VehicleInput }) {
  const isEdit = Boolean(vehicleId)
  const navigate = useNavigate()
  const { refresh } = useApp()
  const [form, setForm] = useState<VehicleInput>(initial)
  const [equipmentText, setEquipmentText] = useState(initial.equipment.join('\n'))
  const [files, setFiles] = useState<File[]>([])
  const [videoFile, setVideoFile] = useState<File | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [saving, setSaving] = useState(false)

  function update<K extends keyof VehicleInput>(key: K, value: VehicleInput[K]) {
    setForm((current) => ({ ...current, [key]: value }))
  }

  async function onSubmit(event: FormEvent) {
    event.preventDefault()
    setError(null)
    setSaving(true)
    try {
      if (!form.for_sale && !form.for_rent) {
        throw new Error('Cochez au moins la vente ou la location.')
      }
      const uploadedVideo = videoFile ? await api.uploadVideo(videoFile) : null
      const payload: VehicleInput = {
        ...form,
        video_url: uploadedVideo ?? (form.video_url?.trim() || null),
        rental_daily_price: form.for_rent ? form.rental_daily_price : null,
        equipment: equipmentText.split('\n').map((item) => item.trim()).filter(Boolean),
      }
      if (isEdit && vehicleId) await api.updateVehicle(vehicleId, payload, files)
      else await api.createVehicle(payload, files)
      await refresh()
      navigate('/admin/vehicules')
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Enregistrement impossible.')
    } finally {
      setSaving(false)
    }
  }

  function removeImage(url: string) {
    update('images', form.images.filter((image) => image.url !== url))
  }

  return (
    <>
      <Seo
        title={`${isEdit ? 'Modifier' : 'Ajouter'} un véhicule | Admin Ivoire Motors`}
        description="Formulaire véhicule"
        path={isEdit ? `/admin/vehicules/${vehicleId}` : '/admin/vehicules/nouveau'}
        noIndex
      />
      <h1 className="font-display text-5xl">{isEdit ? 'Modifier le véhicule' : 'Ajouter un véhicule'}</h1>
      <form onSubmit={onSubmit} className="mt-6 grid gap-4 bg-white p-6">
        <div className="grid gap-4 md:grid-cols-2">
          <div>
            <Label htmlFor="brand">Marque</Label>
            <Input id="brand" required value={form.brand} onChange={(event) => update('brand', event.target.value)} />
          </div>
          <div>
            <Label htmlFor="model">Modèle</Label>
            <Input id="model" required value={form.model} onChange={(event) => update('model', event.target.value)} />
          </div>
          <div>
            <Label htmlFor="year">Année</Label>
            <Input id="year" type="number" required value={form.year} onChange={(event) => update('year', Number(event.target.value))} />
          </div>
          <div>
            <Label htmlFor="price">Prix de vente (FCFA)</Label>
            <Input id="price" type="number" required={form.for_sale} value={form.price} onChange={(event) => update('price', Number(event.target.value))} />
          </div>
          <div>
            <Label htmlFor="rental">Tarif location / jour (FCFA)</Label>
            <Input
              id="rental"
              type="number"
              required={form.for_rent}
              value={form.rental_daily_price ?? ''}
              onChange={(event) => update('rental_daily_price', event.target.value ? Number(event.target.value) : null)}
            />
          </div>
          <div>
            <Label htmlFor="mileage">Kilométrage</Label>
            <Input id="mileage" type="number" required value={form.mileage} onChange={(event) => update('mileage', Number(event.target.value))} />
          </div>
          <div>
            <Label htmlFor="color">Couleur</Label>
            <Input id="color" required value={form.color} onChange={(event) => update('color', event.target.value)} />
          </div>
          <div>
            <Label htmlFor="fuel">Carburant</Label>
            <Select id="fuel" value={form.fuel} onChange={(event) => update('fuel', event.target.value as FuelType)}>
              <option>Essence</option>
              <option>Diesel</option>
              <option>Hybride</option>
              <option>Électrique</option>
            </Select>
          </div>
          <div>
            <Label htmlFor="transmission">Transmission</Label>
            <Select id="transmission" value={form.transmission} onChange={(event) => update('transmission', event.target.value as Transmission)}>
              <option>Automatique</option>
              <option>Manuelle</option>
            </Select>
          </div>
          <div>
            <Label htmlFor="body">Carrosserie</Label>
            <Select id="body" value={form.body_type} onChange={(event) => update('body_type', event.target.value as BodyType)}>
              <option>SUV</option>
              <option>Berline</option>
              <option>Pick-up</option>
              <option>Citadine</option>
              <option>Break</option>
              <option>Coupé</option>
            </Select>
          </div>
          <div>
            <Label htmlFor="condition">État</Label>
            <Select id="condition" value={form.condition} onChange={(event) => update('condition', event.target.value as VehicleCondition)}>
              <option>Excellent</option>
              <option>Très bon</option>
              <option>Bon</option>
            </Select>
          </div>
          <div>
            <Label htmlFor="doors">Portes</Label>
            <Input id="doors" type="number" required value={form.doors} onChange={(event) => update('doors', Number(event.target.value))} />
          </div>
          <div>
            <Label htmlFor="seats">Places</Label>
            <Input id="seats" type="number" required value={form.seats} onChange={(event) => update('seats', Number(event.target.value))} />
          </div>
          <div>
            <Label htmlFor="status">Disponibilité vente</Label>
            <Select id="status" value={form.status} onChange={(event) => update('status', event.target.value as VehicleStatus)}>
              <option value="available">Disponible</option>
              <option value="sold">Vendu</option>
            </Select>
          </div>
          <div>
            <Label htmlFor="rent_status">Disponibilité location</Label>
            <Select id="rent_status" value={form.rent_status} onChange={(event) => update('rent_status', event.target.value as RentStatus)}>
              <option value="available">Disponible</option>
              <option value="rented">Loué</option>
            </Select>
          </div>
          <label className="flex items-center gap-2 pt-7 text-sm font-medium">
            <input type="checkbox" checked={form.for_sale} onChange={(event) => update('for_sale', event.target.checked)} />
            Proposé à la vente
          </label>
          <label className="flex items-center gap-2 pt-7 text-sm font-medium">
            <input type="checkbox" checked={form.for_rent} onChange={(event) => update('for_rent', event.target.checked)} />
            Proposé à la location
          </label>
          <label className="flex items-center gap-2 pt-7 text-sm font-medium">
            <input type="checkbox" checked={form.featured} onChange={(event) => update('featured', event.target.checked)} />
            Mettre en vedette sur l’accueil
          </label>
        </div>

        <div>
          <Label htmlFor="description">Description</Label>
          <Textarea id="description" required value={form.description} onChange={(event) => update('description', event.target.value)} />
        </div>
        <div>
          <Label htmlFor="equipment">Équipements (un par ligne)</Label>
          <Textarea id="equipment" value={equipmentText} onChange={(event) => setEquipmentText(event.target.value)} />
        </div>
        <div>
          <Label htmlFor="photos">Photos</Label>
          <Input id="photos" type="file" accept="image/*" multiple onChange={(event) => setFiles(Array.from(event.target.files ?? []))} />
          {form.images.length > 0 ? (
            <div className="mt-3 flex flex-wrap gap-2">
              {form.images.map((image) => (
                <div key={image.url} className="relative">
                  <img src={image.url} alt={image.alt} className="h-20 w-28 rounded-lg object-cover" />
                  <button type="button" className="absolute top-1 right-1 rounded-full bg-white px-2 text-xs" onClick={() => removeImage(image.url)}>
                    Retirer
                  </button>
                </div>
              ))}
            </div>
          ) : null}
        </div>
        <div>
          <Label htmlFor="video_url">Vidéo (optionnel)</Label>
          <Input
            id="video_url"
            placeholder="Lien YouTube, Vimeo ou MP4"
            value={form.video_url ?? ''}
            onChange={(event) => update('video_url', event.target.value || null)}
          />
          <p className="mt-2 text-xs text-muted">Vous pouvez aussi envoyer un fichier MP4, WebM ou MOV (40 Mo max).</p>
          <Input
            id="video"
            className="mt-2"
            type="file"
            accept="video/mp4,video/webm,video/quicktime"
            onChange={(event) => setVideoFile(event.target.files?.[0] ?? null)}
          />
          {videoFile ? <p className="mt-2 text-sm text-muted">Fichier sélectionné : {videoFile.name}</p> : null}
          {form.video_url ? (
            <div className="mt-4">
              <VehicleVideo url={form.video_url} title={`${form.brand} ${form.model}`.trim() || 'véhicule'} compact />
              <button type="button" className="mt-3 text-sm underline" onClick={() => update('video_url', null)}>
                Retirer la vidéo
              </button>
            </div>
          ) : null}
        </div>
        {error ? <p className="text-sm text-red-600">{error}</p> : null}
        <div className="flex gap-3">
          <Button type="submit" disabled={saving}>{saving ? 'Enregistrement…' : 'Enregistrer'}</Button>
          <Button type="button" variant="ghost" onClick={() => navigate('/admin/vehicules')}>Annuler</Button>
        </div>
      </form>
    </>
  )
}
