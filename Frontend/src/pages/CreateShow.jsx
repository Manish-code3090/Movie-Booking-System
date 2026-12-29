import { useMemo, useState } from "react";

const getId = (value) => value?._id || value;

export default function CreateShow({
  movies = [],
  theatres = [],
  screens = [],
  onCreateShow,
}) {
  const [form, setForm] = useState({
    movieId: "",
    theatreId: "",
    screenId: "",
    startTime: "",
    endTime: "",
    language: "",
    format: "2D",
  });

  const [pricing, setPricing] = useState({});
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const availableScreens = useMemo(
    () =>
      screens.filter((screen) => getId(screen.theatreId) === form.theatreId),
    [screens, form.theatreId],
  );

  const selectedScreen = screens.find((screen) => screen._id === form.screenId);

  const categories = useMemo(() => {
    if (!selectedScreen) return [];

    return [
      ...new Set(
        selectedScreen.seatLayout?.map((row) => row.category).filter(Boolean),
      ),
    ];
  }, [selectedScreen]);

  const totalSeats = selectedScreen?.totalSeats || 0;

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
      ...(name === "theatreId" ? { screenId: "" } : {}),
    }));

    if (name === "screenId") {
      setPricing({});
    }
  };

  const handlePricing = (category, price) => {
    setPricing((prev) => ({
      ...prev,
      [category]: price,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!selectedScreen) {
      setError("Please select a screen.");
      return;
    }

    const start = new Date(form.startTime);
    const end = new Date(form.endTime);

    if (end <= start) {
      setError("End time must be after start time.");
      return;
    }

    if (
      categories.some(
        (category) =>
          pricing[category] === undefined ||
          pricing[category] === "" ||
          Number(pricing[category]) < 0,
      )
    ) {
      setError("Enter a valid price for every seat category.");
      return;
    }

    const payload = {
      ...form,
      startTime: start.toISOString(),
      endTime: end.toISOString(),
      seatPricing: categories.map((category) => ({
        category,
        price: Number(pricing[category]),
      })),
      totalSeats,
      availableSeats: totalSeats,
      status: "active",
    };

    try {
      setLoading(true);
      await onCreateShow(payload);
      setForm({
        movieId: "",
        theatreId: "",
        screenId: "",
        startTime: "",
        endTime: "",
        language: "",
        format: "2D",
      });
      setPricing({});
    } catch (err) {
      setError(err.response?.data?.message || "Unable to create show.");
    } finally {
      setLoading(false);
    }
  };

  const inputClass =
    "w-full rounded-lg border border-[#2a5a63] bg-[#0a1f23] px-3 py-2.5 text-sm text-[#eaf3f1] outline-none placeholder:text-[#9cb8b4] focus:border-[#ffb347] focus:ring-1 focus:ring-[#ffb347]";
  const labelClass = "mb-1.5 block text-sm font-medium text-[#9cb8b4]";

  return (
    <div className="min-h-screen bg-[#0e2a2f] p-4 md:p-8 text-[#eaf3f1]">
      <div className="mx-auto max-w-5xl">
        {/* Header */}
        <div className="mb-8">
          <p className="text-sm font-medium text-[#ffb347]">
            THEATRE MANAGEMENT
          </p>
          <h1 className="mt-1 text-3xl font-bold text-[#eaf3f1]">
            Create New Show
          </h1>
          <p className="mt-2 text-sm text-[#9cb8b4]">
            Schedule a movie screening and configure seat pricing.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Movie and Theatre */}
          <section className="rounded-xl border border-[#2a5a63] bg-[#153940] p-5 md:p-7">
            <h2 className="mb-5 text-lg font-semibold text-[#eaf3f1]">
              Movie & Theatre Details
            </h2>

            <div className="grid gap-5 md:grid-cols-2">
              <div>
                <label className={labelClass}>Select Movie</label>
                <select
                  name="movieId"
                  value={form.movieId}
                  onChange={handleChange}
                  className={inputClass}
                  required
                >
                  <option value="">Choose a movie</option>
                  {movies.map((movie) => (
                    <option key={movie._id} value={movie._id}>
                      {movie.title}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className={labelClass}>Select Theatre</label>
                <select
                  name="theatreId"
                  value={form.theatreId}
                  onChange={handleChange}
                  className={inputClass}
                  required
                >
                  <option value="">Choose a theatre</option>
                  {theatres.map((theatre) => (
                    <option key={theatre._id} value={theatre._id}>
                      {theatre.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className={labelClass}>Select Screen</label>
                <select
                  name="screenId"
                  value={form.screenId}
                  onChange={handleChange}
                  className={inputClass}
                  required
                  disabled={!form.theatreId}
                >
                  <option value="">Choose a screen</option>
                  {availableScreens.map((screen) => (
                    <option key={screen._id} value={screen._id}>
                      {screen.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className={labelClass}>Total Seats</label>
                <input
                  value={totalSeats}
                  readOnly
                  className={`${inputClass} bg-gray-100`}
                />
              </div>
            </div>
          </section>

          {/* Schedule */}
          <section className="rounded-xl border border-[#2a5a63] bg-[#153940] p-5 md:p-7">
            <h2 className="mb-5 text-lg font-semibold text-gray-900">
              02. Schedule & Format
            </h2>

            <div className="grid gap-5 md:grid-cols-2">
              <div>
                <label className={labelClass}>Start Time</label>
                <input
                  type="datetime-local"
                  name="startTime"
                  value={form.startTime}
                  onChange={handleChange}
                  className={inputClass}
                  required
                />
              </div>

              <div>
                <label className={labelClass}>End Time</label>
                <input
                  type="datetime-local"
                  name="endTime"
                  value={form.endTime}
                  onChange={handleChange}
                  className={inputClass}
                  required
                />
              </div>

              <div>
                <label className={labelClass}>Language</label>
                <select
                  name="language"
                  value={form.language}
                  onChange={handleChange}
                  className={inputClass}
                  required
                >
                  <option value="">Select language</option>
                  <option value="Hindi">Hindi</option>
                  <option value="English">English</option>
                  <option value="Tamil">Tamil</option>
                  <option value="Telugu">Telugu</option>
                  <option value="Malayalam">Malayalam</option>
                  <option value="Kannada">Kannada</option>
                </select>
              </div>

              <div>
                <label className={labelClass}>Format</label>
                <select
                  name="format"
                  value={form.format}
                  onChange={handleChange}
                  className={inputClass}
                >
                  <option value="2D">2D</option>
                  <option value="3D">3D</option>
                  <option value="IMAX">IMAX</option>
                  <option value="4DX">4DX</option>
                </select>
              </div>
            </div>
          </section>

          {/* Seat Pricing */}
          <section className="rounded-xl border border-[#2a5a63] bg-[#153940] p-5 md:p-7">
            <div className="mb-5 flex items-center justify-between">
              <div>
                <h2 className="text-lg font-semibold text-[#eaf3f1]">
                  03. Seat Pricing
                </h2>
                <p className="mt-1 text-sm text-[#9cb8b4]">
                  Configure ticket prices for each seat category.
                </p>
              </div>
            </div>

            {!form.screenId ? (
              <div className="rounded-lg border border-[#2a5a63] bg-[#0a1f23] p-6 text-center text-sm text-[#9cb8b4]">
                Select a screen to configure seat pricing.
              </div>
            ) : categories.length === 0 ? (
              <div className="rounded-lg border border-[#ffb347]/30 bg-[#0a1f23] p-4 text-sm text-[#ffb347]">
                No seat categories found in this screen's layout.
              </div>
            ) : (
              <div className="space-y-3">
                {categories.map((category) => (
                  <div
                    key={category}
                    className="flex items-center gap-4 rounded-lg border border-[#2a5a63] bg-[#0a1f23] p-3 transition hover:border-[#ffb347]/50"
                  >
                    <div className="flex-1">
                      <p className="font-medium text-[#eaf3f1]">{category}</p>
                    </div>

                    <div className="w-36">
                      <label className="sr-only">Price for {category}</label>
                      <div className="flex items-center rounded-lg border border-[#2a5a63] bg-[#153940] px-2 focus-within:border-[#ffb347]">
                        <span className="text-[#ffb347]">₹</span>
                        <input
                          type="number"
                          min="0"
                          step="0.01"
                          placeholder="Price"
                          value={pricing[category] ?? ""}
                          onChange={(e) =>
                            handlePricing(category, e.target.value)
                          }
                          className="w-full bg-transparent p-2 text-sm text-[#eaf3f1] outline-none placeholder:text-[#9cb8b4]"
                          required
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {selectedScreen && (
              <div className="mt-5 rounded-lg border border-[#2a5a63] bg-[#0a1f23] p-4">
                <div className="flex justify-between text-sm">
                  <span className="text-[#9cb8b4]">Total screen capacity</span>
                  <span className="font-semibold text-[#ffb347]">
                    {totalSeats} seats
                  </span>
                </div>
                <div className="mt-2 flex justify-between text-sm">
                  <span className="text-[#9cb8b4]">
                    Initial available seats
                  </span>
                  <span className="font-semibold text-[#ffb347]">
                    {totalSeats} seats
                  </span>
                </div>
              </div>
            )}
          </section>

          {/* Error */}
          {error && (
            <div className="rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700">
              {error}
            </div>
          )}

          {/* Submit */}
          <div className="flex justify-end gap-3">
            <button
              type="button"
              onClick={() => {
                setForm({
                  movieId: "",
                  theatreId: "",
                  screenId: "",
                  startTime: "",
                  endTime: "",
                  language: "",
                  format: "2D",
                });
                setPricing({});
                setError("");
              }}
              className="rounded-lg border border-[#2a5a63] bg-[#153940] px-5 py-2.5 text-sm font-medium text-[#eaf3f1] hover:bg-[#1f4a52]"
            >
              Reset
            </button>

            <button
              type="submit"
              disabled={loading || !categories.length}
              className="rounded-lg bg-[#ffb347] px-6 py-2.5 text-sm font-bold text-[#0a1f23] transition hover:bg-[#ffc36b] disabled:cursor-not-allowed disabled:opacity-50"
            >
              {loading ? "Creating..." : "Create Show"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
