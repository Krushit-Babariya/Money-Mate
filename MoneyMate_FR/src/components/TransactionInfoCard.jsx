import {Trash2, TrendingDown, TrendingUp, UtensilsCrossed} from "lucide-react";
import income from "../pages/Income.jsx";
import {addThousandsSeparator} from "../util/util.js";

const TransactionInfoCard = ({icon, title, date, amount, type, hideDeleteBtn, onDelete}) => {
    const getAmountStyles = () => type === 'income'? 'bg-emerald-50 text-emerald-700 border-emerald-200': 'bg-red-50 text-red-700 border-red-200';
    return (
        <div className="group relative flex items-center gap-4 p-4 rounded-xl hover:bg-slate-50/50 transition-colors border border-slate-100/50">
            <div className="w-12 h-12 flex items-center justify-center text-xl text-slate-600 bg-gradient-to-br from-slate-100 to-slate-200 rounded-xl shadow-sm">
                {icon ? (
                    <img src={icon} alt={title} className="w-6 h-6" />
                ): (
                    <UtensilsCrossed className="text-slate-600" />
                )}
            </div>

            <div className="flex-1 flex items-center justify-between">
                <div>
                    <p className="text-sm font-semibold text-slate-800">{title}</p>
                    <p className="text-xs text-slate-500 mt-1">{date}</p>
                </div>

                <div className="flex items-center gap-3">
                    {!hideDeleteBtn && (
                        <button
                            onClick={onDelete}
                            className="text-slate-400 hover:text-red-600 opacity-0 group-hover:opacity-100 transition-all duration-200 cursor-pointer p-1 rounded-lg hover:bg-red-50">
                            <Trash2 size={16} />
                        </button>
                    )}

                    <div className={`flex items-center gap-2 px-3 py-2 rounded-lg border ${getAmountStyles()}`}>
                        <h6 className="text-sm font-semibold">
                            {type === 'income' ? '+': '-'} ₹{addThousandsSeparator(amount)}
                        </h6>
                        {type === 'income'? (
                            <TrendingUp size={14} />
                        ) : (
                            <TrendingDown size={14}/>
                        )}
                    </div>
                </div>
            </div>
        </div>
    )
}

export default TransactionInfoCard;