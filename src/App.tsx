import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { HelmetProvider } from 'react-helmet-async'
import { PublicLayout } from './components/layout/PublicLayout'
import { AppProvider } from './context/AppContext'
import { AboutPage } from './pages/AboutPage'
import { CatalogPage } from './pages/CatalogPage'
import { ContactPage } from './pages/ContactPage'
import { FaqPage } from './pages/FaqPage'
import { HomePage } from './pages/HomePage'
import { NotFoundPage } from './pages/NotFoundPage'
import { PrivacyPage } from './pages/PrivacyPage'
import { RentalTermsPage } from './pages/RentalTermsPage'
import { ReservationPage } from './pages/ReservationPage'
import { VehicleDetailPage } from './pages/VehicleDetailPage'
import { AdminDashboardPage } from './pages/admin/AdminDashboardPage'
import { AdminLayout } from './pages/admin/AdminLayout'
import { AdminLoginPage } from './pages/admin/AdminLoginPage'
import { AdminRequestsPage } from './pages/admin/AdminRequestsPage'
import { AdminTestimonialsPage } from './pages/admin/AdminTestimonialsPage'
import { AdminVehicleFormPage } from './pages/admin/AdminVehicleFormPage'
import { AdminVehiclesPage } from './pages/admin/AdminVehiclesPage'

export default function App() {
  return (
    <HelmetProvider>
      <AppProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/admin/login" element={<AdminLoginPage />} />
            <Route path="/admin" element={<AdminLayout />}>
              <Route index element={<AdminDashboardPage />} />
              <Route path="vehicules" element={<AdminVehiclesPage />} />
              <Route path="vehicules/nouveau" element={<AdminVehicleFormPage />} />
              <Route path="vehicules/:id" element={<AdminVehicleFormPage />} />
              <Route path="reservations" element={<AdminRequestsPage mode="reservations" />} />
              <Route path="demandes" element={<AdminRequestsPage mode="contacts" />} />
              <Route path="temoignages" element={<AdminTestimonialsPage />} />
            </Route>
            <Route element={<PublicLayout />}>
              <Route path="/" element={<HomePage />} />
              <Route path="/acheter" element={<CatalogPage offer="sale" />} />
              <Route path="/vehicules" element={<CatalogPage offer="sale" />} />
              <Route path="/vente" element={<CatalogPage offer="sale" />} />
              <Route path="/louer" element={<CatalogPage offer="rent" />} />
              <Route path="/location" element={<CatalogPage offer="rent" />} />
              <Route path="/vehicules/:slug" element={<VehicleDetailPage />} />
              <Route path="/reservation" element={<ReservationPage />} />
              <Route path="/a-propos" element={<AboutPage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="/faq" element={<FaqPage />} />
              <Route path="/conditions-location" element={<RentalTermsPage />} />
              <Route path="/confidentialite" element={<PrivacyPage />} />
              <Route path="*" element={<NotFoundPage />} />
            </Route>
          </Routes>
        </BrowserRouter>
      </AppProvider>
    </HelmetProvider>
  )
}
