
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Save } from "lucide-react";
import { createProfessional } from "../../../api/professional";

function AddProfessional() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    full_name: "",
    email: "",
    phone_number: "",
    location: "",
    password: "",
    designation: "PROFESSIONAL",
    qualification: "",
    specialization: "",
    experience_years: "",
    license_number: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const payload = {
        ...formData,
        experience_years:
          formData.experience_years === ""
            ? null
            : Number(formData.experience_years),
      };

      await createProfessional(payload);
      navigate("/admin/professionals");
    } catch (err) {
      setError(
        err.response?.data?.detail || "Failed to create professional."
      );
    } finally {
      setLoading(false);
    }
  };

  const inputClass =
    "w-full border border-gray-200 rounded-lg px-3 py-2.5 outline-none focus:ring-2 focus:ring-green-700";

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="flex items-center gap-3">
        <button
          onClick={() => navigate("/admin/professionals")}
          className="p-2 rounded-lg hover:bg-gray-100"
        >
          <ArrowLeft size={20} />
        </button>

        <div>
          <h1 className="text-2xl font-bold text-gray-800">
            Add Professional
          </h1>
          <p className="text-sm text-gray-500">
            Enter professional account and profile details.
          </p>
        </div>
      </div>

      {error && (
        <div className="bg-red-50 text-red-700 p-3 rounded-lg">
          {typeof error === "string" ? error : JSON.stringify(error)}
        </div>
      )}

      <form
        onSubmit={handleSubmit}
        className="bg-white rounded-xl border border-gray-100 p-6 space-y-6"
      >
        <section className="space-y-4">
          <h2 className="font-semibold text-gray-800">
            Personal Information
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm mb-1">Full Name *</label>
              <input
                name="full_name"
                value={formData.full_name}
                onChange={handleChange}
                required
                className={inputClass}
              />
            </div>

            <div>
              <label className="block text-sm mb-1">Email *</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                className={inputClass}
              />
            </div>

            <div>
              <label className="block text-sm mb-1">Phone Number</label>
              <input
                name="phone_number"
                value={formData.phone_number}
                onChange={handleChange}
                className={inputClass}
              />
            </div>

            <div>
              <label className="block text-sm mb-1">Location</label>
              <input
                name="location"
                value={formData.location}
                onChange={handleChange}
                className={inputClass}
              />
            </div>

            <div>
              <label className="block text-sm mb-1">Password *</label>
              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                minLength={8}
                maxLength={72}
                required
                className={inputClass}
              />
              <p className="text-xs text-gray-500 mt-1">
                Maximum 72 bytes for bcrypt-compatible passwords.
              </p>
            </div>

            <div>
              <label className="block text-sm mb-1">Designation *</label>
              <select
                name="designation"
                value={formData.designation}
                onChange={handleChange}
                className={inputClass}
              >
                <option value="PROFESSIONAL">Professional</option>
                <option value="DOCTOR">Doctor</option>
              </select>
            </div>
          </div>
        </section>

        <hr className="border-gray-100" />

        <section className="space-y-4">
          <h2 className="font-semibold text-gray-800">
            Professional Information
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm mb-1">Qualification</label>
              <input
                name="qualification"
                value={formData.qualification}
                onChange={handleChange}
                className={inputClass}
              />
            </div>

            <div>
              <label className="block text-sm mb-1">Specialization</label>
              <input
                name="specialization"
                value={formData.specialization}
                onChange={handleChange}
                className={inputClass}
              />
            </div>

            <div>
              <label className="block text-sm mb-1">
                Experience (Years)
              </label>
              <input
                type="number"
                name="experience_years"
                min="0"
                value={formData.experience_years}
                onChange={handleChange}
                className={inputClass}
              />
            </div>

            <div>
              <label className="block text-sm mb-1">License Number</label>
              <input
                name="license_number"
                value={formData.license_number}
                onChange={handleChange}
                className={inputClass}
              />
            </div>
          </div>
        </section>

        <div className="flex justify-end gap-3 border-t border-gray-100 pt-5">
          <button
            type="button"
            onClick={() => navigate("/admin/professionals")}
            className="px-5 py-2.5 rounded-lg border border-gray-200 text-gray-700 hover:bg-gray-50"
          >
            Cancel
          </button>

          <button
            type="submit"
            disabled={loading}
            className="flex items-center gap-2 px-5 py-2.5 rounded-lg bg-green-800 text-white hover:bg-green-900 disabled:opacity-50"
          >
            <Save size={18} />
            {loading ? "Saving..." : "Create Professional"}
          </button>
        </div>
      </form>
    </div>
  );
}

export default AddProfessional;
