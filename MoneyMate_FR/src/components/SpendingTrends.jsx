import { TrendingUp, TrendingDown, Minus } from "lucide-react";

const SpendingTrends = ({ trends }) => {
    const getTrendIcon = (trend) => {
        if (trend > 0) return <TrendingUp className="w-4 h-4 text-emerald-600" />;
        if (trend < 0) return <TrendingDown className="w-4 h-4 text-red-600" />;
        return <Minus className="w-4 h-4 text-slate-600" />;
    };

    const getTrendColor = (trend) => {
        if (trend > 0) return 'text-emerald-600';
        if (trend < 0) return 'text-red-600';
        return 'text-slate-600';
    };

    if (!trends || trends.length === 0) {
        return (
            <div className="fintech-card p-6">
                <h3 className="text-xl font-display font-bold text-slate-900 mb-4">Spending Trends</h3>
                <div className="text-center py-8 text-slate-500">
                    <p>No trend data available yet.</p>
                </div>
            </div>
        );
    }

    return (
        <div className="fintech-card p-6">
            <h3 className="text-xl font-display font-bold text-slate-900 mb-6">Spending Trends</h3>
            
            <div className="space-y-4">
                {trends.map((trend, index) => (
                    <div key={index} className="flex items-center justify-between p-4 bg-slate-50 rounded-xl">
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center shadow-sm">
                                {getTrendIcon(trend.change)}
                            </div>
                            <div>
                                <h4 className="font-semibold text-slate-900">{trend.category}</h4>
                                <p className="text-sm text-slate-600">{trend.period}</p>
                            </div>
                        </div>
                        <div className="text-right">
                            <p className={`font-semibold ${getTrendColor(trend.change)}`}>
                                {trend.change > 0 ? '+' : ''}{trend.change}%
                            </p>
                            <p className="text-sm text-slate-600">₹{trend.amount}</p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default SpendingTrends;
