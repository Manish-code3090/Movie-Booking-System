import { useEffect, useState } from "react"
import { useParams, useNavigate } from "react-router-dom"
import "../styles/ShowScreenDashboard.css"
import { getTheatreShows } from "../api/show.api"

const getShowStatus = (show) => {
  const now = Date.now()
  const start = new Date(show.startTime).getTime()
  const end = new Date(show.endTime).getTime()

  if (show.status === "cancelled") return "Cancelled"
  if (now >= end) return "Past"
  if (now >= start) return "Running"
  return "Upcoming"
}

const formatDateTime = (value) =>
  new Date(value).toLocaleString("en-IN", {
    dateStyle: "medium",
    timeStyle: "short"
  })

export default function ShowDashboard() {
  const { theaterId } = useParams()
  const navigate = useNavigate()

  const [shows, setShows] = useState([])
  const [creatShow, setCreatShow] = useState(false)
  const [filter, setFilter] = useState("All")
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")
  const [clock, setClock] = useState(Date.now())

  useEffect(() => {
    const fetchShows = async () => {
      try {
        setLoading(true)
        const data = await getTheatreShows(theaterId)
        setShows(data.shows)
      } catch (err) {
        setError(err.response?.data?.message || "Failed to load shows")
      } finally {
        setLoading(false)
      }
    }

    fetchShows()
  }, [theaterId])

  useEffect(() => {
    const timer = setInterval(() => setClock(Date.now()), 30000)
    return () => clearInterval(timer)
  }, [])

  const filteredShows = shows?.filter(
    (show) => filter === "All" || getShowStatus(show, clock) === filter
  )

  return (
    <div className="management-page">
      <button
        className="mgmt-back"
        onClick={() => navigate(`/owner/${theaterId}`)}
      >
        ← Theatre dashboard
      </button>

      <div className="mgmt-header">
        <div>
          <h1>Manage Shows</h1>
          <p>View and manage show schedules.</p>
        </div>

        <button
          className="mgmt-primary"
          onClick={() =>
            navigate(`/owner/${theaterId}/shows/create`)
          }
        >
          + Create Show
        </button>
      </div>

      <div className="filter-tabs">
        {["All", "Upcoming", "Running", "Past", "Cancelled"].map((f) => (
          <button
            key={f}
            className={filter === f ? "filter-tab selected" : "filter-tab"}
            onClick={() => setFilter(f)}
          >
            {f}
          </button>
        ))}
      </div>

      {loading && <p>Loading shows...</p>}
      {error && <p className="mgmt-error">{error}</p>}

      {!loading && !error && filteredShows?.length === 0 && (
        <p>No shows found.</p>
      )}

      <div className="mgmt-list">
        {filteredShows?.map((show) => {
          const status = getShowStatus(show, clock)

          return (
            <div className="mgmt-panel" key={show._id}>
              <div className="mgmt-item">
                <h3>{show.movieId?.title || "Movie"}</h3>

                <span className={`show-status ${status.toLowerCase()}`}>
                  {status}
                </span>
              </div>

              <p>{show.screenId?.name || "Screen"}</p>
              <p>{formatDateTime(show.startTime)}</p>
              <p>Ends: {formatDateTime(show.endTime)}</p>
              <p>{show.language} · {show.format}</p>

              <div className="show-seats">
                Available seats: {show.availableSeats} / {show.totalSeats}
              </div>

              <div className="category-list">
                {show.seatPricing?.map((p) => (
                  <span className="category-tag" key={p.category}>
                    {p.category}: ₹{p.price}
                  </span>
                ))}
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}