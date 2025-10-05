import {ArrowRight, TrendingUp, Shield, Zap} from "lucide-react";
import {Link} from "react-router-dom";

const HeroSection = () => {
    return (
        <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
            {/* Background Elements */}
            <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50"></div>
            <div className="absolute top-20 left-10 w-72 h-72 bg-blue-200/30 rounded-full blur-3xl"></div>
            <div className="absolute bottom-20 right-10 w-96 h-96 bg-purple-200/30 rounded-full blur-3xl"></div>
            
            <div className="relative z-10 container mx-auto px-6 text-center max-w-7xl">
                <div className="max-w-4xl mx-auto">
                    {/* Badge */}
                    {/* <div className="inline-flex items-center gap-2 bg-blue-100 text-blue-700 px-4 py-2 rounded-full text-sm font-medium mb-8">
                        <Zap className="w-4 h-4" />
                        Trusted by 10,000+ users
                    </div> */}
                    
                    {/* Main Heading */}
                        <h1 className="text-5xl md:text-7xl font-display font-bold tracking-tight mb-6">
                            <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">Smart Money</span>
                            <br />
                            <span className="text-slate-900">Management</span>
                        </h1>
                    
                    {/* Subtitle */}
                    <p className="text-xl md:text-2xl text-slate-700 mb-12 max-w-3xl mx-auto leading-relaxed">
                        Transform your financial future with our intelligent expense tracking, 
                        budget insights, and personalized financial recommendations.
                    </p>
                    
                    {/* CTA Buttons */}
                    <div className="flex flex-col sm:flex-row justify-center items-center gap-6 mb-20 w-200">
                        <Link
                            to="/signup"
                            className="fintech-button text-lg px-8 py-4 flex items-center gap-2 group w-200"
                        >
                            Get Started Free
                            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                        </Link>
                        <Link
                            to="/login"
                            className="btn-secondary text-lg px-8 py-4 flex items-center gap-2"
                        >
                            Sign In
                        </Link>
                    </div>
                    
                    {/* Feature Highlights */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
                        <div className="fintech-card text-center group hover:scale-105 transition-transform">
                            <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:bg-blue-200 transition-colors">
                                <TrendingUp className="w-8 h-8 text-blue-600" />
                            </div>
                            <h3 className="text-xl font-semibold text-slate-900 mb-2">Smart Analytics</h3>
                            <p className="text-slate-700">Get insights into your spending patterns and financial trends</p>
                        </div>
                        
                        <div className="fintech-card text-center group hover:scale-105 transition-transform">
                            <div className="w-16 h-16 bg-emerald-100 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:bg-emerald-200 transition-colors">
                                <Shield className="w-8 h-8 text-emerald-600" />
                            </div>
                            <h3 className="text-xl font-semibold text-slate-900 mb-2">Bank-Level Security</h3>
                            <p className="text-slate-700">Your data is protected with enterprise-grade encryption</p>
                        </div>
                        
                        <div className="fintech-card text-center group hover:scale-105 transition-transform">
                            <div className="w-16 h-16 bg-purple-100 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:bg-purple-200 transition-colors">
                                <Zap className="w-8 h-8 text-purple-600" />
                            </div>
                            <h3 className="text-xl font-semibold text-slate-900 mb-2">Lightning Fast</h3>
                            <p className="text-slate-700">Track expenses in seconds with our intuitive interface</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default HeroSection;