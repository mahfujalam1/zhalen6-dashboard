import { useState, useEffect } from "react";
import {
  Home,          // Dashboard
  ListOrdered,   // Order Management
  Users,         // Seller Management
  User,          // User Management
  LayoutGrid,    // Category Manage
  BadgePercent,  // Promote Request
  Settings,
  ChevronRight,
  LogOut,
  Menu,
  X,
  ChevronDown,
} from "lucide-react";
import { NavLink, useNavigate, useLocation } from "react-router-dom";
import { toast } from "sonner";
import { useDispatch } from "react-redux";
import { logoutUser } from "../../../redux/features/auth/authSlice";

const navItems = [
  { label: "Dashboard", to: "/", icon: Home },
  { label: "Order Management", to: "/order-management", icon: ListOrdered },
  { label: "Seller Management", to: "/seller-management", icon: Users },
  { label: "Users Management", to: "/users-management", icon: User },
  { label: "Promote Request", to: "/promote-request", icon: BadgePercent },
  { label: "Category Manage", to: "/category-manage", icon: LayoutGrid },
  { label: "Create User", to: "/users", icon: Users },
];

const settingsSubRoutes = [
  { label: "Profile", to: "/settings/profile" },
  { label: "Terms & Condition", to: "/settings/terms-conditions" },
  { label: "Privacy Policy", to: "/settings/privacy-policy" },
];

export default function Sidebar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);

  const navigate = useNavigate();
  const dispatch = useDispatch();
  const location = useLocation();

  // check if current route is under /settings
  const isSettingsRoute = location.pathname.startsWith("/settings");

  // auto open settings dropdown when inside settings route
  useEffect(() => {
    if (isSettingsRoute) {
      setSettingsOpen(true);
    }
  }, [isSettingsRoute]);

  const handleLogout = () => {
    toast.success("User Logged Out!");
    navigate("/auth");
  };

  return (
    <>
      {/* Mobile Hamburger */}
      <button
        onClick={() => setMobileOpen(true)}
        className="fixed left-4 top-4 z-50 rounded-lg border bg-white p-2 shadow lg:hidden"
      >
        <Menu className="h-5 w-5" />
      </button>

      {/* Mobile Overlay */}
      <div
        onClick={() => setMobileOpen(false)}
        className={`fixed inset-0 z-40 bg-black/30 lg:hidden ${
          mobileOpen ? "block" : "hidden"
        }`}
      />

      {/* Sidebar */}
      <aside
        className={`fixed left-0 top-0 z-50 h-full w-72 border-r bg-white shadow-sm transition-transform duration-300
        ${mobileOpen ? "translate-x-0" : "-translate-x-full"} lg:translate-x-0`}
      >
        {/* Header */}
        <div className="flex items-center px-4 py-4">
          <button
            onClick={() => setMobileOpen(false)}
            className="ml-auto rounded-lg p-2 hover:bg-gray-100 lg:hidden"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex h-[calc(100%-80px)] flex-col justify-between overflow-y-auto px-3 py-4">
          <ul className="space-y-2">
            {navItems.map((item) => {
              const Icon = item.icon;

              return (
                <li key={item.to}>
                  <NavLink
                    to={item.to}
                    end={item.to === "/"}
                    onClick={() => setMobileOpen(false)}
                    className={({ isActive }) =>
                      `flex items-center gap-3 rounded-r-xl px-3 py-3 transition
                        ${
                          isActive
                            ? "bg-color text-white"
                            : "text-gray-700 bg-[#efe8f8] duration-300 transition-all hover:bg-[linear-gradient(147deg,rgba(122,41,214,1)_0%,rgba(221,100,237,1)_100%)] hover:text-white"
                        }`
                    }
                  >
                    <Icon className="h-5 w-5" />
                    <span>{item.label}</span>
                  </NavLink>
                </li>
              );
            })}

            {/* Settings Dropdown */}
            <li>
              <button
                onClick={() => setSettingsOpen((prev) => !prev)}
                className={`flex w-full items-center gap-3 rounded-r-xl px-3 py-3 transition
                  ${
                    isSettingsRoute
                      ? "bg-color text-white"
                      : " text-gray-700 bg-[#efe8f8] hover:bg-[linear-gradient(147deg,rgba(122,41,214,1)_0%,rgba(221,100,237,1)_100%)] hover:text-white duration-300 transition-all"
                  }`}
              >
                <Settings className="h-5 w-5" />
                <span>Settings</span>
                {settingsOpen ? (
                  <ChevronDown className="ml-auto h-4 w-4" />
                ) : (
                  <ChevronRight className="ml-auto h-4 w-4" />
                )}
              </button>

              {settingsOpen && (
                <ul className="ml-8 mt-2 space-y-1 border-l pl-3 text-sm">
                  {settingsSubRoutes.map((sub) => (
                    <li key={sub.to}>
                      <NavLink
                        to={sub.to}
                        onClick={() => setMobileOpen(false)}
                        className={({ isActive }) =>
                          `block rounded-md px-3 py-2 transition
                          ${
                            isActive
                              ? "bg-color text-white"
                              : "text-gray-700 bg-[#efe8f8] duration-300 transition-all hover:bg-[linear-gradient(147deg,rgba(122,41,214,1)_0%,rgba(221,100,237,1)_100%)] hover:text-white"
                          }`
                        }
                      >
                        {sub.label}
                      </NavLink>
                    </li>
                  ))}
                </ul>
              )}
            </li>
          </ul>

          {/* Logout */}
          <div className="mt-4 border-t pt-4">
            <button
              onClick={handleLogout}
              className="flex w-full items-center gap-3 rounded-xl px-3 py-2 text-gray-700 hover:bg-gray-100"
            >
              <LogOut className="h-5 w-5" />
              <span>Log Out</span>
            </button>
          </div>
        </nav>
      </aside>
    </>
  );
}
