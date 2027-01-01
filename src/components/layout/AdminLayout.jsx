import { useState } from "react";
import { NavLink, Outlet, useNavigate } from "react-router-dom";
import {
  LayoutDashboard, Users, Stethoscope, ClipboardList,
  ShoppingBag, UserRound, Settings, LogOut, Leaf,
  Menu, X
} from "lucide-react";

const menuItems = [
  { name: "Dashboard", path: "/admin/dashboard", icon: LayoutDashboard },
  { name: "Clients", path: "/admin/clients", icon: Users },
  { name: "Professionals", path: "/admin/professionals", icon: Stethoscope },
  { name: "Plans", path: "/admin/plans", icon: ClipboardList },
  { name: "Orders", path: "/admin/orders", icon: ShoppingBag },
  { name: "Staff", path: "/admin/staff", icon: UserRound },
];

function AdminLayout() {
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const handleLogout = () => {
    sessionStorage.removeItem("access_token");
    navigate("/login");
  };

  return (
    <div className="min-h-screen bg-[#F4F7F5]">

      {/* Mobile header */}
      <header className="lg:hidden flex items-center justify-between bg-[#0B3026] text-white p-4">
        <div className="flex items-center gap-2">
          <Leaf size={23} />
          <h1 className="text-xl font-bold">DietSol</h1>
        </div>

        <button onClick={() => setSidebarOpen(!sidebarOpen)}>
          {sidebarOpen ? <X size={25} /> : <Menu size={25} />}
        </button>
      </header>

      {/* Mobile overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/40 z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside className="fixed inset-y-0 left-0 z-50 w-64 bg-green-950 text-white flex flex-col">
      {/* <aside
        className={`fixed top-0 left-0 z-50 h-screen w-64 bg-[#0B3026] text-white flex flex-col p-4 transition-transform duration-300
        ${sidebarOpen ? "translate-x-0" : "-translate-x-full"}
        lg:translate-x-0`}
      > */}

        <div className="flex items-center justify-between px-3 py-4 mb-6">
          <div className="flex items-center gap-3">
            <div className="bg-[#315D50] p-2 rounded-lg">
              <Leaf size={23} />
            </div>
            <h1 className="text-2xl font-bold">DietSol</h1>
          </div>

          <button
            className="lg:hidden"
            onClick={() => setSidebarOpen(false)}
          >
            <X size={22} />
          </button>
        </div>

        <nav className="flex-1 space-y-2">
          {menuItems.map((item) => {
            const Icon = item.icon;

            return (
              <NavLink
                key={item.name}
                to={item.path}
                onClick={() => setSidebarOpen(false)}
                className={({ isActive }) =>
                  `flex items-center gap-4 px-4 py-3 rounded-lg font-medium transition ${
                    isActive
                      ? "bg-[#D0F5E2] text-[#0B3026]"
                      : "text-gray-200 hover:bg-[#19483A]"
                  }`
                }
              >
                <Icon size={20} />
                {item.name}
              </NavLink>
            );
          })}
        </nav>

        <div className="border-t border-[#426357] pt-5 mt-5">
          <button className="flex items-center gap-4 px-4 py-3 w-full hover:bg-[#19483A] rounded-lg">
            <Settings size={20} />
            Settings
          </button>

          <div className="flex items-center gap-3 px-2 py-5">
            <div className="bg-[#D0F5E2] text-[#0B3026] rounded-full w-10 h-10 flex items-center justify-center font-bold">
              A
            </div>
            <div>
              <p className="font-semibold text-sm">Admin</p>
              <p className="text-xs text-gray-300">Administrator</p>
            </div>
          </div>

          <button
            onClick={handleLogout}
            className="flex items-center justify-center gap-3 w-full bg-[#D0F5E2] text-[#0B3026] py-3 rounded-full font-semibold hover:bg-white"
          >
            <LogOut size={18} />
            Logout
          </button>
        </div>
      </aside>

      {/* Main content */}
      <main className="min-h-screen lg:ml-64 p-4 sm:p-6 lg:p-8">
        <Outlet />
      </main>

    </div>
  );
}

export default AdminLayout;