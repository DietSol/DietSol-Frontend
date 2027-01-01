
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Plus, Search, Eye, Pencil, Power } from "lucide-react";
import api from "../../../api/axios";
import { updateStaffStatus } from "../../../api/staff";

function StaffList() {
  const navigate = useNavigate();

  const [staff, setStaff] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchStaff = async () => {
      try {
        const response = await api.get("/admin/staff");
        console.log("Staff API response:", response.data);
        setStaff(response.data.staff || []);
      } catch (err) {
        setError(
          err.response?.data?.detail || "Failed to load staff."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchStaff();
  }, []);

  const handleStatusChange = async (member) => {
  const newStatus = !member.is_active;

  try {
    await updateStaffStatus(member.id, newStatus);

    setStaff((prev) =>
      prev.map((item) =>
        item.id === member.id
          ? { ...item, is_active: newStatus }
          : item
      )
    );
  } catch (err) {
    alert(
      err.response?.data?.detail || "Failed to update staff status."
    );
  }
};

  const filteredStaff = staff.filter((member) =>
    [
      member.full_name,
      member.email,
      member.phone_number,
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
          <h1 className="text-2xl font-bold text-gray-800">Staff</h1>
          <p className="text-sm text-gray-500 mt-1">
            Manage staff members and their access.
          </p>
        </div>

        <button
          onClick={() => navigate("/admin/staff/add")}
          className="flex items-center justify-center gap-2 bg-green-800 text-white px-4 py-2.5 rounded-lg hover:bg-green-900"
        >
          <Plus size={18} />
          Add Staff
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
            placeholder="Search staff..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full border border-gray-200 rounded-lg pl-10 pr-4 py-2.5 outline-none focus:ring-2 focus:ring-green-700"
          />
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-xl border border-gray-100 overflow-hidden">
        {loading ? (
          <p className="p-6 text-gray-500">Loading staff...</p>
        ) : error ? (
          <p className="p-6 text-red-600">{error}</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="bg-gray-50 text-gray-600">
                <tr>
                  <th className="px-6 py-4">Staff Member</th>
                  <th className="px-6 py-4">Phone Number</th>
                  <th className="px-6 py-4">Permissions</th>
                  <th className="px-6 py-4">Status</th>
                  <th className="px-6 py-4">Actions</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-gray-100">
                {filteredStaff.map((member) => (
                  <tr key={member.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4">
                      <p className="font-medium text-gray-800">
                        {member.full_name}
                      </p>
                      <p className="text-xs text-gray-500 mt-1">
                        {member.email}
                      </p>
                    </td>

                    <td className="px-6 py-4 text-gray-600">
                      {member.phone_number || "—"}
                    </td>

                    <td className="px-6 py-4 text-gray-600">
                      {member.permissions
                        ? Object.values(member.permissions).reduce(
                            (total, actions) =>
                              total +
                              Object.values(actions).filter(Boolean).length,
                            0
                          )
                        : 0}{" "}
                      permissions
                    </td>

                    <td className="px-6 py-4">
                      <span
                        className={`px-3 py-1 rounded-full text-xs ${
                          member.is_active
                            ? "bg-green-100 text-green-700"
                            : "bg-red-100 text-red-700"
                        }`}
                      >
                        {member.is_active ? "Active" : "Inactive"}
                      </span>
                    </td>

                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3 text-gray-500">
                        <button
                          title="View"
                          onClick={() =>
                            navigate(`/admin/staff/${member.id}`)
                          }
                          className="hover:text-green-700"
                        >
                          <Eye size={18} />
                        </button>

                        <button
                          title="Edit"
                          onClick={() => navigate(`/admin/staff/${member.id}/edit`)}
                          className="hover:text-blue-700"
                        >
                          <Pencil size={18} />
                        </button>

                        <button
                          onClick={() => handleStatusChange(member)}
                          title={member.is_active ? "Deactivate Staff" : "Activate Staff"}
                        >
                          <Power size={18} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}

                {filteredStaff.length === 0 && (
                  <tr>
                    <td
                      colSpan="5"
                      className="text-center py-10 text-gray-500"
                    >
                      No staff members found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

export default StaffList;

