import React, { useEffect, useState } from "react";
import api from "../api/axios";
import toast, { Toaster } from "react-hot-toast";

const MedicineDashboard = () => {
  const [medicines, setMedicines] = useState([]);
  const [form, setForm] = useState({
    name: "",
    dosage: "",
    frequency: "",
    startDate: "",
    endDate: "",
    lifelong: false,
    times: [], // ✅ changed from single time to array
  });
  const [deletedMedicines, setDeletedMedicines] = useState([]);

  // Fetch all medicines
  const fetchMedicines = async () => {
    try {
      const res = await api.get("/medicine");
      setMedicines(res.data);
    } catch {
      toast.error("Failed to fetch medicines");
    }
  };

  useEffect(() => {
    fetchMedicines();
  }, []);

  // Handle add medicine
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await api.post("/medicine/add", form);
      toast.success("Medicine added successfully!");
      setForm({
        name: "",
        dosage: "",
        frequency: "",
        startDate: "",
        endDate: "",
        lifelong: false,
        times: [], // ✅ reset times array too
      });
      fetchMedicines();
    } catch {
      toast.error("Failed to add medicine");
    }
  };

 // ✅ Handle marking a specific time as taken (instant UI update)
// ✅ Handle marking a specific time as taken (instant UI + backend sync)
const handleMarkTimeTaken = async (id, time) => {
  try {
    // 1️⃣ Instantly update the local UI
    setMedicines((prev) =>
      prev.map((med) => {
        if (med._id === id) {
          const updatedStatus = med.takenStatus.map((dose) =>
            dose.time === time ? { ...dose, taken: !dose.taken } : dose
          );
          return { ...med, takenStatus: updatedStatus };
        }
        return med;
      })
    );

    // 2️⃣ Update backend
    const res = await api.patch(`/medicine/mark/${id}/${time}`);

    // 3️⃣ Sync with backend response (ensure no mismatch)
    setMedicines((prev) =>
      prev.map((m) => (m._id === id ? res.data.medicine : m))
    );

    toast.success(`Marked ${time} as ${res.data.medicine.takenStatus.find(t => t.time === time)?.taken ? "taken" : "not taken"}!`);
  } catch (error) {
    console.error("Toggle error:", error);
    toast.error("Failed to update dose status");
  }
};


  // ✅ Handle marking a specific time as taken



  // Handle delete
  const handleDelete = async (id) => {
    try {
      const deleted = medicines.find((m) => m._id === id);
      await api.delete(`/medicine/${id}`);
      toast.success("Medicine deleted");
      setDeletedMedicines((prev) => [...prev, { ...deleted, deletedAt: Date.now() }]);
      fetchMedicines();
    } catch {
      toast.error("Delete failed");
    }
  };

  // ✅ Undo delete (fully working)
  const undoDelete = async (med) => {
    try {
      const { _id, __v, lastTakenDate, deletedAt, ...restoredMed } = med;
      delete restoredMed.userId;
      await api.post("/medicine/add", restoredMed);
      toast.success("Medicine restored!");
      setDeletedMedicines((prev) => prev.filter((m) => m._id !== med._id));
      fetchMedicines();
    } catch (error) {
      console.error("Undo failed:", error);
      toast.error("Undo failed — please try again");
    }
  };

  return (
    <div className="p-8 bg-pink-50 min-h-screen">
      <Toaster position="top-center" />
      <h1 className="text-4xl font-bold text-center text-pink-600 mb-8">
        Your Medicines
      </h1>

      {/* Add Medicine Form */}
      <form
        onSubmit={handleSubmit}
        className="bg-white shadow-md rounded-2xl p-6 max-w-3xl mx-auto mb-10"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <input
            type="text"
            placeholder="Medicine Name"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            required
            className="border p-3 rounded-lg"
          />
          <input
            type="text"
            placeholder="Dosage"
            value={form.dosage}
            onChange={(e) => setForm({ ...form, dosage: e.target.value })}
            required
            className="border p-3 rounded-lg"
          />
          <input
            type="text"
            placeholder="Frequency (e.g., Twice a day)"
            value={form.frequency}
            onChange={(e) => setForm({ ...form, frequency: e.target.value })}
            required
            className="border p-3 rounded-lg"
          />

          {/* ✅ Multiple Time Inputs */}
          <div className="col-span-2">
            <label className="block mb-2 font-medium text-gray-700">Dose Times:</label>

            {form.times?.map((t, index) => (
              <div key={index} className="flex items-center gap-3 mb-2">
                <input
                  type="time"
                  value={t}
                  onChange={(e) => {
                    const newTimes = [...form.times];
                    newTimes[index] = e.target.value;
                    setForm({ ...form, times: newTimes });
                  }}
                  required
                  className="border p-3 rounded-lg flex-1"
                />
                <button
                  type="button"
                  onClick={() =>
                    setForm({
                      ...form,
                      times: form.times.filter((_, i) => i !== index),
                    })
                  }
                  className="text-red-500 hover:text-red-700 text-sm font-semibold"
                >
                  ✖
                </button>
              </div>
            ))}

            <button
              type="button"
              onClick={() =>
                setForm({ ...form, times: [...(form.times || []), ""] })
              }
              className="bg-pink-500 hover:bg-pink-600 text-white px-3 py-1 rounded-lg text-sm"
            >
              ➕ Add Time
            </button>
          </div>

          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={form.lifelong}
              onChange={(e) =>
                setForm({ ...form, lifelong: e.target.checked })
              }
            />
            Lifelong Medicine
          </label>

          {!form.lifelong && (
            <>
              <input
                type="date"
                value={form.startDate}
                onChange={(e) =>
                  setForm({ ...form, startDate: e.target.value })
                }
                required
                className="border p-3 rounded-lg"
              />
              <input
                type="date"
                value={form.endDate}
                onChange={(e) => setForm({ ...form, endDate: e.target.value })}
                required
                className="border p-3 rounded-lg"
              />
            </>
          )}
        </div>

        <button
          type="submit"
          className="bg-pink-500 hover:bg-pink-600 text-white px-6 py-2 rounded-lg mt-4"
        >
          Add Medicine
        </button>
      </form>

      {/* List of Medicines */}
      <div className="max-w-4xl mx-auto grid gap-4">
        {medicines.map((med) => (
          <div
            key={med._id}
            className="p-4 bg-white shadow rounded-xl flex justify-between items-center"
          >
            <div>
              <h3 className="font-semibold text-lg text-pink-700">{med.name}</h3>
              <p className="text-gray-600">
                {med.dosage} — {med.frequency}
              </p>
              <p className="text-sm text-gray-500">
                {med.lifelong
                  ? "Lifelong"
                  : `${new Date(med.startDate).toLocaleDateString()} → ${new Date(
                      med.endDate
                    ).toLocaleDateString()}`}
              </p>
            </div>

            {/* ✅ New section: checkbox + times + delete */}
            <div className="flex items-center gap-4">
              <div className="flex flex-col gap-2">
  {med.times?.map((time) => {
    const dose = med.takenStatus?.find((t) => t.time === time);
    const taken = dose ? dose.taken : false;

    return (
      <label key={time} className="flex items-center gap-2">
        <input
          type="checkbox"
          checked={taken}
          onChange={() => handleMarkTimeTaken(med._id, time)}
        />
        <span className="text-sm text-gray-700">{time}</span>
      </label>
    );
  })}
</div>


              <button
                onClick={() => handleDelete(med._id)}
                className="text-red-500 hover:underline"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Optional Trash Undo */}
      {deletedMedicines.length > 0 && (
        <div className="mt-10 bg-white shadow-md rounded-2xl p-6 max-w-4xl mx-auto">
          <h3 className="text-lg font-semibold mb-4 text-gray-800">
            Recently Deleted (This will be removed upon refreshing)
          </h3>
          {deletedMedicines.map((m) => (
            <div
              key={m._id}
              className="flex justify-between items-center border-b py-2"
            >
              <p>{m.name}</p>
              <button
                onClick={() => undoDelete(m)}
                className="text-pink-500 hover:underline"
              >
                Undo
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MedicineDashboard;




