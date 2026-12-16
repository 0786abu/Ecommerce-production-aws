/* eslint-disable react/prop-types */
import { useState } from "react";
import { NavLink, Link, useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Boxes,
  ChartNoAxesCombined,
  ChevronLeft,
  ChevronRight,
  CircleHelp,
  ContactRound,
  LayoutDashboard,
  Menu,
  PackagePlus,
  Search,
  ShoppingBag,
  Users,
  X,
} from "lucide-react";

const base = "/admin/dashboard";
const menu = [
  { label: "Dashboard", href: base, icon: LayoutDashboard, end: true },
  { label: "Products", href: `${base}/products`, icon: Boxes },
  { label: "Add product", href: `${base}/addproduct`, icon: PackagePlus },
  { label: "Users", href: `${base}/allusers`, icon: Users },
  { label: "Orders", href: `${base}/allorders`, icon: ShoppingBag },
  { label: "Contacts", href: `${base}/contacts`, icon: ContactRound },
];

const AdminLayout = ({ children, title, subtitle, actions }) => {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  let user;
  try {
    user = JSON.parse(localStorage.getItem("user"));
  } catch {
    user = null;
  }

  return (
    <div className="min-h-screen bg-[#ecefed] p-0 font-['DM_Sans',sans-serif] text-[#202924]">
      {mobileOpen && (
        <button
          type="button"
          aria-label="Close navigation"
          onClick={() => setMobileOpen(false)}
          className="fixed inset-0 z-40 bg-[#17291f]/45 lg:hidden"
        />
      )}
      <div className="mx-auto flex min-h-screen max-w-[1600px] overflow-hidden bg-white shadow-[0_25px_90px_rgba(20,44,30,0.06)] lg:h-screen lg:min-h-0">
        <aside
          className={`fixed inset-y-0 left-0 z-50 flex flex-col border-r border-[#eef1ee] bg-white transition-all duration-300 lg:static lg:z-auto ${mobileOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"} ${collapsed ? "w-[82px]" : "w-[250px]"}`}
        >
          <div className="flex h-20 items-center justify-between px-5">
            <Link
              to={base}
              className="flex min-w-0 items-center gap-2.5"
              onClick={() => setMobileOpen(false)}
            >
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-[#078f5b] text-white shadow-[0_5px_14px_rgba(0,133,79,0.18)]">
                <ChartNoAxesCombined size={22} strokeWidth={2.5} />
              </span>
              {!collapsed && (
                <span className="truncate text-xl font-bold tracking-[-0.05em]">
                  Gadget<span className="text-[#078f5b]">.</span>
                </span>
              )}
            </Link>
            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              aria-label="Close menu"
              className="rounded-lg p-1 text-[#758279] lg:hidden"
            >
              <X size={20} />
            </button>
          </div>
          <nav
            className="flex-1 space-y-7 overflow-y-auto px-3 pb-6 pt-4"
            aria-label="Admin navigation"
          >
            {[menu.slice(0, 3), menu.slice(3)].map((group, groupIndex) => (
              <div key={groupIndex}>
                {!collapsed && (
                  <p className="mb-3 px-3 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#9aa59d]">
                    {groupIndex ? "Management" : "Main menu"}
                  </p>
                )}
                <div className="space-y-1">
                  {group.map(({ label, href, icon: Icon, end }) => {
                    const active = end
                      ? location.pathname === href
                      : location.pathname.startsWith(href) ||
                        (label === "Products" &&
                          location.pathname.includes("/update/")) ||
                        (label === "Orders" &&
                          location.pathname.includes("/orderdetail/"));
                    return (
                      <NavLink
                        key={href}
                        to={href}
                        onClick={() => setMobileOpen(false)}
                        title={collapsed ? label : undefined}
                        aria-label={label}
                        className={`flex h-11 items-center gap-3 rounded-xl px-3 text-sm font-medium transition ${active ? "bg-[#e1f0e8] text-[#087b50]" : "text-[#748079] hover:bg-[#f4f7f4] hover:text-[#294d37]"} ${collapsed ? "justify-center" : ""}`}
                      >
                        <Icon size={19} strokeWidth={1.7} />
                        {!collapsed && <span>{label}</span>}
                      </NavLink>
                    );
                  })}
                </div>
              </div>
            ))}
          </nav>
          <div className="border-t border-[#edf0ed] p-3">
            {!collapsed && (
              <div className="mb-3 rounded-2xl bg-gradient-to-br from-[#079b62] to-[#08744d] p-4 text-white">
                <p className="text-sm font-semibold">Store workspace</p>
                <p className="mt-1 text-xs leading-5 text-white/75">
                  Manage your catalog and orders in one place.
                </p>
              </div>
            )}
            <Link
              to="/"
              className={`flex items-center gap-3 rounded-xl px-3 py-2 text-xs font-medium text-[#7b8a7e] hover:bg-[#f2f6f2] ${collapsed ? "justify-center" : ""}`}
            >
              <CircleHelp size={18} />
              {!collapsed && "View storefront"}
            </Link>
          </div>
        </aside>

        <div className="min-w-0 flex-1 bg-[#ffffff] lg:h-full lg:overflow-y-auto">
          <header className="flex h-20 items-center justify-between gap-4 border-b border-[#eef1ed] bg-white px-5 sm:px-8">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setMobileOpen(true)}
                aria-label="Open menu"
                className="rounded-xl border border-[#edf0ed] p-2 text-[#64746a] lg:hidden"
              >
                <Menu size={20} />
              </button>
              <button
                type="button"
                onClick={() => setCollapsed((value) => !value)}
                aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
                className="hidden rounded-xl border border-[#edf0ed] p-2 text-[#7f8b82] transition hover:bg-[#f3f7f3] lg:grid"
              >
                {collapsed ? (
                  <ChevronRight size={18} />
                ) : (
                  <ChevronLeft size={18} />
                )}
              </button>
              <div className="hidden items-center gap-2 rounded-xl bg-[#f6f8f6] px-4 py-2.5 text-xs text-[#9ba69d] sm:flex">
                <Search size={16} />
                <span>Admin workspace</span>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <span className="hidden text-right sm:block">
                <span className="block text-xs font-semibold text-[#283a2d]">
                  {user?.name || "Administrator"}
                </span>
                <span className="block text-[11px] text-[#9ca9a0]">
                  Store admin
                </span>
              </span>
              {user?.profile ? (
                <img
                  src={user.profile}
                  alt=""
                  className="h-9 w-9 rounded-full object-cover ring-2 ring-[#e6eee7]"
                />
              ) : (
                <span className="grid h-9 w-9 place-items-center rounded-full bg-[#dff0e6] text-sm font-bold text-[#19754d]">
                  {(user?.name || "A").charAt(0)}
                </span>
              )}
            </div>
          </header>
          <motion.main
            key={location.pathname}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25 }}
            className="mx-auto max-w-[1320px] px-4 py-7 sm:px-7 lg:px-9 lg:py-9"
          >
            <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#0a915b]">
                  Gadget / Admin
                </p>
                <h1 className="text-2xl font-bold tracking-[-0.045em] text-[#1f2922] sm:text-[30px]">
                  {title}
                </h1>
                {subtitle && (
                  <p className="mt-1 text-sm text-[#89958b]">{subtitle}</p>
                )}
              </div>
              {actions && (
                <div className="flex flex-wrap items-center gap-2">
                  {actions}
                </div>
              )}
            </div>
            {children}
          </motion.main>
        </div>
      </div>
    </div>
  );
};

export default AdminLayout;
