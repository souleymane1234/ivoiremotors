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
import { optimizedImageUrl } from '../../lib/images'
import { orderedVehicleImages, primaryVehicleImage } from '../../lib/vehicleImages'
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
  const [primaryFile, setPrimaryFile] = useState<File | null>(null)
  const [primaryPreview, setPrimaryPreview] = useState<string | null>(null)
  const [files, setFiles] = useState<File[]>([])
  const [filePreviews, setFilePreviews] = useState<string[]>([])
  const [videoFile, setVideoFile] = useState<File | null>(null)
  const orderedImages = orderedVehicleImages(form.images)
  const currentPrimary = primaryVehicleImage(orderedImages)
  const complementaryImages = primaryFile
    ? orderedImages
    : orderedImages.filter((image) => image.url !== currentPrimary?.url)
  const [error, setError] = useState<string | null>(null)
  const [saving, setSaving] = useState(false)

  function update<K extends keyof VehicleInput>(key: K, value: VehicleInput[K]) {
    setForm((current) => ({ ...current, [key]: value }))
  }

  function replaceFilePreviews(nextFiles: File[]) {
    setFilePreviews((current) => {
      current.forEach((url) => URL.revokeObjectURL(url))
      return nextFiles.map((file) => URL.createObjectURL(file))
    })
    setFiles(nextFiles)
  }

  function choosePrimaryFile(file: File | null) {
    setPrimaryFile(file)
    setPrimaryPreview((current) => {
      if (current) URL.revokeObjectURL(current)
      return file ? URL.createObjectURL(file) : null
    })
  }

  function keepCurrentPrimaryAsComplement() {
    if (!primaryFile) return
    replaceFilePreviews([...files, primaryFile])
    choosePrimaryFile(null)
  }

  function replacePrimaryFile(file: File | null) {
    if (!file) return
    keepCurrentPrimaryAsComplement()
    choosePrimaryFile(file)
  }

  function addComplementaryFiles(nextFiles: File[]) {
    if (!nextFiles.length) return
    if (!primaryFile && !currentPrimary) {
      const [first, ...rest] = nextFiles
      choosePrimaryFile(first)
      replaceFilePreviews([...files, ...rest])
      return
    }
    replaceFilePreviews([...files, ...nextFiles])
  }

  function setPendingPrimary(index: number) {
    const selected = files[index]
    if (!selected) return
    const remaining = files.filter((_, fileIndex) => fileIndex !== index)
    if (primaryFile) remaining.push(primaryFile)
    choosePrimaryFile(selected)
    replaceFilePreviews(remaining)
  }

  function removePendingFile(index: number) {
    replaceFilePreviews(files.filter((_, fileIndex) => fileIndex !== index))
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
      if (isEdit && vehicleId) await api.updateVehicle(vehicleId, payload, files, primaryFile)
      else await api.createVehicle(payload, files, primaryFile)
      await refresh()
      navigate('/admin/vehicules')
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Enregistrement impossible.')
    } finally {
      setSaving(false)
    }
  }

  function setPrimaryImage(url: string) {
    keepCurrentPrimaryAsComplement()
    update(
      'images',
      form.images.map((image) => ({ ...image, is_primary: image.url === url })),
    )
  }

  function removeImage(url: string) {
    const remaining = form.images.filter((image) => image.url !== url)
    const nextPrimary = remaining.find((image) => image.is_primary) ?? remaining[0]
    update(
      'images',
      remaining.map((image) => ({ ...image, is_primary: image.url === nextPrimary?.url })),
    )
  }

  return (
    <>
      <Seo
        title={`${isEdit ? 'Modifier' : 'Ajouter'} un véhicule | Admin Ivoire Motors`}
        description="Formulaire véhicule"
        path={isEdit ? `/admin/vehicules/${vehicleId}` : '/admin/vehicules/nouveau'}
        noIndex
      />
      <h1 className="font-display text-[1.85rem] leading-tight md:text-5xl">{isEdit ? 'Modifier le véhicule' : 'Ajouter un véhicule'}</h1>
      <form onSubmit={onSubmit} className="mt-5 grid gap-4 bg-white p-4 md:mt-6 md:p-6">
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
          <label className="flex min-h-11 items-center gap-2 text-sm font-medium md:pt-7">
            <input type="checkbox" className="h-4 w-4" checked={form.for_sale} onChange={(event) => update('for_sale', event.target.checked)} />
            Proposé à la vente
          </label>
          <label className="flex min-h-11 items-center gap-2 text-sm font-medium md:pt-7">
            <input type="checkbox" className="h-4 w-4" checked={form.for_rent} onChange={(event) => update('for_rent', event.target.checked)} />
            Proposé à la location
          </label>
          <label className="flex min-h-11 items-center gap-2 text-sm font-medium md:col-span-2 md:pt-0">
            <input type="checkbox" className="h-4 w-4" checked={form.featured} onChange={(event) => update('featured', event.target.checked)} />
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
          <Label htmlFor="primary_photo">{primaryPreview || currentPrimary ? 'Remplacer l’image principale' : 'Image principale'}</Label>
          <Input
            id="primary_photo"
            type="file"
            accept="image/*"
            onChange={(event) => {
              replacePrimaryFile(event.target.files?.[0] ?? null)
              event.target.value = ''
            }}
          />
          <p className="mt-2 text-xs text-muted">
            Cliquez une photo déjà ajoutée pour la choisir comme principale. Un remplacement conserve l’ancienne photo en complément.
          </p>
          {primaryPreview || currentPrimary ? (
            <div className="relative mt-3 w-full max-w-sm">
              <img
                src={primaryPreview ?? optimizedImageUrl(currentPrimary!.url, 600)}
                alt={currentPrimary?.alt || 'Image principale'}
                className="aspect-[16/10] w-full rounded-lg object-cover"
              />
              <span className="absolute top-2 left-2 bg-ink px-2 py-1 text-[11px] font-semibold tracking-[0.12em] text-ivory uppercase">
                Principale
              </span>
              {primaryFile ? (
                <button type="button" className="absolute top-2 right-2 inline-flex min-h-9 items-center rounded-full bg-white px-3 text-xs font-semibold" onClick={() => choosePrimaryFile(null)}>
                  Retirer
                </button>
              ) : currentPrimary ? (
                <button type="button" className="absolute top-2 right-2 inline-flex min-h-9 items-center rounded-full bg-white px-3 text-xs font-semibold" onClick={() => removeImage(currentPrimary.url)}>
                  Retirer
                </button>
              ) : null}
            </div>
          ) : null}
        </div>
        <div>
          <Label htmlFor="photos">Photos complémentaires</Label>
          <Input
            id="photos"
            type="file"
            accept="image/*"
            multiple
            onChange={(event) => {
              addComplementaryFiles(Array.from(event.target.files ?? []))
              event.target.value = ''
            }}
          />
          <p className="mt-2 text-xs text-muted">Ces photos viennent en complément. Vous pouvez en choisir une comme principale sans la supprimer.</p>
          {complementaryImages.length > 0 || filePreviews.length > 0 ? (
            <div className="mt-3 grid grid-cols-2 gap-3 sm:flex sm:flex-wrap">
              {complementaryImages.map((image) => (
                <div key={image.url} className="min-w-0">
                  <img src={optimizedImageUrl(image.url, 300)} alt={image.alt} className="aspect-[4/3] w-full rounded-lg object-cover sm:h-24 sm:w-32" />
                  <div className="mt-2 grid grid-cols-2 gap-1">
                    <button type="button" className="inline-flex min-h-10 items-center justify-center bg-ivory px-2 text-xs font-semibold" onClick={() => setPrimaryImage(image.url)}>
                      Principale
                    </button>
                    <button type="button" className="inline-flex min-h-10 items-center justify-center px-2 text-xs font-semibold text-red-700" onClick={() => removeImage(image.url)}>
                      Retirer
                    </button>
                  </div>
                </div>
              ))}
              {filePreviews.map((preview, index) => (
                <div key={preview} className="min-w-0">
                  <img src={preview} alt={`Nouvelle photo ${index + 1}`} className="aspect-[4/3] w-full rounded-lg object-cover sm:h-24 sm:w-32" />
                  <div className="mt-2 grid grid-cols-2 gap-1">
                    <button type="button" className="inline-flex min-h-10 items-center justify-center bg-ivory px-2 text-xs font-semibold" onClick={() => setPendingPrimary(index)}>
                      Principale
                    </button>
                    <button type="button" className="inline-flex min-h-10 items-center justify-center px-2 text-xs font-semibold text-red-700" onClick={() => removePendingFile(index)}>
                      Retirer
                    </button>
                  </div>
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
              <button type="button" className="mt-3 inline-flex min-h-11 items-center text-sm underline" onClick={() => update('video_url', null)}>
                Retirer la vidéo
              </button>
            </div>
          ) : null}
        </div>
        {error ? <p className="text-sm text-red-600">{error}</p> : null}
        <div className="grid gap-2 sm:flex sm:gap-3">
          <Button type="submit" className="w-full sm:w-auto" disabled={saving}>{saving ? 'Enregistrement…' : 'Enregistrer'}</Button>
          <Button type="button" variant="ghost" className="w-full sm:w-auto" onClick={() => navigate('/admin/vehicules')}>Annuler</Button>
        </div>
      </form>
    </>
  )
}
