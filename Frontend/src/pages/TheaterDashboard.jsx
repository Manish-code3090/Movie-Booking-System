import { useEffect, useState } from "react"
import { useNavigate, useParams } from "react-router-dom"
import { getTheatreById } from "../api/theater.api.js"
import "../styles/theaterDashboard.css"

export default function TheaterDashboard() {
  const { theaterId } = useParams()
  const navigate = useNavigate()

  const [theater, setTheater] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")

  useEffect(() => {
    const fetchTheater = async () => {
      try {
        setLoading(true)
        setError("")

        const responce = await getTheatreById(theaterId)
        setTheater(responce.data)
      } catch (err) {
        setError(
          err.response?.data?.message || "Failed to fetch theatre"
        )
      } finally {
        setLoading(false)
      }
    }

    fetchTheater()
  }, [theaterId])

  if (loading) return <p>Loading theatre...</p>

  if (error) return <p className="error">{error}</p>

  if (!theater) return <p>Theatre not found.</p>

  return (
    <div className="theater-dashboard">
      <button
        className="back-btn"
        onClick={() => navigate("/owner")}
      >
        ← Back to My Theatres
      </button>

      <div className="theater-heading">
        <h1>{theater.name}</h1>

        <span className={`theater-status ${theater.status?.toLowerCase()}`}>
          {theater.status}
        </span>
      </div>

      <p className="theater-address">{theater.address}</p>

      <div className="theater-stats">
        <div className="stat-card">
          <h3>Screens</h3>
          <strong>{theater.screenCount ?? 0}</strong>
        </div>

        <div className="stat-card">
          <h3>Shows</h3>
          <strong>{theater.showCount ?? 0}</strong>
        </div>

        <div className="stat-card">
          <h3>Total Seats</h3>
          <strong>{theater.totalSeats ?? 0}</strong>
        </div>
      </div>

      <h2 className="manage-heading">Manage Theatre</h2>

      <div className="manage-grid">
        <button
          className="manage-card"
          onClick={() =>
            navigate(`/owner/${theaterId}/screens`)
          }
        >
          <div>
            <h3>Screens</h3>
            <p>Manage screens, seat layouts and categories.</p>
          </div>
          <span>→</span>
        </button>

        <button
          className="manage-card"
          onClick={() =>
            navigate(`/owner/${theaterId}/shows`)
          }
        >
          <div>
            <h3>Shows</h3>
            <p>Schedule shows and manage ticket pricing.</p>
          </div>
          <span>→</span>
        </button>
      </div>
    </div>
  )
}