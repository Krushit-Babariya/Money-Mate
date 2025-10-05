import { useState, useEffect } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import { CheckCircle, XCircle, LoaderCircle } from "lucide-react";
import axiosConfig from "../util/axiosConfig.jsx";
import { API_ENDPOINTS } from "../util/apiEndpoints.js";
import Header from "../components/Header.jsx";

const Activation = () => {
    const [searchParams] = useSearchParams();
    const navigate = useNavigate();
    const [status, setStatus] = useState('loading'); // 'loading', 'success', 'error'
    const [message, setMessage] = useState('');

    useEffect(() => {
        const token = searchParams.get('token');
        
        if (!token) {
            setStatus('error');
            setMessage('Invalid activation link. No token provided.');
            return;
        }

        activateAccount(token);
    }, [searchParams]);

    const activateAccount = async (token) => {
        try {
            const response = await axiosConfig.get(`${API_ENDPOINTS.ACTIVATE}?token=${token}`);
            
            if (response.status === 200) {
                setStatus('success');
                setMessage('Your account has been activated successfully! You can now sign in.');
            } else {
                setStatus('error');
                setMessage('Failed to activate account. Please try again.');
            }
        } catch (error) {
            console.error('Activation error:', error);
            setStatus('error');
            setMessage(error.response?.data?.message || 'Failed to activate account. Please try again.');
        }
    };

    const getStatusIcon = () => {
        switch (status) {
            case 'loading':
                return <LoaderCircle className="w-16 h-16 text-blue-500 animate-spin" />;
            case 'success':
                return <CheckCircle className="w-16 h-16 text-green-500" />;
            case 'error':
                return <XCircle className="w-16 h-16 text-red-500" />;
            default:
                return null;
        }
    };

    const getStatusColor = () => {
        switch (status) {
            case 'success':
                return 'text-green-600';
            case 'error':
                return 'text-red-600';
            default:
                return 'text-slate-600';
        }
    };

    return (
        <div className="min-h-screen w-full flex flex-col">
            <Header />
            <div className="flex-grow w-full relative flex items-center justify-center overflow-hidden pt-20">
                {/* Background Elements */}
                <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50"></div>
                <div className="absolute top-20 left-10 w-72 h-72 bg-blue-200/30 rounded-full blur-3xl"></div>
                <div className="absolute bottom-20 right-10 w-96 h-96 bg-purple-200/30 rounded-full blur-3xl"></div>

                <div className="relative z-10 w-full max-w-md px-6 mx-auto">
                    <div className="fintech-card p-8 text-center">
                        <div className="flex justify-center mb-6">
                            {getStatusIcon()}
                        </div>
                        
                        <h2 className="text-2xl font-display font-bold text-slate-800 mb-4">
                            {status === 'loading' && 'Activating Account...'}
                            {status === 'success' && 'Account Activated!'}
                            {status === 'error' && 'Activation Failed'}
                        </h2>
                        
                        <p className={`text-lg mb-8 ${getStatusColor()}`}>
                            {message}
                        </p>

                        {status === 'success' && (
                            <div className="space-y-4">
                                <button
                                    onClick={() => navigate('/login')}
                                    className="fintech-button w-full py-3"
                                >
                                    Sign In to Your Account
                                </button>
                                <button
                                    onClick={() => navigate('/home')}
                                    className="btn-secondary w-full py-3"
                                >
                                    Back to Home
                                </button>
                            </div>
                        )}

                        {status === 'error' && (
                            <div className="space-y-4">
                                <button
                                    onClick={() => navigate('/signup')}
                                    className="fintech-button w-full py-3"
                                >
                                    Try Signing Up Again
                                </button>
                                <button
                                    onClick={() => navigate('/home')}
                                    className="btn-secondary w-full py-3"
                                >
                                    Back to Home
                                </button>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Activation;
