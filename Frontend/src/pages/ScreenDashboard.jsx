import { useEffect, useState } from "react"
import { useParams, useNavigate } from "react-router-dom"
import {
  getScreens,
  createScreen,
  updateScreen
} from "../api/screen.api.js"
import "../styles/ShowScreenDashboard.css"

const emptyRow = {
  row: "",
  seats: "",
  category: "Regular"
}

export default function ScreenDashboard() {
  const { theaterId } = useParams()
  const navigate = useNavigate()

  const [screens, setScreens] = useState([])
  const [name, setName] = useState("")
  const [layout, setLayout] = useState([{ ...emptyRow }])
  const [editingId, setEditingId] = useState(null)
  const [showForm, setShowForm] = useState(false)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState("")

  const fetchScreens = async () => {
    try {
      setLoading(true)
      const responce = await getScreens(theaterId)
      console.log(responce)
      setScreens(responce.data)
    } catch (err) {
      setError(err.response?.data?.message || "Failed to load screens")
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchScreens()
  }, [theaterId])

  const resetForm = () => {
    setName("")
    setLayout([{ ...emptyRow }])
    setEditingId(null)
    setShowForm(false)
  }

  const editScreen = (screen) => {
    setName(screen.name)
    setLayout(
      screen.seatLayout.map((r) => ({
        ...r,
        seats: r.seats.join(", ")
      }))
    )
    setEditingId(screen._id)
    setError("")
    setShowForm(true)
  }

  const changeRow = (index, field, value) => {
    setLayout((prev) =>
      prev.map((r, i) =>
        i === index ? { ...r, [field]: value } : r
      )
    )
  }

  const saveScreen = async (e) => {
    e.preventDefault()
    setError("")

    const seatLayout = layout.map((r) => ({
      row: r.row.trim(),
      category: r.category,
      seats: r.seats.split(",").map((s) => s.trim()).filter(Boolean)
    }))

    const totalSeats = seatLayout.reduce(
      (sum, r) => sum + r.seats.length, 0
    )

    const payload = {
      theatreId: theaterId,
      name: name.trim(),
      totalSeats,
      seatLayout
    }

    try {
      setSaving(true)

      if (editingId) {
        await updateScreen(editingId, payload)
      } else {
        await createScreen(payload)
      }

      resetForm()
      await fetchScreens()
    } catch (err) {
      setError(err.response?.data?.message || "Failed to save screen")
    } finally {
      setSaving(false)
    }
  }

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
          <h1>Manage Screens</h1>
          <p>Manage screens and seat layouts.</p>
        </div>

        <button
          className="mgmt-primary"
          onClick={() => {
            resetForm()
            setError("")
            setShowForm(true)
          }}
        >
          + Create Screen
        </button>
      </div>

      {error && <p className="mgmt-error">{error}</p>}

      {showForm && (
        <form className="mgmt-panel" onSubmit={saveScreen}>
          <h2>{editingId ? "Edit Screen" : "Create Screen"}</h2>

          <label className="mgmt-field">
            Screen name
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Screen 1"
              required
            />
          </label>

          <h3>Seat Layout</h3>

          {layout.map((r, index) => (
            <div className="layout-row" key={index}>
              <label className="mgmt-field">
                Row
                <input
                  value={r.row}
                  onChange={(e) => changeRow(index, "row", e.target.value)}
                  placeholder="A"
                  required
                />
              </label>

              <label className="mgmt-field">
                Seat numbers
                <input
                  value={r.seats}
                  onChange={(e) => changeRow(index, "seats", e.target.value)}
                  placeholder="A1, A2, A3"
                  required
                />
              </label>

              <label className="mgmt-field">
                Category
                <select
                  value={r.category}
                  onChange={(e) => changeRow(index, "category", e.target.value)}
                >
                  <option value="Regular">Regular</option>
                  <option value="Premium">Premium</option>
                  <option value="VIP">VIP</option>
                </select>
              </label>

              <button
                type="button"
                className="mgmt-outline"
                disabled={layout.length === 1}
                onClick={() =>
                  setLayout(layout.filter((_, i) => i !== index))
                }
              >
                Remove
              </button>
            </div>
          ))}

          <div className="mgmt-actions">
            <button
              type="button"
              className="mgmt-outline"
              onClick={() => setLayout([...layout, { ...emptyRow }])}
            >
              + Add Row
            </button>

            <button
              type="submit"
              className="mgmt-primary"
              disabled={saving}
            >
              {saving ? "Saving..." : "Save Screen"}
            </button>

            <button
              type="button"
              className="mgmt-outline"
              onClick={resetForm}
            >
              Cancel
            </button>
          </div>
        </form>
      )}

      {loading && <p>Loading screens...</p>}

      {!loading && screens.length === 0 && (
        <p>No screens registered yet.</p>
      )}

      <div className="mgmt-list">
        {screens.map((screen) => (
          <div className="mgmt-panel" key={screen._id}>
            <div className="mgmt-item">
              <div>
                <h3>{screen.name}</h3>
                <p>
                  {screen.totalSeats} seats · {screen.seatLayout.length} rows
                </p>
              </div>

              <button
                className="mgmt-outline"
                onClick={() => editScreen(screen)}
              >
                Edit Screen
              </button>
            </div>

            <div className="category-list">
              {[...new Set(screen.seatLayout.map((r) => r.category))]
                .map((category) => (
                  <span className="category-tag" key={category}>
                    {category}
                  </span>
                ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}