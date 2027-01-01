
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, UserRound } from "lucide-react";
import { getProfessionalById } from "../../../api/professional";

function ProfessionalDetails() {
  const { userId } = useParams();
  const navigate = useNavigate();

  const [professional, setProfessional] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchDetails = async () => {
      try {
        const data = await getProfessionalById(userId);
        setProfessional(data);
      } catch (err) {
        setError(
          err.response?.data?.detail || "Failed to load professional details."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchDetails();
  }, [userId]);

  const Detail = ({ label, value }) => (
    <div>
      <p className="text-sm text-gray-500">{label}</p>
      <p className="font-medium text-gray-800 mt-1">
        {value ?? "Not provided"}
      </p>
    </div>
  );

  if (loading) {
    return <p className="text-gray-500">Loading details...</p>;
  }

  if (error) {
    return <p className="text-red-600">{error}</p>;
  }

  if (!professional) return null;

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
            Professional Details
          </h1>
          <p className="text-sm text-gray-500">
            View professional account information.
          </p>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-gray-100 p-6">
        <div className="flex items-center gap-4 border-b pb-5 mb-6">
          <div className="bg-green-100 text-green-800 p-4 rounded-full">
            <UserRound size={28} />
          </div>

          <div>
            <h2 className="text-xl font-semibold text-gray-800">
              {professional.full_name}
            </h2>
            <p className="text-sm text-gray-500">
              {professional.designation}
            </p>
            <span
              className={`inline-block mt-2 px-3 py-1 rounded-full text-xs ${
                professional.is_active
                  ? "bg-green-100 text-green-700"
                  : "bg-red-100 text-red-700"
              }`}
            >
              {professional.is_active ? "Active" : "Inactive"}
            </span>
          </div>
        </div>

        <h3 className="font-semibold text-gray-800 mb-4">
          Personal Information
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <Detail label="Full Name" value={professional.full_name} />
          <Detail label="Email" value={professional.email} />
          <Detail label="Phone Number" value={professional.phone_number} />
          <Detail label="Location" value={professional.location} />
        </div>

        <h3 className="font-semibold text-gray-800 mb-4">
          Professional Information
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Detail label="Designation" value={professional.designation} />
          <Detail label="Qualification" value={professional.qualification} />
          <Detail label="Specialization" value={professional.specialization} />
          <Detail
            label="Experience"
            value={
              professional.experience_years != null
                ? `${professional.experience_years} years`
                : null
            }
          />
          <Detail label="License Number" value={professional.license_number} />
        </div>
      </div>
    </div>
  );
}

export default ProfessionalDetails;
