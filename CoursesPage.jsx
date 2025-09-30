import React, { useState } from 'react';
import { BorderBeam } from '../../components/common/BorderBeam.jsx';

const initialCourses = [
    { id: 1, title: 'React Bootcamp', type: 'Bootcamp', description: 'Learn React from scratch with hands-on projects.', joined: true, link: 'https://react.dev/' },
    { id: 2, title: 'JavaScript Essentials', type: 'Course', description: 'Master the fundamentals of JavaScript.', joined: false, link: 'https://javascript.info/' },
    { id: 3, title: 'Python for Beginners', type: 'Course', description: 'Start your Python journey here.', joined: true, link: 'https://www.learnpython.org/' },
    { id: 4, title: 'Fullstack Bootcamp', type: 'Bootcamp', description: 'Become a fullstack developer.', joined: false, link: 'https://www.freecodecamp.org/' },
    { id: 5, title: 'Data Structures', type: 'Course', description: 'Learn core data structures and algorithms.', joined: false, link: 'https://www.geeksforgeeks.org/data-structures/' },
    { id: 6, title: 'Web Design Fundamentals', type: 'Course', description: 'Basics of web design and UI/UX.', joined: false, link: 'https://www.w3schools.com/whatis/' },
    { id: 7, title: 'Machine Learning Intro', type: 'Course', description: 'Get started with machine learning.', joined: false, link: 'https://www.coursera.org/learn/machine-learning' },
    { id: 8, title: 'Cloud Computing Basics', type: 'Course', description: 'Introduction to cloud technologies.', joined: false, link: 'https://aws.amazon.com/training/' },
    { id: 9, title: 'Cybersecurity Essentials', type: 'Course', description: 'Learn the basics of cybersecurity.', joined: false, link: 'https://www.cybrary.it/' },
    { id: 10, title: 'Mobile App Development', type: 'Bootcamp', description: 'Build your first mobile app.', joined: false, link: 'https://developer.android.com/courses' },
    { id: 11, title: 'DevOps Foundations', type: 'Course', description: 'Understand DevOps principles.', joined: false, link: 'https://www.edx.org/learn/devops' },
    { id: 12, title: 'AI for Everyone', type: 'Course', description: 'Non-technical intro to AI.', joined: false, link: 'https://www.coursera.org/learn/ai-for-everyone' },
];

const youtubeVideos = [
    { id: 1, title: 'React Crash Course', url: 'https://www.youtube.com/watch?v=w7ejDZ8SWv8' },
    { id: 2, title: 'JavaScript Tutorial', url: 'https://www.youtube.com/watch?v=PkZNo7MFNFg' },
    { id: 3, title: 'Python Tutorial for Beginners', url: 'https://www.youtube.com/watch?v=_uQrJ0TkZlc' },
    { id: 4, title: 'Data Structures in JS', url: 'https://www.youtube.com/watch?v=RBSGKlAvoiM' },
    { id: 5, title: 'Web Design for Beginners', url: 'https://www.youtube.com/watch?v=3JluqTojuME' },
    { id: 6, title: 'Machine Learning Basics', url: 'https://www.youtube.com/watch?v=Gv9_4yMHFhI' },
    { id: 7, title: 'Cloud Computing Explained', url: 'https://www.youtube.com/watch?v=2LaAJq1lB1Q' },
    { id: 8, title: 'Cybersecurity Crash Course', url: 'https://www.youtube.com/watch?v=inWWhr5tnEA' },
    { id: 9, title: 'Mobile App Dev Tutorial', url: 'https://www.youtube.com/watch?v=F9UC9DY-vIU' },
    { id: 10, title: 'DevOps Introduction', url: 'https://www.youtube.com/watch?v=0yWAtQ6pG3g' },
    { id: 11, title: 'AI for Everyone', url: 'https://www.youtube.com/watch?v=5qBQn5z4pBw' },
    { id: 12, title: 'Fullstack Development', url: 'https://www.youtube.com/watch?v=ENrzD9HAZK4' },
];

