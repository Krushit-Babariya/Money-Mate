import { Calendar, Filter, TrendingUp, BarChart3 } from "lucide-react";

const DateFilter = ({ selectedFilter, onFilterChange, isLoading }) => {
    const filterOptions = [
        { value: 'all', label: 'All Time', icon: <BarChart3 className="w-4 h-4" /> },
        { value: 'monthly', label: 'This Month', icon: <Calendar className="w-4 h-4" /> },
        { value: 'weekly', label: 'This Week', icon: <TrendingUp className="w-4 h-4" /> }
    ];

    return (
        <div className="flex items-center gap-4 mb-8">
            <div className="flex items-center gap-2">
                <Filter className="w-5 h-5 text-slate-600" />
                <span className="text-sm font-medium text-slate-700">Filter by:</span>
            </div>
            
            <div className="flex gap-2">
                {filterOptions.map((option) => (
                    <button
                        key={option.value}
                        onClick={() => onFilterChange(option.value)}
                        disabled={isLoading}
                        className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200 ${
                            selectedFilter === option.value
                                ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/25'
                                : 'bg-white text-slate-600 hover:bg-slate-50 hover:text-slate-800 border border-slate-200'
                        } ${isLoading ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}`}
                    >
                        {option.icon}
                        {option.label}
                    </button>
                ))}
            </div>
        </div>
    );
};

export default DateFilter;
