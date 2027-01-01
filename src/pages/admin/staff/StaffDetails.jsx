
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, Pencil } from "lucide-react";
import api from "../../../api/axios";

const StaffDetails = () => {
  const { staffId } = useParams();
  const navigate = useNavigate();

  const [staff, setStaff] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchStaff = async () => {
      try {
        const response = await api.get(`/admin/staff/${staffId}`);
        setStaff(response.data.staff);
      } catch (err) {
        setError(
          err.response?.data?.detail || "Failed to load staff details."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchStaff();
  }, [staffId]);

  if (loading) {
    return <p className="text-gray-500">Loading staff details...</p>;
  }

  if (error || !staff) {
    return <p className="text-red-600">{error || "Staff not found."}</p>;
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <button
            onClick={() => navigate("/admin/staff")}
            className="rounded-lg border border-gray-300 p-2 hover:bg-gray-100"
          >
            <ArrowLeft size={18} />
          </button>

          <div>
            <h1 className="text-2xl font-semibold text-gray-800">
              Staff Details
            </h1>
            <p className="text-sm text-gray-500">
              View staff information and assigned permissions.
            </p>
          </div>
        </div>

        <button
          onClick={() => navigate(`/admin/staff/${staffId}/edit`)}
          className="flex items-center gap-2 rounded-lg bg-green-700 px-4 py-2 text-sm text-white hover:bg-green-800"
        >
          <Pencil size={16} />
          Edit Staff
        </button>
      </div>

      {/* Personal Information */}
      <div className="rounded-xl border border-gray-200 bg-white p-6">
        <h2 className="mb-5 text-lg font-semibold text-gray-800">
          Personal Information
        </h2>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          {[
            ["Full Name", staff.full_name],
            ["Email", staff.email],
            ["Phone Number", staff.phone_number || "-"],
            ["Location", staff.location || "-"],
            ["Role", staff.role],
            ["Status", staff.is_active ? "Active" : "Inactive"],
            [
              "Created At",
              staff.created_at
                ? new Date(staff.created_at).toLocaleString()
                : "-",
            ],
          ].map(([label, value]) => (
            <div key={label}>
              <p className="text-sm text-gray-500">{label}</p>
              <p className="mt-1 font-medium text-gray-800">{value}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Permissions */}
      <div className="rounded-xl border border-gray-200 bg-white p-6">
        <h2 className="mb-5 text-lg font-semibold text-gray-800">
          Assigned Permissions
        </h2>

        {Object.keys(staff.permissions || {}).length === 0 ? (
          <p className="text-sm text-gray-500">
            No permissions assigned.
          </p>
        ) : (
          <div className="space-y-5">
            {Object.entries(staff.permissions).map(([module, actions]) => (
              <div
                key={module}
                className="border-b border-gray-100 pb-4 last:border-0"
              >
                <h3 className="mb-3 font-semibold capitalize text-gray-700">
                  {module}
                </h3>

                <div className="flex flex-wrap gap-3">
                  {Object.entries(actions).map(([action, enabled]) => (
                    <span
                      key={action}
                      className={`rounded-full px-3 py-1 text-xs font-medium ${
                        enabled
                          ? "bg-green-100 text-green-700"
                          : "bg-gray-100 text-gray-500"
                      }`}
                    >
                      {action}: {enabled ? "Allowed" : "Not allowed"}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default StaffDetails;
