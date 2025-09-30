import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Button from '../components/common/Button.jsx';
import { useAuth } from '../contexts/AuthContext.jsx';
import { BorderBeam } from '../components/common/BorderBeam.jsx';

const LoginPage = () => {
    const [formData, setFormData] = useState({
        uniqueId: '',
        password: '',
    });
    const [error, setError] = useState('');
    const { login } = useAuth();
    const navigate = useNavigate();

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prevState => ({
            ...prevState,
            [name]: value,
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        try {
            const user = await login(formData.uniqueId, formData.password);
            // Navigate to the correct dashboard based on user role
            navigate(`/${user.role}/dashboard`);
        } catch (err) {
            setError(err.toString());
        }
    };

    return (
        <div className="min-h-[calc(100vh-68px)] flex items-center justify-center py-8 px-4 sm:px-6 lg:px-8 bg-black/80">
            <div className="relative max-w-md w-full bg-gray-900/50 border border-gray-700 p-8 space-y-8 rounded-xl">
                <BorderBeam size={250} duration={12} delay={9} />
                <div className="relative z-10">
                    <div>
                        <h2 className="mt-6 text-center text-3xl font-extrabold text-white">
                            Sign in to your account
                        </h2>
                    </div>
                    <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
                        {error && <p className="text-red-500 text-center">{error}</p>}
                        <div className="space-y-4">
                            <div>
                                <input id="unique-id" name="uniqueId" type="text" autoComplete="username" required value={formData.uniqueId} onChange={handleChange} className="appearance-none rounded-md relative block w-full px-3 py-3 bg-gray-900 border border-gray-700 placeholder-gray-500 text-white focus:outline-none focus:ring-sky-500 focus:border-sky-500 focus:z-10 sm:text-sm" placeholder="Unique ID" />
                            </div>
                            <div>
                                <input id="password" name="password" type="password" autoComplete="current-password" required value={formData.password} onChange={handleChange} className="appearance-none rounded-md relative block w-full px-3 py-3 bg-gray-900 border border-gray-700 placeholder-gray-500 text-white focus:outline-none focus:ring-sky-500 focus:border-sky-500 focus:z-10 sm:text-sm" placeholder="Password" />
                            </div>
                        </div>

                        <div>
                            <Button type="submit" fullWidth>Sign in</Button>
                        </div>
                    </form>
                    <p className="mt-2 text-center text-sm text-gray-400">
                        Don't have an account?{' '}
                        <Link to="/register" className="font-medium text-sky-400 hover:text-sky-300">
                            Register here
                        </Link>
                    </p>
                </div>
            </div>
        </div>
    );
};

export default LoginPage;