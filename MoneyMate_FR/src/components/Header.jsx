import {useState} from "react";
import {assets} from "../assets/assets.js";
import {Link} from "react-router-dom";
import {Menu, X, Wallet, TrendingUp, Shield} from "lucide-react";

const Header = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const navLinks = [
        { name: 'Features', to: '/features' },
        { name: 'Pricing', to: '/pricing' },
        { name: 'About', to: '/about' },
        { name: 'Contact', to: '/contact' }
    ];

    return (
        <header className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-md border-b border-slate-200/50 shadow-sm">
            <div className="container mx-auto px-6 max-w-7xl">
                <div className="flex items-center justify-between h-20">
                    {/* Logo */}
                    <Link to="/home" className="flex items-center gap-3 group">
                        <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-purple-600 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform shadow-lg">
                            <Wallet className="w-6 h-6 text-white" />
                        </div>
                        <span className="text-xl font-display font-bold text-slate-800">MoneyMate</span>
                    </Link>

                    {/* Desktop Navigation */}
                    <nav className="hidden lg:flex items-center space-x-8">
                        {navLinks.map((link) => (
                            <Link 
                                to={link.to} 
                                key={link.name} 
                                className="text-slate-600 hover:text-blue-600 font-medium transition-colors duration-200 hover:scale-105"
                            >
                                {link.name}
                            </Link>
                        ))}
                    </nav>

                    {/* Action Buttons & Hamburger Menu */}
                    <div className="flex items-center space-x-4">
                        <div className="hidden sm:flex items-center space-x-4">
                            <Link 
                                to="/login" 
                                className="text-slate-600 hover:text-blue-600 font-medium transition-colors duration-200"
                            >
                                Sign In
                            </Link>
                            <Link
                                to="/signup"
                                className="fintech-button text-sm px-6 py-2.5"
                            >
                                Get Started
                            </Link>
                        </div>
                        <button
                            onClick={() => setIsMenuOpen(!isMenuOpen)}
                            className="lg:hidden p-2 rounded-xl text-slate-600 hover:bg-slate-100 transition-colors"
                            aria-label="Toggle menu"
                        >
                            {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Navigation */}
            {isMenuOpen && (
                <div className="lg:hidden bg-white/95 backdrop-blur-md border-t border-slate-200/50">
                    <div className="container mx-auto px-6 py-6 max-w-7xl">
                        <nav className="flex flex-col space-y-4">
                            {navLinks.map((link) => (
                                <Link 
                                    key={link.name} 
                                    to={link.to}
                                    className="text-slate-600 hover:text-blue-600 font-medium transition-colors duration-200 py-2"
                                    onClick={() => setIsMenuOpen(false)}
                                >
                                    {link.name}
                                </Link>
                            ))}
                            <div className="flex flex-col space-y-3 pt-4 border-t border-slate-200/50">
                                <Link 
                                    to="/login" 
                                    className="text-slate-600 hover:text-blue-600 font-medium transition-colors duration-200 py-2"
                                    onClick={() => setIsMenuOpen(false)}
                                >
                                    Sign In
                                </Link>
                                <Link
                                    to="/signup"
                                    className="fintech-button text-center py-3"
                                    onClick={() => setIsMenuOpen(false)}
                                >
                                    Get Started
                                </Link>
                            </div>
                        </nav>
                    </div>
                </div>
            )}
        </header>
    );
};

export default Header;