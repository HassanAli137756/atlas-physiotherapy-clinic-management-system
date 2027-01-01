
import React, { useEffect, useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import {
  Menu,
  X,
  Activity,
} from "lucide-react";
import { useSelector } from "react-redux";
import { Logout } from "../authServices/Logout";

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [navLinks, setNavLinks] = useState([]);

  const navigate = useNavigate();

  const userInfo = useSelector(
    (state) => state.userReducer.userInfo
  );

  const linkClass = ({ isActive }) =>
    `block whitespace-nowrap rounded-lg px-2.5 py-2 text-sm font-medium transition ${
      isActive
        ? "bg-emerald-50 text-emerald-700"
        : "text-gray-600 hover:bg-gray-50 hover:text-emerald-700"
    }`;

  useEffect(() => {
    const role = userInfo?.userData?.role;

    if (userInfo?.userData && userInfo?.isAuthorized) {
      let links = [];

      if (role === "patient") {
        links = [
          { label: "Home", to: "/patient-home" },
          { label: "Appointments", to: "/patient-appointment" },
          { label: "Payments", to: "/patient-payments" },
          { label: "History", to: "/patient-history" },
        ];

        navigate("/patient-home");
      } 
      else if (role === "doctor") {
        links = [
          { label: "Home", to: "/doctor-home" },
          { label: "Appointments", to: "/doctor-appointment" },
          { label: "Payments", to: "/doctor-payment" },
        ];

        navigate("/update-existing-time");
      } 
      else if (role === "receptionist") {
        links = [
          { label: "Home", to: "/receptionist-home" },
          { label: "Appointments", to: "/receptionist-appointment" },
        ];

        navigate("/receptionist-home");
      }

      links = [
        ...links,
        { label: "Payment", to: "/payment-searcher" },
        { label: "Searcher", to: "/appointment-searcher" },
        { label: "Packages", to: "/package-searcher" },
        { label: "Settings", to: "/settings" },
      ];

      if (role !== "patient") {
        links.push({
          label: "Actions",
          to: "/quick-actions",
        });
      }

      setNavLinks(links);
    } 
    else if (
      !userInfo?.userData?._id &&
      !userInfo?.isAuthorized
    ) {
      setNavLinks([
        { label: "Login", to: "/login" },
        { label: "Register", to: "/register" },
      ]);

      if (!userInfo?.isLoadingUser) {
        navigate("/login");
      }
    }
  }, [userInfo, navigate]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="sticky top-0 z-100 w-full border-b border-gray-200/80 bg-white/95 backdrop-blur-md">

      <div className="mx-auto flex w-full max-w-[1600px] flex-wrap items-center justify-between gap-x-3 gap-y-2 px-4 py-3 sm:px-6 lg:px-8">

        {/* Logo */}
        <Link
          to={
            userInfo?.userData?.role
              ? `/${userInfo.userData.role}-home`
              : "/login"
          }
          onClick={closeMenu}
          className="order-1 flex min-w-0 shrink-0 items-center gap-2.5"
        >
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-600 text-white shadow-sm">
            <Activity size={23} strokeWidth={2.2} />
          </div>

          <div className="min-w-0">
            <h1 className="truncate text-base font-bold tracking-tight text-gray-900 sm:text-lg">
              Atlas Physiotherapy
            </h1>

            <p className="hidden text-[10px] font-medium tracking-wider text-emerald-700 min-[380px]:block">
              CLINIC MANAGEMENT
            </p>
          </div>
        </Link>

        {/* Desktop Logout */}
        <div className="order-2 hidden shrink-0 items-center md:flex 2xl:order-3">
          {userInfo?.userData?._id ? (
            <Logout />
          ) : (
            <Link
              to="/login"
              className="rounded-xl bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-700"
            >
              Login
            </Link>
          )}
        </div>

        {/* Navigation - Tablet and Desktop */}
        <nav className="order-3 hidden w-full flex-wrap items-center justify-center gap-1 border-t border-gray-100 pt-2 md:flex 2xl:order-2 2xl:w-auto 2xl:flex-1 2xl:border-0 2xl:pt-0">
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === "/"}
              className={linkClass}
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        {/* Mobile Menu Button - Phones Only */}
        <button
          type="button"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((prev) => !prev)}
          className="order-2 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-gray-200 text-gray-700 transition hover:border-emerald-200 hover:bg-emerald-50 hover:text-emerald-700 md:hidden"
        >
          {menuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
      </div>

      {/* Mobile Navigation - Phones Only */}
      {menuOpen && (
        <div className="max-h-[calc(100vh-72px)] overflow-y-auto border-t border-gray-100 bg-white px-4 pb-5 pt-3 shadow-lg sm:px-6 md:hidden">

          <nav className="flex flex-col gap-1">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === "/"}
                onClick={closeMenu}
                className={linkClass}
              >
                {link.label}
              </NavLink>
            ))}

            <div className="mt-3 border-t border-gray-100 pt-3">
              {userInfo?.userData?._id ? (
                <Logout />
              ) : (
                <Link
                  to="/login"
                  onClick={closeMenu}
                  className="inline-flex w-full justify-center rounded-xl bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-700"
                >
                  Login
                </Link>
              )}
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};

export { Header };
