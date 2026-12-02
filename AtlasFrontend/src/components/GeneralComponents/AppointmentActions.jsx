import { MoreVertical, CreditCard, Pencil, Clock3, CalendarPlus, CalendarRange, CalendarX2, Trash2 } from "lucide-react"
import React, { useState, useEffect, useRef } from "react"
import { useNavigate } from "react-router-dom"


function AppointmentActions(
    {
        appointmentDetails = {}
    }) {

    const [isOpen, setIsOpen] = useState(false);
    const menuRef = useRef(null);
    const navigate = useNavigate();

    // Close menu when clicking outside
    useEffect(() => {

        

        function handleClickOutside(event) {
            if (
                menuRef.current &&
                !menuRef.current.contains(event.target)
            ) {
                setIsOpen(false);
            }
        }

        document.addEventListener("mousedown", handleClickOutside);

        return () => {
            document.removeEventListener(
                "mousedown",
                handleClickOutside
            );
        };
    }, []);


    


    return (
        <div ref={menuRef} className="relative inline-block">

            {/* Three Dots Button */}
            <button
                type="button"
                onClick={() => setIsOpen(!isOpen)}
                className="p-2 rounded-lg text-gray-500 hover:bg-emerald-50 hover:text-emerald-700 transition-colors"
                aria-label="Appointment actions"
                aria-expanded={isOpen}
            >
                <MoreVertical size={21} />
            </button>

            {/* Dropdown Menu */}
            {isOpen && (
                <div className="absolute  right-0 top-full mt-2 w-48 bg-white border border-gray-100 rounded-xl shadow-lg z-50 overflow-hidden">

                    <button
                        type="button"
                        onClick={() =>
                        (
                            navigate("/book-appointment",
                                {
                                    state: { ...appointmentDetails }
                                }
                            ),
                            setIsOpen(false)
                        )
                        }
                        className="flex items-center gap-3 w-full px-4 py-3 text-sm text-gray-700 hover:bg-emerald-50 hover:text-emerald-700 transition-colors"
                    >
                        <CalendarPlus size={17} />
                        Book Appointment
                    </button>

                    <div className="h-px bg-gray-100" />

                    <button
                        type="button"
                        onClick={() =>
                        (
                            navigate("/book-package",
                                {
                                    state: { packageDetails: appointmentDetails }
                                }
                            ),
                            setIsOpen(false)
                        )
                        }
                        className="flex items-center gap-3 w-full px-4 py-3 text-sm text-gray-700 hover:bg-emerald-50 hover:text-emerald-700 transition-colors"
                    >
                        <CalendarRange size={17} />
                        Create Package
                    </button>

                    <div className="h-px bg-gray-100" />

                    <button
                        type="button"
                        onClick={() =>
                        (
                            navigate("/update-appointment",
                                {
                                    state: { appointmentDetails }
                                }
                            ),
                            setIsOpen(false)
                        )
                        }
                        className="flex items-center gap-3 w-full px-4 py-3 text-sm text-gray-700 hover:bg-emerald-50 hover:text-emerald-700 transition-colors"
                    >
                        <Pencil size={17} />
                        Edit Details
                    </button>

                    <div className="h-px bg-gray-100" />

                    <button
                        type="button"
                        onClick={() =>
                        (
                            navigate("/update-appointment",
                                {
                                    state: 
                                    { 
                                        appointmentDetails, isForTimeUpdation: true 
                                    }
                                }
                            ),
                            setIsOpen(false)
                        )
                        }
                        className="flex items-center gap-3 w-full px-4 py-3 text-sm text-gray-700 hover:bg-emerald-50 hover:text-emerald-700 transition-colors"
                    >
                        <Clock3 size={17} />
                        Edit Times
                    </button>

                    <button
                        type="button"
                        onClick={() =>
                        (
                            
                            setIsOpen(false)
                        )
                        }
                        className="flex items-center gap-3 w-full px-4 py-3 text-sm text-gray-700 hover:bg-emerald-50 hover:text-emerald-700 transition-colors"
                    >
                        <Trash2 size={17} />
                        Delete Appointment
                    </button>


                </div>
            )}
        </div>
    )
}

export { AppointmentActions }