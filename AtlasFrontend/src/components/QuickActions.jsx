
import { Link } from "react-router-dom";
import {
    CalendarSearch,
    PackageSearch,
    Wallet,
    UserPlus,
    Search,
    Stethoscope,
    ReceiptText,
    ChartNoAxesCombined,
    ArrowUpRight, 
    Zap
} from "lucide-react";
import React from "react";
import { useSelector } from "react-redux";
import { useState } from "react";
import { useEffect } from "react";


const QuickActions = ({
    title = "Quick Actions",
    subtitle = "Access important clinic operations and manage your daily tasks with ease."
}) => {

    const 
    {
        userData
    } = useSelector(state => state.userReducer.userInfo);
    



    
const [quickActions, setQuickActions] = useState(
    [
    {
        id: 1,
        label: "Create Profile",
        description: "Register a new patient profile.",
        path: "/create-profile",
        icon: UserPlus,
        iconStyle: "bg-emerald-50 text-emerald-600"
    },
    {
        id: 2,
        label: "Profile Searcher",
        description: "Search and manage patient profiles.",
        path: "/profile-searcher",
        icon: Search,
        iconStyle: "bg-blue-50 text-blue-600"
    },
    {
        id: 6,
        label: "Appointment Searcher",
        description: "Search and manage patient appointments.",
        path: "/appointment-searcher",
        icon: CalendarSearch,
        iconStyle: "bg-indigo-50 text-indigo-600"
    },
    {
        id: 7,
        label: "Packages Searcher",
        description: "Search and manage patient packages.",
        path: "/package-searcher",
        icon: PackageSearch,
        iconStyle: "bg-cyan-50 text-cyan-600"
    },
    {
        id: 8,
        label: "Payment Searcher",
        description: "Search and review patient payments.",
        path: "/payment-searcher",
        icon: Wallet,
        iconStyle: "bg-rose-50 text-rose-600"
    }
    ])

    useEffect(() =>
    {
        if(userData?.role == "receptionist" || userData?.roler == "admin")
        {
            setQuickActions(prev => 
            [
                    ...prev,
                    {
                        id: 3,
                        label: "Doctor Based Payment Searcher",
                        description: "View payments filtered by doctor.",
                        path: "/doctor-based-payment-searcher",
                        icon: Stethoscope,
                        iconStyle: "bg-violet-50 text-violet-600"
                    },
                    {
                        id: 4,
                        label: "Add Expense",
                        description: "Record a new clinic expense.",
                        path: "/expense-addition-updation",
                        icon: ReceiptText,
                        iconStyle: "bg-amber-50 text-amber-600"
                    },
                    {
                        id: 5,
                        label: "Expense Tracker",
                        description: "Track and review clinic expenses.",
                        path: "/expense-tracker",
                        icon: ChartNoAxesCombined,
                        iconStyle: "bg-teal-50 text-teal-600"
                    },

                ])
        }
    }, [userData?.role])



    return (
        <div className="bg-white border border-gray-100 rounded-xl p-5 sm:p-6 shadow-sm space-y-6">

            {/* Main Heading */}
            <div className="flex items-start gap-3">

                <div className="h-11 w-11 shrink-0 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
                    <Zap size={21} />
                </div>

                <div>
                    <h2 className="text-lg font-semibold text-gray-800">
                        {title}
                    </h2>

                    <p className="text-sm text-gray-500 mt-1 leading-relaxed">
                        {subtitle}
                    </p>
                </div>

            </div>

            {/* Divider */}
            <div className="border-t border-gray-100" />

            {/* Actions Heading */}
            <div className="flex items-center justify-between">
                <div>
                    <h3 className="text-sm font-semibold text-gray-700">
                        Available Shortcuts
                    </h3>

                    <p className="text-xs text-gray-400 mt-1">
                        Select an action to get started.
                    </p>
                </div>

                <span className="text-xs font-medium text-emerald-700 bg-emerald-50 px-3 py-1.5 rounded-full">
                    {quickActions.length} Actions
                </span>
            </div>

            {/* Quick Action Links */}
            {quickActions.length > 0 ? (

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">

                    {quickActions.map((action, index) => {

                        const Icon = action.icon;

                        return (
                            <Link
                                key={action.id || action.path || index}
                                to={action.path}
                                className="group flex items-center gap-3 border border-green-200 rounded-xl p-3.5 hover:border-emerald-200 hover:bg-emerald-50/30 transition-all duration-200"
                            >

                                {/* Action Icon */}
                                <div
                                    className={`h-11 w-11 shrink-0 rounded-lg flex items-center justify-center ${action.iconStyle || "bg-emerald-50 text-emerald-600"}`}
                                >
                                    {Icon && <Icon size={20} />}
                                </div>

                                {/* Action Information */}
                                <div className="flex-1 min-w-0">

                                    <h4 className="text-sm font-semibold text-gray-700 group-hover:text-emerald-700 transition-colors">
                                        {action.label}
                                    </h4>

                                    {action.description && (
                                        <p className="text-xs text-gray-400 mt-1 line-clamp-2">
                                            {action.description}
                                        </p>
                                    )}

                                </div>

                                {/* Navigation Icon */}
                                <ArrowUpRight
                                    size={17}
                                    className="shrink-0 text-gray-300 group-hover:text-emerald-600 transition-colors"
                                />

                            </Link>
                        );
                    })}

                </div>

            ) : (

                <div className="rounded-lg bg-gray-50 border border-gray-100 py-10 text-center">
                    <p className="text-sm font-medium text-gray-600">
                        No Quick Actions Available
                    </p>

                    <p className="text-xs text-gray-400 mt-1">
                        There are currently no shortcuts to display.
                    </p>
                </div>

            )}

        </div>
    );
};

export { QuickActions };
