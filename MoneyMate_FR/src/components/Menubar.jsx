import { useState, useRef, useEffect, useContext } from "react";
import {User, LogOut, X, Menu} from "lucide-react";
import { useNavigate } from "react-router-dom";
import {assets} from "../assets/assets.js";
import {AppContext} from "../context/AppContext.jsx";
import Sidebar from "./Sidebar.jsx";

const Menubar = ({ activeMenu }) => {
    const [openSideMenu, setOpenSideMenu] = useState(false);
    const [showDropdown, setShowDropdown] = useState(false);
    const dropdownRef = useRef(null);
    const { clearUser, user } = useContext(AppContext);
    const navigate = useNavigate();

    // Handle click outside to close dropdown
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
                setShowDropdown(false);
            }
        };

        // Add event listener when dropdown is open
        if (showDropdown) {
            document.addEventListener("mousedown", handleClickOutside);
        }

        // Cleanup event listener
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, [showDropdown]);

    const toggleDropdown = () => {
        setShowDropdown(!showDropdown);
    };

    const handleLogout = () => {
        localStorage.clear();
        clearUser();
        setShowDropdown(false);
        navigate("/login");
    };

    return (
        <div className="flex items-center justify-between gap-5 bg-white/90 backdrop-blur-md border-b border-slate-200/50 py-4 px-6 sticky top-0 z-30 shadow-sm">
            {/* Left side - Menu button and title */}
            <div className="flex items-center gap-5">
                <button
                    className="block lg:hidden text-slate-600 hover:bg-slate-100 p-2 rounded-xl transition-colors"
                    onClick={() => {
                        setOpenSideMenu(!openSideMenu);
                    }}
                >
                    {openSideMenu ? (
                        <X className="w-6 h-6" />
                    ) : (
                        <Menu className="w-6 h-6" />
                    )}
                </button>

                <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-purple-600 rounded-xl flex items-center justify-center shadow-lg">
                        <img src={assets.logo} alt="logo" className="h-6 w-6" />
                    </div>
                    <span className="text-xl font-display font-bold text-slate-800">MoneyMate</span>
                </div>
            </div>

            {/* Right side - Avatar dropdown */}
            <div className="relative" ref={dropdownRef}>
                <button
                    onClick={toggleDropdown}
                    className="flex items-center justify-center w-12 h-12 bg-gradient-to-br from-slate-100 to-slate-200 hover:from-slate-200 hover:to-slate-300
                    rounded-xl transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500
                    focus:ring-offset-2 shadow-lg hover:shadow-xl"
                >
                    {user?.profileImageUrl ? (
                        <img src={user.profileImageUrl} alt="profile" className="w-12 h-12 rounded-xl object-cover"/>
                    ) : (
                        <User className="w-6 h-6 text-slate-600"/>
                    )}
                </button>

                {/* Dropdown Menu */}
                {showDropdown && (
                    <div className="absolute right-0 mt-3 w-64 bg-white/95 backdrop-blur-md rounded-2xl shadow-xl border border-slate-200/50 py-2 z-50">
                        {/* User info section */}
                        <div className="px-4 py-4 border-b border-slate-100/50">
                            <div className="flex items-center gap-3">
                                <div className="flex items-center justify-center w-10 h-10 bg-gradient-to-br from-blue-100 to-purple-100 rounded-xl">
                                    {user?.profileImageUrl ? (
                                        <img src={user.profileImageUrl} alt="profile" className="w-10 h-10 rounded-xl object-cover" />
                                    ) : (
                                        <User className="w-5 h-5 text-blue-600"/>
                                    )}
                                </div>
                                <div className="flex-1 min-w-0">
                                    <p className="text-sm font-semibold text-slate-900 truncate">
                                        {user?.fullName || "User"}
                                    </p>
                                    <p className="text-xs text-slate-600 truncate">{user?.email || "user@example.com"}</p>
                                </div>
                            </div>
                        </div>

                        {/* Dropdown options */}
                        <div className="py-2">
                            <button
                                onClick={handleLogout}
                                className="flex items-center gap-3 w-full px-4 py-3 text-sm text-slate-700
                                 hover:bg-red-50 hover:text-red-700 transition-colors duration-200 rounded-lg mx-2"
                            >
                                <LogOut className="w-4 h-4" />
                                <span>Sign Out</span>
                            </button>
                        </div>
                    </div>
                )}
            </div>

            {/* Mobile side menu */}
            {openSideMenu && (
                <div className="fixed top-[73px] left-0 right-0 bg-white/95 backdrop-blur-md border-b border-slate-200/50 lg:hidden z-20 shadow-xl">
                    <Sidebar activeMenu={activeMenu} />
                </div>
            )}
        </div>
    );
};

export default Menubar;
