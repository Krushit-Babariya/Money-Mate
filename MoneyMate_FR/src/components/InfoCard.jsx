const InfoCard = ({icon, label, value, color}) => {
    return(
        <div className="group fintech-card p-6 hover:scale-105 transition-all duration-300">
            <div className="flex items-center gap-4">
                <div className={`w-16 h-16 flex items-center justify-center text-2xl text-white ${color} rounded-2xl shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                    {icon}
                </div>
                <div className="flex-1">
                    <h6 className="text-sm font-medium text-slate-600 mb-2 uppercase tracking-wide">{label}</h6>
                    <span className="text-2xl font-bold text-slate-900">₹{value}</span>
                </div>
            </div>
        </div>
    )
}

export default InfoCard;