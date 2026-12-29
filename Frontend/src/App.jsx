import { Routes, Route } from 'react-router-dom'
import CustomerLayout from './layouts/CustomerLayout.jsx'
import OwnerLayout from './layouts/OwnerLayout.jsx'
import AddTheater from './pages/AddTheater.jsx'
import AdminLayout from './layouts/AdminLayout.jsx'
import ProtectedRoute from './routes/ProtectedRoute.jsx'
import GuestRoute from './routes/GuestRoute.jsx'
import Home from './pages/Home.jsx'
import MovieDetails from './pages/MovieDetails.jsx'
import SeatSelection from './pages/SeatSelection.jsx'
import Checkout from './pages/Checkout.jsx'
import MyBookings from './pages/MyBookings.jsx'
import Login from './pages/Login.jsx'
import Register from './pages/Register.jsx'
import OwnerDashboard from './pages/OwnerDashboard.jsx'
import AdminDashboard from './pages/AdminDashboard.jsx'
import TheaterDashboard from './pages/TheaterDashboard.jsx'
import AddMovie from './pages/AddMovie.jsx'
import ShowDashboard from './pages/ShowDashboard.jsx'
import CreateShow from './pages/CreateShow.jsx'
import ScreenDashboard from './pages/ScreenDashboard.jsx'

export default function App() {
  return (
    <Routes>
      <Route element={<CustomerLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/movies/:movieId" element={<MovieDetails />} />
       <Route element={<GuestRoute />}>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
        </Route>
        <Route element={<ProtectedRoute roles={['CUSTOMER']} />}>
          <Route path="/shows/:showId/seats" element={<SeatSelection />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/bookings" element={<MyBookings />} />
        </Route>
      </Route>
      <Route element={<ProtectedRoute roles={['THEATRE_OWNER']} />}>
        <Route element={<OwnerLayout />}>
          <Route path="/owner" element={<OwnerDashboard />} />
          <Route path="/owner/create" element={<AddTheater />} />
          <Route path="/owner/:theaterId" element={<TheaterDashboard />} />
          <Route path='/owner/:theaterId/shows'element ={<ShowDashboard/>} />
          <Route path='/owner/:theaterId/shows/create'element ={<CreateShow/>} />
          <Route path='/owner/:theaterId/screens'element ={<ScreenDashboard/>} />
        </Route>
      </Route>
      <Route element={<ProtectedRoute roles={['ADMIN']} />}>
        <Route element={<AdminLayout />}>
          <Route path="/admin" element={<AdminDashboard />} />
          <Route path="/admin/movies/create" element={<AddMovie/>} />
        </Route>
      </Route>
    </Routes>
  )
}
