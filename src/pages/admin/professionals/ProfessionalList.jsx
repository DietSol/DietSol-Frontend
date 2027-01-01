
import { useEffect, useState } from "react";
import { getProfessionals } from "../../../api/professional";
import { Plus, Search, Eye, Pencil, Users,Power,Copy, Check } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { updateProfessionalStatus } from "../../../api/professional";
function ProfessionalList() {
  const [searchTerm, setSearchTerm] = useState("");

  const [professionals, setProfessionals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const [copiedId, setCopiedId] = useState(null);

const handleCopyReferral = async (code, userId) => {
  if (!code) return;

  try {
    await navigator.clipboard.writeText(code);
    setCopiedId(userId);

    setTimeout(() => setCopiedId(null), 2000);
  } catch {
    alert("Unable to copy referral code.");
  }
};

  useEffect(() => {
    const fetchProfessionals = async () => {
      try {
        const data = await getProfessionals();
        setProfessionals(data);
      } catch (err) {
        setError(
          err.response?.data?.detail || "Failed to load professionals."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchProfessionals();
  }, []);
  
  const handleStatusChange = async (professional) => {
    const newStatus = !professional.is_active;

    const confirmed = window.confirm(
      `Are you sure you want to ${
        newStatus ? "activate" : "deactivate"
      } ${professional.full_name}?`
    );

    if (!confirmed) return;

    try {
      await updateProfessionalStatus(professional.user_id, newStatus);

      setProfessionals((prev) =>
        prev.map((item) =>
          item.user_id === professional.user_id
            ? { ...item, is_active: newStatus }
            : item
        )
      );
    } catch (err) {
      alert(
        err.response?.data?.detail || "Failed to update professional status."
      );
    }
  };
  const filteredProfessionals = professionals.filter((professional) =>
    [
      professional.user_id,
      professional.full_name,
      professional.email,
      professional.designation,
      professional.specialization,
    ]
      .join(" ")
      .toLowerCase()
      .includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">
            Professionals
          </h1>
          <p className="text-sm text-gray-500 mt-1">
            Manage doctors and professionals.
          </p>
        </div>

        <button
          onClick={() => navigate("/admin/professionals/add")}
          className="flex items-center justify-center gap-2 bg-green-800 text-white px-4 py-2.5 rounded-lg hover:bg-green-900"
        >
          <Plus size={18} />
          Add Professional
        </button>
      </div>

      {/* Search */}
      <div className="bg-white p-4 rounded-xl border border-gray-100">
        <div className="relative max-w-md">
          <Search
            size={18}
            className="absolute left-3 top-3 text-gray-400"
          />
          <input
            type="text"
            placeholder="Search professionals..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full border border-gray-200 rounded-lg pl-10 pr-4 py-2.5 outline-none focus:ring-2 focus:ring-green-700"
          />
        </div>
      </div>

      {/* Professional Table */}
      <div className="bg-white rounded-xl border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-gray-50 text-gray-600">
              <tr>
                <th className="px-6 py-4">Professional</th>
                <th className="px-6 py-4">Designation</th>
                <th className="px-6 py-4">Specialization</th>
                <th className="px-4 py-3 text-left">Referral Code</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4">Actions</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-100">
              {filteredProfessionals.map((professional) => (
                <tr key={professional.user_id} className="hover:bg-gray-50">
                  <td className="px-6 py-4">
                    <p className="font-medium text-gray-800">
                      {professional.full_name}
                    </p>
                    <p className="text-gray-500 text-xs mt-1">
                      {professional.email}
                    </p>
                  </td>

                  <td className="px-6 py-4 text-gray-600">
                    {professional.designation}
                  </td>

                  <td className="px-6 py-4 text-gray-600">
                    {professional.specialization}
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <span className="font-medium text-gray-700">
                        {professional.referral_code || "-"}
                      </span>

                      {professional.referral_code && (
                        <button
                          type="button"
                          onClick={() =>
                            handleCopyReferral(
                              professional.referral_code,
                              professional.user_id
                            )
                          }
                          title="Copy referral code"
                          className="rounded p-1 text-gray-500 hover:bg-gray-100 hover:text-green-700"
                        >
                          {copiedId === professional.user_id ? (
                            <Check size={16} className="text-green-600" />
                          ) : (
                            <Copy size={16} />
                          )}
                        </button>
                      )}
                    </div>
                  </td>

                  <td className="px-6 py-4">
                    <span
                      className={`px-3 py-1 rounded-full text-xs ${
                        professional.is_active
                          ? "bg-green-100 text-green-700"
                          : "bg-red-100 text-red-700"
                      }`}
                    >
                      {professional.is_active ? "Active" : "Inactive"}
                    </span>
                  </td>

                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3 text-gray-500">
                      <button
                        title="View"
                        onClick={() =>
                          navigate(`/admin/professionals/${professional.user_id}`)
                        }
                        className="hover:text-green-700"
                      >
                        <Eye size={18} />
                      </button>
                      <button
                        title="Edit"
                        onClick={() =>
                          navigate(`/admin/professionals/${professional.user_id}/edit`)
                        }
                        className="hover:text-blue-700"
                      >
                        <Pencil size={18} />
                      </button>
                      <button
                        title={professional.is_active ? "Deactivate" : "Activate"}
                        onClick={() => handleStatusChange(professional)}
                        className={
                          professional.is_active
                            ? "text-green-700 hover:text-green-900"
                            : "text-red-600 hover:text-red-800"
                        }
                      >
                        
                        <Power size={18} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}

              {filteredProfessionals.length === 0 && (
                <tr>
                  <td colSpan="5" className="text-center py-10 text-gray-500">
                    No professionals found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default ProfessionalList;