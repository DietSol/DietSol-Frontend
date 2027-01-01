
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, Save } from "lucide-react";
import {
  getProfessionalById,
  updateProfessional,
} from "../../../api/professional";

function EditProfessional() {
  const { userId } = useParams();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    full_name: "",
    email: "",
    phone_number: "",
    location: "",
    designation: "PROFESSIONAL",
    qualification: "",
    specialization: "",
    experience_years: "",
    license_number: "",
  });

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchProfessional = async () => {
      try {
        const data = await getProfessionalById(userId);

        setFormData({
          full_name: data.full_name || "",
          email: data.email || "",
          phone_number: data.phone_number || "",
          location: data.location || "",
          designation: data.designation || "PROFESSIONAL",
          qualification: data.qualification || "",
          specialization: data.specialization || "",
          experience_years: data.experience_years ?? "",
          license_number: data.license_number || "",
        });
      } catch (err) {
        setError(
          err.response?.data?.detail || "Failed to load professional."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchProfessional();
  }, [userId]);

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
    setSaving(true);

    try {
      const payload = {
        ...formData,
        experience_years:
          formData.experience_years === ""
            ? null
            : Number(formData.experience_years),
      };

      await updateProfessional(userId, payload);
      navigate("/admin/professionals");
    } catch (err) {
      setError(
        err.response?.data?.detail || "Failed to update professional."
      );
    } finally {
      setSaving(false);
    }
  };

  const inputClass =
    "w-full border border-gray-200 rounded-lg px-3 py-2.5 outline-none focus:ring-2 focus:ring-green-700";

  if (loading) {
    return <p className="text-gray-500">Loading professional details...</p>;
  }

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
            Edit Professional
          </h1>
          <p className="text-sm text-gray-500">
            Update professional account information.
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
                minLength={2}
                maxLength={255}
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
                maxLength={20}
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
          </div>
        </section>

        <hr className="border-gray-100" />

        <section className="space-y-4">
          <h2 className="font-semibold text-gray-800">
            Professional Information
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm mb-1">Designation *</label>
              <select
                name="designation"
                value={formData.designation}
                onChange={handleChange}
                required
                className={inputClass}
              >
                <option value="PROFESSIONAL">Professional</option>
                <option value="DOCTOR">Doctor</option>
              </select>
            </div>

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
            disabled={saving}
            className="flex items-center gap-2 px-5 py-2.5 rounded-lg bg-green-800 text-white hover:bg-green-900 disabled:opacity-50"
          >
            <Save size={18} />
            {saving ? "Updating..." : "Update Professional"}
          </button>
        </div>
      </form>
    </div>
  );
}

export default EditProfessional;
