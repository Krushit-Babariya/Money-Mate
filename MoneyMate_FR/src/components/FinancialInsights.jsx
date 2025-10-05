import { TrendingUp, TrendingDown, Target, AlertCircle, DollarSign, PiggyBank } from "lucide-react";

const FinancialInsights = ({ insights }) => {
    const getInsightIcon = (type) => {
        switch (type) {
            case 'positive': return <TrendingUp className="w-5 h-5 text-emerald-600" />;
            case 'negative': return <TrendingDown className="w-5 h-5 text-red-600" />;
            case 'warning': return <AlertCircle className="w-5 h-5 text-amber-600" />;
            case 'target': return <Target className="w-5 h-5 text-blue-600" />;
            default: return <DollarSign className="w-5 h-5 text-slate-600" />;
        }
    };

    const getInsightColor = (type) => {
        switch (type) {
            case 'positive': return 'bg-emerald-50 border-emerald-200 text-emerald-800';
            case 'negative': return 'bg-red-50 border-red-200 text-red-800';
            case 'warning': return 'bg-amber-50 border-amber-200 text-amber-800';
            case 'target': return 'bg-blue-50 border-blue-200 text-blue-800';
            default: return 'bg-slate-50 border-slate-200 text-slate-800';
        }
    };

    if (!insights || insights.length === 0) {
        return (
            <div className="fintech-card p-6">
                <h3 className="text-xl font-display font-bold text-slate-900 mb-4 flex items-center gap-2">
                    <PiggyBank className="w-6 h-6 text-blue-600" />
                    Financial Insights
                </h3>
                <div className="text-center py-8 text-slate-500">
                    <p>No insights available yet. Add some transactions to get personalized insights!</p>
                </div>
            </div>
        );
    }

    return (
        <div className="fintech-card p-6">
            <h3 className="text-xl font-display font-bold text-slate-900 mb-6 flex items-center gap-2">
                <PiggyBank className="w-6 h-6 text-blue-600" />
                Financial Insights
            </h3>
            
            <div className="space-y-4">
                {insights.map((insight, index) => (
                    <div 
                        key={index}
                        className={`p-4 rounded-xl border ${getInsightColor(insight.type)}`}
                    >
                        <div className="flex items-start gap-3">
                            {getInsightIcon(insight.type)}
                            <div className="flex-1">
                                <h4 className="font-semibold text-sm mb-1">{insight.title}</h4>
                                <p className="text-sm opacity-90">{insight.description}</p>
                                {insight.value && (
                                    <p className="text-sm font-medium mt-2">{insight.value}</p>
                                )}
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default FinancialInsights;
