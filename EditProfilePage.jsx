import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

const EditProfilePage = () => {
    const { user, updateUser } = useAuth();
    const [formData, setFormData] = useState(null);
    const navigate = useNavigate();

    useEffect(() => {
        if (user) {
            setFormData({
                firstName: user.firstName || '',
                lastName: user.lastName || '',
                skills: user.skills || '',
                about: user.about || '',
                profilePicture: user.profilePicture || null,
            });
        }
    }, [user]);

    const handleChange = (e) => {
        const { name, value, type, files } = e.target;
        if (type === 'file') {
            const file = files[0];
            if (file) {
                const reader = new FileReader();
                reader.onloadend = () => {
                    setFormData(prevState => ({ ...prevState, [name]: reader.result }));
                };
                reader.readAsDataURL(file);
            } else {
                setFormData(prevState => ({ ...prevState, [name]: null }));
            }
        } else {
            setFormData(prevState => ({ ...prevState, [name]: value }));
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await updateUser(formData);
            alert('Profile updated successfully!');
            navigate('/profile');
        } catch (error) {
            alert('Failed to update profile. Please try again.');
            console.error(error);
        }
    };

    if (!formData) {
        return <div className="text-white p-8">Loading...</div>;
    }

    return (
        <div className="min-h-[calc(100vh-68px)] bg-black/80 text-white p-4 sm:p-8">
            <div className="max-w-2xl mx-auto">
                <h1 className="text-3xl font-bold mb-6">Edit Profile</h1>
                <form onSubmit={handleSubmit} className="space-y-6 bg-gray-900/50 border border-gray-700 rounded-xl p-8">
                    <div>
                        <label htmlFor="firstName" className="block text-sm font-medium text-gray-300">First Name</label>
                        <input type="text" name="firstName" id="firstName" value={formData.firstName} onChange={handleChange} className="mt-1 block w-full bg-gray-900 border border-gray-700 rounded-md shadow-sm py-2 px-3 text-white focus:outline-none focus:ring-sky-500 focus:border-sky-500" />
                    </div>
                    <div>
                        <label htmlFor="lastName" className="block text-sm font-medium text-gray-300">Last Name</label>
                        <input type="text" name="lastName" id="lastName" value={formData.lastName} onChange={handleChange} className="mt-1 block w-full bg-gray-900 border border-gray-700 rounded-md shadow-sm py-2 px-3 text-white focus:outline-none focus:ring-sky-500 focus:border-sky-500" />
                    </div>
                    <div>
                        <label htmlFor="skills" className="block text-sm font-medium text-gray-300">Skills (comma-separated)</label>
                        <input type="text" name="skills" id="skills" value={formData.skills} onChange={handleChange} className="mt-1 block w-full bg-gray-900 border border-gray-700 rounded-md shadow-sm py-2 px-3 text-white focus:outline-none focus:ring-sky-500 focus:border-sky-500" />
                    </div>
                    <div>
                        <label htmlFor="about" className="block text-sm font-medium text-gray-300">About</label>
                        <textarea name="about" id="about" value={formData.about} onChange={handleChange} rows="4" className="mt-1 block w-full bg-gray-900 border border-gray-700 rounded-md shadow-sm py-2 px-3 text-white focus:outline-none focus:ring-sky-500 focus:border-sky-500"></textarea>
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-300">Profile Picture</label>
                        <div className="mt-2 flex items-center gap-4">
                            <img src={formData.profilePicture || `https://api.dicebear.com/8.x/initials/svg?seed=${user.firstName}`} alt="Current profile" className="w-16 h-16 rounded-full object-cover" />
                            <input type="file" name="profilePicture" id="profilePicture" onChange={handleChange} accept="image/*" className="text-sm text-gray-400 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-sky-600 file:text-white hover:file:bg-sky-700"/>
                        </div>
                    </div>
                    <div className="flex justify-end gap-4">
                        <button type="button" onClick={() => navigate('/profile')} className="px-4 py-2 border border-gray-600 rounded-md text-sm font-medium text-gray-300 hover:bg-gray-700">Cancel</button>
                        <button type="submit" className="px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-sky-600 hover:bg-sky-700">Save Changes</button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default EditProfilePage;