const CoursesPage = () => {
    const [search, setSearch] = useState('');
    const [courses, setCourses] = useState(initialCourses);
    const [showMoreJoined, setShowMoreJoined] = useState(false);
    const [showMoreAvailable, setShowMoreAvailable] = useState(false);
    const [showMoreVideos, setShowMoreVideos] = useState(false);

    const filteredCourses = courses.filter(course =>
        course.title.toLowerCase().includes(search.toLowerCase()) ||
        course.type.toLowerCase().includes(search.toLowerCase())
    );
    const joinedCourses = filteredCourses.filter(course => course.joined);
    const availableCourses = filteredCourses.filter(course => !course.joined);

    const handleJoin = (id) => {
        setCourses(prev => prev.map(course =>
            course.id === id ? { ...course, joined: true } : course
        ));
    };

    return (
        <div className="min-h-[calc(100vh-68px)] bg-black/80 text-white p-4 sm:p-8">
            <div className="max-w-7xl mx-auto">
                <h1 className="text-3xl font-bold mb-2">Courses & Bootcamps</h1>
                <p className="text-gray-400 mb-6">Browse, search, and join courses or bootcamps. Watch recommended YouTube tutorials!</p>

                {/* Search Bar */}
                <div className="mb-8">
                    <input
                        type="text"
                        value={search}
                        onChange={e => setSearch(e.target.value)}
                        placeholder="Search courses or bootcamps..."
                        className="w-full sm:w-96 px-4 py-2 rounded-lg bg-gray-900/70 border border-gray-700 text-white focus:outline-none focus:border-sky-500"
                    />
                </div>

                {/* Joined Courses */}
                <div className="mb-10">
                    <h2 className="text-xl font-semibold mb-4">Your Joined Courses</h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                        {joinedCourses.length === 0 && <p className="text-gray-500">No joined courses yet.</p>}
                        {(showMoreJoined ? joinedCourses : joinedCourses.slice(0, 3)).map(course => (
                            <div key={course.id} className="relative bg-gray-900/50 border border-sky-600 rounded-xl p-6 flex flex-col gap-2">
                                <BorderBeam size={80} duration={10} delay={course.id * 2} />
                                <h3 className="text-lg font-bold text-sky-400">{course.title}</h3>
                                <span className="text-xs bg-sky-700/40 text-sky-200 px-2 py-1 rounded-full w-fit">{course.type}</span>
                                <p className="text-gray-300 text-sm">{course.description}</p>
                                <a href={course.link} target="_blank" rel="noopener noreferrer" className="mt-2 text-sky-400 hover:text-sky-300 font-semibold">Go to Course</a>
                            </div>
                        ))}
                    </div>
                    {!showMoreJoined && joinedCourses.length > 3 && (
                        <div className="flex justify-center mt-4">
                            <button onClick={() => setShowMoreJoined(true)} className="px-6 py-2 rounded bg-sky-600 text-white font-semibold hover:bg-sky-500 transition">Load More</button>
                        </div>
                    )}
                </div>

                {/* Available Courses & Bootcamps */}
                <div className="mb-10">
                    <h2 className="text-xl font-semibold mb-4">Available Courses & Bootcamps</h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                        {availableCourses.length === 0 && <p className="text-gray-500">No courses found.</p>}
                        {(showMoreAvailable ? availableCourses : availableCourses.slice(0, 3)).map(course => (
                            <div key={course.id} className="relative bg-gray-900/50 border border-gray-700 rounded-xl p-6 flex flex-col gap-2 hover:border-sky-500 transition-all duration-300">
                                <BorderBeam size={80} duration={10} delay={course.id * 2} />
                                <h3 className="text-lg font-bold text-sky-400">{course.title}</h3>
                                <span className="text-xs bg-sky-700/40 text-sky-200 px-2 py-1 rounded-full w-fit">{course.type}</span>
                                <p className="text-gray-300 text-sm">{course.description}</p>
                                <a href={course.link} target="_blank" rel="noopener noreferrer" className="mt-2 text-sky-400 hover:text-sky-300 font-semibold">Go to Course</a>
                                <button onClick={() => handleJoin(course.id)} className="mt-2 px-4 py-1 rounded bg-sky-600 text-white font-semibold hover:bg-sky-500 transition">Join</button>
                            </div>
                        ))}
                    </div>
                    {!showMoreAvailable && availableCourses.length > 3 && (
                        <div className="flex justify-center mt-4">
                            <button onClick={() => setShowMoreAvailable(true)} className="px-6 py-2 rounded bg-sky-600 text-white font-semibold hover:bg-sky-500 transition">Load More</button>
                        </div>
                    )}
                </div>

                {/* YouTube Videos & Links */}
                <div className="mb-10">
                    <h2 className="text-xl font-semibold mb-4">Recommended YouTube Videos</h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                        {(showMoreVideos ? youtubeVideos : youtubeVideos.slice(0, 3)).map(video => (
                            <div key={video.id} className="relative bg-gray-900/50 border border-gray-700 rounded-xl p-6 flex flex-col gap-2 hover:border-sky-500 transition-all duration-300">
                                <BorderBeam size={80} duration={10} delay={video.id * 2} />
                                <h3 className="text-lg font-bold text-sky-400">{video.title}</h3>
                                <a href={video.url} target="_blank" rel="noopener noreferrer" className="mt-2 text-sky-400 hover:text-sky-300 font-semibold">Watch on YouTube</a>
                            </div>
                        ))}
                    </div>
                    {!showMoreVideos && youtubeVideos.length > 3 && (
                        <div className="flex justify-center mt-4">
                            <button onClick={() => setShowMoreVideos(true)} className="px-6 py-2 rounded bg-sky-600 text-white font-semibold hover:bg-sky-500 transition">Load More</button>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default CoursesPage;
