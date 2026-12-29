import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getMyTheatres } from "../api/theater.api.js";
import '../styles/ownerDashboard.css';

export default function OwnerDashboard() {
  const [theaters, setTheaters] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const navigate = useNavigate();

  useEffect(() => {
    const fetchTheaters = async () => {
      try {
        const theaters = await getMyTheatres();
        setTheaters(theaters);
      } catch (err) {
        setError("Failed to fetch theatres");
      } finally {
        setLoading(false);
      }
    };

    fetchTheaters();
  }, []);

  return (
    <div className="dashboard">
      <h1>Theatre owner dashboard</h1>

      <div className="theater-header">
        <h2>My Theatres</h2>

        <button
          className="request-btn"
          onClick={() => navigate("/owner/create")}
        >
          + Request New Theatre
        </button>
      </div>

      {loading && <p>Loading theatres...</p>}

      {error && <p className="error">{error}</p>}

      {!loading && !error && theaters?.length === 0 && (
        <p>You haven't registered any theatres yet.</p>
      )}

      <div className="theater-list">
        {theaters?.map((theater) => (
          <div className="theater-row" key={theater._id}>
            <div className="theater-info">
              <h3>{theater.name}</h3>
              <p>{theater.address}</p>
            </div>

            <button
              className="manage-btn"
              onClick={() =>
                navigate(`/owner/${theater._id}`)
              }
            >
              Manage Theatre
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}