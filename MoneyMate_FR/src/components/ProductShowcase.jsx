import {assets} from "../assets/assets.js";
import {BarChart3, PieChart, TrendingUp, Smartphone, Shield, Zap} from "lucide-react";

const ProductShowcase = () => {
    const features = [
        {
            icon: <BarChart3 className="w-8 h-8" />,
            title: "Advanced Analytics",
            description: "Get detailed insights into your spending patterns with beautiful charts and reports."
        },
        {
            icon: <PieChart className="w-8 h-8" />,
            title: "Category Breakdown",
            description: "See exactly where your money goes with intuitive category visualizations."
        },
        {
            icon: <TrendingUp className="w-8 h-8" />,
            title: "Trend Analysis",
            description: "Track your financial progress over time with smart trend analysis."
        },
        {
            icon: <Smartphone className="w-8 h-8" />,
            title: "Mobile First",
            description: "Access your finances anywhere with our responsive mobile-optimized design."
        },
        {
            icon: <Shield className="w-8 h-8" />,
            title: "Secure & Private",
            description: "Bank-level security ensures your financial data is always protected."
        },
        {
            icon: <Zap className="w-8 h-8" />,
            title: "Lightning Fast",
            description: "Quick expense entry and instant updates keep you in control of your money."
        }
    ];

    return (
        <section className="py-24 md:py-36 bg-gradient-to-b from-transparent to-slate-50/50">
            <div className="container mx-auto px-6 max-w-7xl">
                {/* Section Header */}
                <div className="text-center mb-20">
                    <h2 className="text-4xl md:text-5xl font-display font-bold text-slate-900 mb-6">
                        Everything you need to manage your money
                    </h2>
                    <p className="text-xl text-slate-700 max-w-3xl mx-auto">
                        Our comprehensive suite of tools helps you track, analyze, and optimize your financial life.
                    </p>
                </div>

                    {/* Features Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
                    {features.map((feature, index) => (
                        <div key={index} className="fintech-card group hover:scale-105 transition-all duration-300">
                            <div className="w-16 h-16 bg-gradient-to-br from-blue-100 to-purple-100 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                                <div className="text-blue-600">
                                    {feature.icon}
                                </div>
                            </div>
                                <h3 className="text-xl font-semibold text-slate-900 mb-3">
                                    {feature.title}
                                </h3>
                                <p className="text-slate-700 leading-relaxed">
                                {feature.description}
                            </p>
                        </div>
                    ))}
                </div>

                {/* App Preview */}
                <div className="relative">
                    <div className="fintech-card p-8 md:p-12 text-center">
                            <h3 className="text-3xl font-display font-bold text-slate-900 mb-4">
                                See MoneyMate in Action
                            </h3>
                            <p className="text-lg text-slate-700 mb-8 max-w-2xl mx-auto">
                            Experience the power of intelligent financial management with our intuitive dashboard.
                        </p>
                        <div className="relative max-w-4xl mx-auto">
                            <img
                                src={assets.landing}
                                className="w-full h-auto object-cover rounded-2xl shadow-2xl"
                                alt="MoneyMate App Dashboard"
                                onError={(e) => { 
                                    e.target.onerror = null; 
                                    e.target.src='https://placehold.co/1200x600/667eea/ffffff?text=MoneyMate+Dashboard+Preview'; 
                                }}
                            />
                            {/* Overlay gradient */}
                            <div className="absolute inset-0 bg-gradient-to-t from-slate-900/20 to-transparent rounded-2xl"></div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default ProductShowcase;