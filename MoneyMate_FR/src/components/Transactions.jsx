import {ArrowRight} from "lucide-react";
import TransactionInfoCard from "./TransactionInfoCard.jsx";
import moment from "moment";

const Transactions = ({transactions, onMore, type, title}) => {
    return (
        <div className="fintech-card p-6">
            <div className="flex items-center justify-between mb-6">
                <h5 className="text-xl font-display font-bold text-slate-900">{title}</h5>
                <button 
                    className="flex items-center gap-2 text-blue-600 hover:text-blue-700 font-medium text-sm transition-colors group" 
                    onClick={onMore}
                >
                    View All 
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>
            </div>

            <div className="space-y-3">
                {transactions?.slice(0, 5)?.map(item => (
                    <TransactionInfoCard
                        key={item.id}
                        title={item.name}
                        icon={item.icon}
                        date={moment(item.date).format("Do MMM YYYY")}
                        amount={item.amount}
                        type={type}
                        hideDeleteBtn
                    />
                ))}
                {(!transactions || transactions.length === 0) && (
                    <div className="text-center py-8 text-slate-500">
                        <p>No {type} transactions</p>
                    </div>
                )}
            </div>
        </div>
    )
}

export default Transactions;