import Dashboard from "../components/Dashboard.jsx";
import {useUser} from "../hooks/useUser.jsx";
import InfoCard from "../components/InfoCard.jsx";
import {Coins, Wallet, WalletCards, BarChart3, PieChart, TrendingUp} from "lucide-react";
import {addThousandsSeparator} from "../util/util.js";
import {useNavigate} from "react-router-dom";
import {useEffect, useState} from "react";
import axiosConfig from "../util/axiosConfig.jsx";
import {API_ENDPOINTS} from "../util/apiEndpoints.js";
import toast from "react-hot-toast";
import RecentTransactions from "../components/RecentTransactions.jsx";
import FinanceOverview from "../components/FinanceOverview.jsx";
import Transactions from "../components/Transactions.jsx";
import DateFilter from "../components/DateFilter.jsx";
import FinancialInsights from "../components/FinancialInsights.jsx";
import SpendingTrends from "../components/SpendingTrends.jsx";
import QuickStats from "../components/QuickStats.jsx";

const Home = () => {
    useUser();

    const navigate = useNavigate();
    const [dashboardData, setDashboardData] = useState(null);
    const [loading, setLoading] = useState(false);
    const [selectedFilter, setSelectedFilter] = useState('all');

    const fetchDashboardData = async (filter = 'all') => {
        if (loading) return;

        setLoading(true);

        try {
            const endpoint = filter === 'all' 
                ? API_ENDPOINTS.DASHBOARD_DATA 
                : `${API_ENDPOINTS.DASHBOARD_DATA}?filter=${filter}`;
            
            const response = await axiosConfig.get(endpoint);
            if (response.status === 200) {
                setDashboardData(response.data);
            }
        }catch (error) {
            console.error('Something went wrong while fetching dashboard data:', error);
            toast.error('Something went wrong!');
        } finally {
            setLoading(false);
        }
    }

    const handleFilterChange = (filter) => {
        setSelectedFilter(filter);
        fetchDashboardData(filter);
    }

    useEffect(() => {
        fetchDashboardData();
        return () => {};
    }, []);

    return (
        <div>
            <Dashboard activeMenu="Dashboard">
                <div className="space-y-8">
                    {/* Header Section with Filter */}
                    <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
                        <div>
                            <h1 className="text-4xl font-display font-bold text-slate-900 mb-2">
                                Financial Dashboard
                            </h1>
                            <p className="text-slate-700 text-lg">
                                Track your money, gain insights, and achieve your financial goals.
                            </p>
                        </div>
                        <DateFilter 
                            selectedFilter={selectedFilter}
                            onFilterChange={handleFilterChange}
                            isLoading={loading}
                        />
                    </div>

                    {/* Quick Stats */}
                    <QuickStats stats={dashboardData?.quickStats} />

                    {/* Main Financial Cards - Redesigned Layout */}
                    <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
                        <div className="lg:col-span-2">
                            <InfoCard
                                icon={<WalletCards />}
                                label="Total Balance"
                                value={addThousandsSeparator(dashboardData?.totalBalance || 0)}
                                color="bg-gradient-to-br from-blue-600 to-blue-700"
                            />
                        </div>
                        <InfoCard
                            icon={<Wallet />}
                            label="Total Income"
                            value={addThousandsSeparator(dashboardData?.totalIncome || 0)}
                            color="bg-gradient-to-br from-emerald-600 to-emerald-700"
                        />
                        <InfoCard
                            icon={<Coins />}
                            label="Total Expense"
                            value={addThousandsSeparator(dashboardData?.totalExpense || 0)}
                            color="bg-gradient-to-br from-red-600 to-red-700"
                        />
                    </div>

                    {/* Charts and Analytics Row */}
                    <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
                        <div className="xl:col-span-2">
                            <FinanceOverview
                                totalBalance={dashboardData?.totalBalance || 0}
                                totalIncome={dashboardData?.totalIncome || 0}
                                totalExpense={dashboardData?.totalExpense || 0}
                            />
                        </div>
                        <div>
                            <SpendingTrends trends={dashboardData?.spendingTrends} />
                        </div>
                    </div>

                    {/* Insights and Recent Transactions */}
                    <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
                        <FinancialInsights insights={dashboardData?.insights} />
                        <RecentTransactions
                            transactions={dashboardData?.recentTransactions}
                            onMore={() => navigate("/expense")}
                        />
                    </div>

                    {/* Detailed Transactions */}
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                        <Transactions
                            transactions={dashboardData?.recent5Expenses || []}
                            onMore={() => navigate("/expense")}
                            type="expense"
                            title="Recent Expenses"
                        />
                        <Transactions
                            transactions={dashboardData?.recent5Incomes || []}
                            onMore={() => navigate("/income")}
                            type="income"
                            title="Recent Incomes"
                        />
                    </div>
                </div>
            </Dashboard>
        </div>
    )
}

export default Home;