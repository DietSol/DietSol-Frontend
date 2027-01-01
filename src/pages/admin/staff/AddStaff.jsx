
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { createStaff } from "../../../api/staff";

const permissionModules = {
  professionals: ["view", "create", "update"],
  subscriptions: ["view", "manage"],
  reports: ["view", "download"],
  dashboard: ["view"],
};

const AddStaff = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    full_name: "",
    email: "",
    password: "",
    phone_number: "",
    location: "",
  });

  const [selectedPermissions, setSelectedPermissions] = useState({});
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handlePermissionChange = (module, action) => {
    setSelectedPermissions((prev) => {
      const updatedActions = { ...prev[module] };

      if (updatedActions[action]) {
        delete updatedActions[action];
      } else {
        updatedActions[action] = true;
      }

      const updated = { ...prev };

      if (Object.keys(updatedActions).length > 0) {
        updated[module] = updatedActions;
      } else {
        delete updated[module];
      }

      return updated;
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      // Send only selected permissions
      const filteredPermissions = {};

      Object.entries(selectedPermissions).forEach(
        ([module, actions]) => {
          const selectedActions = Object.fromEntries(
            Object.entries(actions).filter(
              ([, enabled]) => enabled
            )
          );

          if (Object.keys(selectedActions).length > 0) {
            filteredPermissions[module] = selectedActions;
          }
        }
      );

      await createStaff({
        ...formData,
        permissions: filteredPermissions,
      });

      navigate("/admin/staff");
    } catch (err) {
      setError(
        err.response?.data?.detail || "Failed to create staff member."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={() => navigate("/admin/staff")}
          className="rounded-lg border border-gray-300 p-2 hover:bg-gray-100"
        >
          <ArrowLeft size={18} />
        </button>

        <div>
          <h1 className="text-2xl font-semibold text-gray-800">
            Add Staff
          </h1>
          <p className="text-sm text-gray-500">
            Create a staff account and assign permissions.
          </p>
        </div>
      </div>

      {error && (
        <div className="rounded-lg bg-red-50 p-3 text-sm text-red-600">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Staff Details */}
        <div className="rounded-xl border border-gray-200 bg-white p-6">
          <h2 className="mb-5 text-lg font-semibold text-gray-800">
            Staff Details
          </h2>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            <div>
              <label className="mb-1 block text-sm font-medium text-gray-700">
                Full Name *
              </label>
              <input
                type="text"
                name="full_name"
                value={formData.full_name}
                onChange={handleChange}
                required
                className="w-full rounded-lg border border-gray-300 px-3 py-2 outline-none focus:border-green-600"
              />
            </div>

            <div>
              <label className="mb-1 block text-sm font-medium text-gray-700">
                Email *
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                className="w-full rounded-lg border border-gray-300 px-3 py-2 outline-none focus:border-green-600"
              />
            </div>

            <div>
              <label className="mb-1 block text-sm font-medium text-gray-700">
                Password *
              </label>
              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                minLength={8}
                required
                className="w-full rounded-lg border border-gray-300 px-3 py-2 outline-none focus:border-green-600"
              />
            </div>

            <div>
              <label className="mb-1 block text-sm font-medium text-gray-700">
                Phone Number
              </label>
              <input
                type="text"
                name="phone_number"
                value={formData.phone_number}
                onChange={handleChange}
                className="w-full rounded-lg border border-gray-300 px-3 py-2 outline-none focus:border-green-600"
              />
            </div>

            <div className="md:col-span-2">
              <label className="mb-1 block text-sm font-medium text-gray-700">
                Location
              </label>
              <input
                type="text"
                name="location"
                value={formData.location}
                onChange={handleChange}
                className="w-full rounded-lg border border-gray-300 px-3 py-2 outline-none focus:border-green-600"
              />
            </div>
          </div>
        </div>

        {/* Static Permissions */}
        <div className="rounded-xl border border-gray-200 bg-white p-6">
          <h2 className="mb-2 text-lg font-semibold text-gray-800">
            Permissions
          </h2>
          <p className="mb-5 text-sm text-gray-500">
            Select the actions this staff member can perform.
          </p>

          <div className="space-y-5">
            {Object.entries(permissionModules).map(
              ([module, actions]) => (
                <div
                  key={module}
                  className="border-b border-gray-100 pb-4 last:border-0"
                >
                  <h3 className="mb-3 text-sm font-semibold capitalize text-gray-700">
                    {module}
                  </h3>

                  <div className="flex flex-wrap gap-x-6 gap-y-3">
                    {actions.map((action) => (
                      <label
                        key={action}
                        className="flex cursor-pointer items-center gap-2 text-sm text-gray-600"
                      >
                        <input
                          type="checkbox"
                          checked={
                            selectedPermissions[module]?.[action] || false
                          }
                          onChange={() =>
                            handlePermissionChange(module, action)
                          }
                          className="h-4 w-4 accent-green-700"
                        />
                        <span className="capitalize">{action}</span>
                      </label>
                    ))}
                  </div>
                </div>
              )
            )}
          </div>
        </div>

        {/* Actions */}
        <div className="flex justify-end gap-3">
          <button
            type="button"
            onClick={() => navigate("/admin/staff")}
            className="rounded-lg border border-gray-300 px-5 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50"
          >
            Cancel
          </button>

          <button
            type="submit"
            disabled={loading}
            className="rounded-lg bg-green-700 px-5 py-2 text-sm font-medium text-white hover:bg-green-800 disabled:opacity-60"
          >
            {loading ? "Creating..." : "Create Staff"}
          </button>
        </div>
      </form>
    </div>
  );
};

export default AddStaff;
