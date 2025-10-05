import {useContext} from "react";
import {AppContext} from "../context/AppContext.jsx";
import {User} from "lucide-react";
import {SIDE_BAR_DATA} from "../assets/assets.js";
import {useNavigate} from "react-router-dom";

const Sidebar = ({activeMenu}) => {
    const {user} = useContext(AppContext);
    const navigate = useNavigate();
    return (
        <div className="w-72 h-[calc(100vh-73px)] bg-white/80 backdrop-blur-sm border-r border-slate-200/50 p-6 sticky top-[73px] z-20 shadow-xl">
            {/* User Profile Section */}
            <div className="flex flex-col items-center justify-center gap-4 mb-8 p-6 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl border border-blue-100/50">
                {user?.profileImageUrl ? (
                    <img 
                        src={user?.profileImageUrl || ""} 
                        alt="profile image" 
                        className="w-16 h-16 rounded-2xl object-cover shadow-lg border-2 border-white" 
                    />
                ): (
                    <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center shadow-lg">
                        <User className="w-8 h-8 text-white" />
                    </div>
                )}
                <div className="text-center">
                    <h5 className="text-slate-900 font-semibold text-lg leading-tight">{user.fullName || ""}</h5>
                    <p className="text-slate-600 text-sm mt-1">Welcome back!</p>
                </div>
            </div>

            {/* Navigation Menu */}
            <div className="space-y-2">
                {SIDE_BAR_DATA.map((item, index) => (
                    <button
                        onClick={() => navigate(item.path)}
                        key={`menu_${index}`}
                        className={`w-full flex items-center gap-4 text-sm font-medium py-4 px-4 rounded-xl mb-2 transition-all duration-200 group ${
                            activeMenu === item.label 
                                ? "bg-gradient-to-r from-blue-600 to-blue-700 text-white shadow-lg shadow-blue-500/25" 
                                : "text-slate-700 hover:bg-slate-100 hover:text-slate-900"
                        }`}
                    >
                        <item.icon className={`w-5 h-5 ${activeMenu === item.label ? "text-white" : "text-slate-500 group-hover:text-slate-700"}`} />
                        <span className="flex-1 text-left">{item.label}</span>
                    </button>
                ))}
            </div>
        </div>
    )
}

export default Sidebar;