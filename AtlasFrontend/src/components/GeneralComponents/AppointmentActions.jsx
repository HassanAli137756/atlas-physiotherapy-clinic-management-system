import { MoreVertical, Pencil, Clock3, CalendarPlus, CalendarRange, Trash2 } from "lucide-react";
import React, { useState, useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { useNavigate } from "react-router-dom";

function AppointmentActions({
  menus=null,
  showPackageLink = true,
  showReBookingLink = true,
  showEditDetailsLink = true,
  showEditTimesLink = true,
  showDeleteLink = true,
  path = "",
  appointmentDetails = {},
}) {
  const [isOpen, setIsOpen] = useState(false);
  const [menuStyle, setMenuStyle] = useState({});
  const buttonRef = useRef(null);
  const menuRef = useRef(null);
  const navigate = useNavigate();

  // Dynamic position calculation (Taake screen ya card se bahar na kate)
  const updatePosition = () => {
    if (!buttonRef.current) return;
    const rect = buttonRef.current.getBoundingClientRect();
    const menuWidth = 192; // w-48 = 12rem = 192px
    const estimatedHeight = 230; // Approx max height of dropdown

    const spaceBelow = window.innerHeight - rect.bottom;
    const openUpwards = spaceBelow < estimatedHeight && rect.top > estimatedHeight;

    // Horizontal alignment (Mobile par screen se bahar na jaye)
    let leftPos = rect.right - menuWidth;
    if (leftPos < 10) leftPos = 10;

    setMenuStyle({
      position: "fixed",
      top: openUpwards ? "auto" : `${rect.bottom + 6}px`,
      bottom: openUpwards ? `${window.innerHeight - rect.top + 6}px` : "auto",
      left: `${leftPos}px`,
      width: `${menuWidth}px`,
      maxHeight: "80vh",
      overflowY: "auto",
      zIndex: 9999,
    });
  };

  const toggleMenu = (e) => {
    e.stopPropagation();
    if (!isOpen) {
      updatePosition();
    }
    setIsOpen((prev) => !prev);
  };

  useEffect(() => {
    function handleClickOutside(event) {
      if (
        menuRef.current &&
        !menuRef.current.contains(event.target) &&
        buttonRef.current &&
        !buttonRef.current.contains(event.target)
      ) {
        setIsOpen(false);
      }
    }

    function handleScrollOrResize() {
      if (isOpen) {
        setIsOpen(false); // Scroll karne par menu close ho jaye taake floating na lage
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    window.addEventListener("scroll", handleScrollOrResize, true);
    window.addEventListener("resize", handleScrollOrResize);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      window.removeEventListener("scroll", handleScrollOrResize, true);
      window.removeEventListener("resize", handleScrollOrResize);
    };
  }, [isOpen]);

  const handleAction = (route, state) => {
    setIsOpen(false);
    navigate(route, { state });
  };

  // Menu items ko array mein rakha hai taake dividers clean rahein
  const menuItems = menus?.filter(Boolean) || [
    showReBookingLink && {
      label: "Book Appointment",
      icon: <CalendarPlus size={17} />,
      onClick: () => handleAction("/book-appointment", { ...appointmentDetails }),
    },
    showPackageLink && {
      label: "Create Package",
      icon: <CalendarRange size={17} />,
      onClick: () => handleAction("/book-package", { packageDetails: appointmentDetails }),
    },
    showEditDetailsLink && {
      label: "Edit Details",
      icon: <Pencil size={17} />,
      onClick: () => handleAction("/update-appointment", { appointmentDetails }),
    },
    showEditTimesLink && {
      label: "Edit Times",
      icon: <Clock3 size={17} />,
      onClick: () =>
        handleAction("/update-appointment", { appointmentDetails, isForTimeUpdation: true }),
    },
    showDeleteLink && {
      label: "Delete Appointment",
      icon: <Trash2 size={17} />,
      isDanger: true,
      onClick: () => handleAction("/delete-appointment", { appointmentDetails, path }),
    },
  ].filter(Boolean);

  if (menuItems.length === 0) return null;

  return (
    <div className="relative inline-block">
      {/* Three Dots Button */}
      <button
        ref={buttonRef}
        type="button"
        onClick={toggleMenu}
        className="p-2 rounded-lg text-gray-500 hover:bg-emerald-50 hover:text-emerald-700 transition-colors focus:outline-none"
        aria-label="Appointment actions"
        aria-expanded={isOpen}
      >
        <MoreVertical size={21} />
      </button>

      {/* Portal Dropdown Menu */}
      {isOpen &&
        createPortal(
          <div
            ref={menuRef}
            style={menuStyle}
            onClick={(e) => e.stopPropagation()}
            className="bg-white border border-gray-100 rounded-xl shadow-xl divide-y divide-gray-100 animate-fadeIn"
          >
            {menuItems.map((item, index) => (
              <button
                key={index}
                type="button"
                onClick={item.onClick}
                className={`flex items-center gap-3 w-full px-4 py-3 text-sm text-left transition-colors ${
                  item.isDanger
                    ? "text-red-600 hover:bg-red-50"
                    : "text-gray-700 hover:bg-emerald-50 hover:text-emerald-700"
                }`}
              >
                {item.icon}
                <span className="truncate">{item.label}</span>
              </button>
            ))}
          </div>,
          document.body
        )}
    </div>
  );
}

export { AppointmentActions };
