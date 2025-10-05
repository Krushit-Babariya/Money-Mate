import { Calendar, Clock, Target, Zap } from "lucide-react";

const QuickStats = ({ stats }) => {
    const statItems = [
        {
            icon: <Calendar className="w-5 h-5" />,
            label: "Transactions Today",
            value: stats?.transactionsToday || 0,
            color: "text-blue-600 bg-blue-100"
        },
        {
            icon: <Clock className="w-5 h-5" />,
            label: "Avg. Daily Spending",
            value: `₹${stats?.avgDailySpending || 0}`,
            color: "text-emerald-600 bg-emerald-100"
        },
        {
            icon: <Target className="w-5 h-5" />,
            label: "Budget Remaining",
            value: `₹${stats?.budgetRemaining || 0}`,
            color: "text-purple-600 bg-purple-100"
        },
        {
            icon: <Zap className="w-5 h-5" />,
            label: "Savings Rate",
            value: `${stats?.savingsRate || 0}%`,
            color: "text-amber-600 bg-amber-100"
        }
    ];

    return (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {statItems.map((item, index) => (
                <div key={index} className="fintech-card p-4 text-center group hover:scale-105 transition-transform">
                    <div className={`w-12 h-12 ${item.color} rounded-xl flex items-center justify-center mx-auto mb-3 group-hover:scale-110 transition-transform`}>
                        {item.icon}
                    </div>
                    <h4 className="text-sm font-medium text-slate-600 mb-1">{item.label}</h4>
                    <p className="text-lg font-bold text-slate-900">{item.value}</p>
                </div>
            ))}
        </div>
    );
};

export default QuickStats;
