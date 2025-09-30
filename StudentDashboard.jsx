import React from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { Link } from 'react-router-dom';
import { BorderBeam } from '../../components/common/BorderBeam.jsx'; 
import AlumniConnect from '../../pages/student/AlumniConnect.jsx';
import Footer from '../../components/layout/Footer.jsx';


// Placeholder icons - in a real app, you'd use an icon library like react-icons
const CalendarIcon = () => <svg className="w-8 h-8 mb-2 text-sky-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>;
const UsersIcon = () => <svg className="w-8 h-8 mb-2 text-sky-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M15 21a6 6 0 00-9-5.197M15 11a4 4 0 110-5.292" /></svg>;
const BookOpenIcon = () => <svg className="w-8 h-8 mb-2 text-sky-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v11.494m-5.243-7.494H1.5a.5.5 0 00-.5.5v1.5a.5.5 0 00.5.5H6.757m10.486 0h5.243a.5.5 0 00.5-.5v-1.5a.5.5 0 00-.5-.5h-5.243M12 6.253L17.243 9M12 6.253L6.757 9" /></svg>;
const AcademicCapIcon = () => <svg className="w-8 h-8 mb-2 text-sky-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l9-5-9-5-9 5 9 5zm0 0l-9 5 9 5 9-5m-9 5v-5" /></svg>;
const QuestionMarkCircleIcon = () => <svg className="w-8 h-8 mb-2 text-sky-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.79 4 4 0 2.21-1.79 4-4 4-.532 0-1.036-.09-1.5-.26-1.036-.36-2.14-1.25-3.23-2.5l-.01-.012zM12 17a.997.997 0 01-1-.997V16m1-6a3 3 0 00-3 3h6a3 3 0 00-3-3z" /></svg>;

const StudentDashboard = () => {
    const { user } = useAuth();

    if (!user) {
        return <div className="text-white p-8">Loading...</div>;
    }

    return (
        <>
            <div className="min-h-[calc(100vh-68px)] bg-black/80 text-white p-4 sm:p-8">
                <div className="max-w-7xl mx-auto">
                    {/* Header */}
                    <div className="mb-8">
                        <h1 className="text-3xl font-bold">Welcome back, {user.firstName}!</h1>
                        <p className="text-gray-400">Here's your dashboard. Ready to connect and grow?</p>
                    </div>
    
                    {/* Dashboard Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {/* Profile Summary Card */}
                        <div className="md:col-span-1 bg-gray-900/50 border border-gray-700 rounded-xl p-6 flex flex-col items-center text-center">
                            <img
                                className="w-24 h-24 rounded-full object-cover mb-4 border-2 border-sky-500"
                                src={user.profilePicture || `https://api.dicebear.com/8.x/initials/svg?seed=${user.firstName}`}
                                alt="Profile"
                            />
                            <h2 className="text-xl font-semibold">{user.firstName} {user.lastName}</h2>
                            <p className="text-gray-400">{user.collegeName}</p>
                            <p className="text-gray-500 text-sm mt-1">{user.course} - Year {user.yearOfStudy}</p>
                            <div className="mt-4 flex flex-wrap justify-center gap-2">
                                {user.skills && user.skills.split(',').slice(0, 3).map(skill => (
                                    <span key={skill} className="bg-sky-600/50 text-sky-200 text-xs font-semibold px-2 py-1 rounded-full">
                                        {skill.trim()}
                                    </span>
                                ))}
                            </div>
                            <p className="text-gray-400 text-sm mt-4">
                                {user.about ? `${user.about.substring(0, 70)}...` : ''}
                            </p>
                            <Link to="/profile" className="mt-4 text-sky-400 hover:text-sky-300 font-semibold">View Full Profile</Link>
                        </div>

                        {/* Main Content Area */}
                        <div className="md:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-6">
                            <Link to="/student/events" className="relative bg-gray-900/50 border border-gray-700 rounded-xl p-6 hover:border-sky-500 transition-all duration-300">
                                <BorderBeam size={100} duration={12} delay={10} />
                                <CalendarIcon />
                                <h3 className="text-xl font-bold">Events</h3>
                                <p className="text-gray-400">Discover upcoming events and workshops.</p>
                            </Link>
                            <Link to="/student/mentorship" className="relative bg-gray-900/50 border border-gray-700 rounded-xl p-6 hover:border-sky-500 transition-all duration-300">
                                <BorderBeam size={100} duration={12} delay={11} />
                                <UsersIcon />
                                <h3 className="text-xl font-bold">Mentorship</h3>
                                <p className="text-gray-400">Connect with mentors and grow your skills.</p>
                            </Link>
                            <Link to="/student/courses" className="relative bg-gray-900/50 border border-gray-700 rounded-xl p-6 hover:border-sky-500 transition-all duration-300">
                                <BorderBeam size={100} duration={12} delay={12} />
                                <BookOpenIcon />
                                <h3 className="text-xl font-bold">Courses</h3>
                                <p className="text-gray-400">Browse available courses and materials.</p>
                            </Link>
                            <Link to="/student/scholarship" className="relative bg-gray-900/50 border border-gray-700 rounded-xl p-6 hover:border-sky-500 transition-all duration-300">
                                <BorderBeam size={100} duration={12} delay={13} />
                                <AcademicCapIcon />
                                <h3 className="text-xl font-bold">Scholarships</h3>
                                <p className="text-gray-400">Find and apply for scholarships.</p>
                            </Link>
                            <Link to="/student/ask-doubt" className="relative sm:col-span-2 bg-gray-900/50 border border-gray-700 rounded-xl p-6 hover:border-sky-500 transition-all duration-300">
                                <BorderBeam size={150} duration={12} delay={14} />
                                <QuestionMarkCircleIcon />
                                <h3 className="text-xl font-bold">Ask Your Doubt</h3>
                                <p className="text-gray-400">Get your questions answered by peers and mentors.</p>
                            </Link>
                        </div>
                    </div>
                    <div className="mt-8"> 
                        <AlumniConnect />
                    </div>
                        {/* Certification Program Section */}
                        <div className="mt-8">
                            <div className="bg-gray-900/50 border border-gray-700 rounded-xl p-6 flex flex-col items-center text-center">
                                <h2 className="text-2xl font-bold mb-2 text-sky-400">Certification Program</h2>
                                <p className="text-gray-400 mb-4">Boost your career with our online certification programs. Get recognized for your skills!</p>
                                <button
                                    className="bg-sky-500 hover:bg-sky-600 text-white font-semibold py-2 px-6 rounded-full transition-all duration-300"
                                    onClick={() => window.open('https://www.coursera.org/', '_blank')}
                                >
                                    Get Certificate
                                </button>
                            </div>
                        </div>
                </div>

                {/* Footer */}
                <div className="mt-12">
                    <Footer />
                </div>
            </div>
        </>
    );
};

export default StudentDashboard;