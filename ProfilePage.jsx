import React from 'react';
import { useAuth } from '../contexts/AuthContext';
import { Link } from 'react-router-dom';

const ProfilePage = () => {
    const { user } = useAuth();

    if (!user) {
        return <div className="text-white text-center p-8">Loading profile...</div>;
    }

    // A helper to render profile details
    const renderDetail = (label, value) => (
        <div>
            <h3 className="font-semibold text-gray-400 text-sm">{label}</h3>
            <p className="text-white">{value || 'Not provided'}</p>
        </div>
    );

    return (
        <div className="min-h-[calc(100vh-68px)] bg-black/80 text-white p-4 sm:p-8">
            <div className="max-w-4xl mx-auto bg-gray-900/50 border border-gray-700 rounded-xl overflow-hidden">
                <div className="p-6 sm:p-8">
                    <div className="flex justify-between items-start">
                        <div className="flex items-center space-x-4">
                            {/* You can add a profile picture here later */}
                            <div>
                                <h1 className="text-2xl sm:text-3xl font-bold">{user.firstName || user.fullName || user.instituteName}</h1>
                                <p className="text-sky-400 capitalize text-md">{user.role}</p>
                            </div>
                        </div>
                        <Link to="/profile/edit" className="px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-sky-600 hover:bg-sky-700">Edit Profile</Link>
                    </div>

                    <div className="mt-8">
                        <h2 className="text-xl font-bold border-b border-gray-700 pb-2 mb-4">About</h2>
                        <p className="text-gray-300">{user.about || 'No about information provided.'}</p>
                    </div>

                    <div className="mt-8">
                        <h2 className="text-xl font-bold border-b border-gray-700 pb-2 mb-4">Details</h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {user.role === 'student' && renderDetail('Year of Study', user.yearOfStudy)}
                            {renderDetail('Course', user.course)}
                            {renderDetail('College', user.collegeName)}
                            {renderDetail('Email', user.email)}
                            {renderDetail('Mobile', user.mobile)}
                            {user.role === 'alumni' && renderDetail('Batch Year', user.batchYear)}
                        </div>
                    </div>

                    {user.skills && (
                        <div className="mt-8">
                            <h2 className="text-xl font-bold border-b border-gray-700 pb-2 mb-4">Skills</h2>
                            <div className="flex flex-wrap gap-2">
                                {user.skills.split(',').map(skill => (
                                    <span key={skill} className="bg-sky-600/50 text-sky-200 text-xs font-semibold px-3 py-1 rounded-full">
                                        {skill.trim()}
                                    </span>
                                ))}
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default ProfilePage;