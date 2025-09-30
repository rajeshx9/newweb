
import React, { useState } from 'react';
import MentorCard from '../../components/ui/MentorCard';
import MentorshipSession from '../../components/ui/MentorshipSession';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const mentors = [
    { id: 1, name: 'Rajesh Patidar', expertise: 'Career Advice', college: 'IIT Bombay', profilePicture: 'https://randomuser.me/api/portraits/men/68.jpg' },
    { id: 2, name: 'Raj Tiwari', expertise: 'Technical Skills', college: 'MIT', profilePicture: 'https://randomuser.me/api/portraits/men/32.jpg' },
    { id: 3, name: 'Divyansh Chohan', expertise: 'Interview Prep', college: 'IIT Bombay', profilePicture: 'https://randomuser.me/api/portraits/men/45.jpg' },
    { id: 4, name: 'Chitranshi Bhati', expertise: 'Technical Skills', college: 'MIT', profilePicture: 'https://randomuser.me/api/portraits/women/44.jpg' },
    { id: 5, name: 'Abhay Sahu', expertise: 'Career Advice', college: 'IIT Patna', profilePicture: 'https://randomuser.me/api/portraits/men/11.jpg' },
    { id: 6, name: 'Akshay Jaiswal', expertise: 'Interview Prep', college: 'NIT Bhopal', profilePicture: 'https://randomuser.me/api/portraits/men/23.jpg' },
];

const sessions = [
    {
        title: 'React Hooks Deep Dive',
        mentorName: 'John Doe',
        date: 'October 15, 2025',
        time: '3:00 PM'
    },
    {
        title: 'Building REST APIs with Node.js',
        mentorName: 'Jane Smith',
        date: 'October 20, 2025',
        time: '5:00 PM'
    },
    {
        title: 'GraphQL for Beginners',
        mentorName: 'Rajesh Patidar',
        date: 'October 22, 2025',
        time: '4:00 PM'
    },
    {
        title: 'Advanced CSS Techniques',
        mentorName: 'Chitranshi Bhati',
        date: 'October 25, 2025',
        time: '2:00 PM'
    },
    {
        title: 'Data Structures and Algorithms',
        mentorName: 'Divyansh Chohan',
        date: 'October 28, 2025',
        time: '6:00 PM'
    },
    {
        title: 'System Design Fundamentals',
        mentorName: 'Raj Tiwari',
        date: 'November 2, 2025',
        time: '5:00 PM'
    },
    {
        title: 'DevOps and CI/CD',
        mentorName: 'Abhay Sahu',
        date: 'November 5, 2025',
        time: '3:00 PM'
    }
];

const categories = ['All', 'Career Advice', 'Technical Skills', 'Interview Prep'];

const MentorshipPage = () => {
    const [filter, setFilter] = useState('All');
    const [view, setView] = useState('upcoming');
    const [joinedSessions, setJoinedSessions] = useState([]);

    const filteredMentors = filter === 'All' ? mentors : mentors.filter(m => m.expertise === filter);

    const scrollRef = React.useRef(null);

    const scroll = (direction) => {
        if (scrollRef.current) {
            scrollRef.current.scrollBy({ left: direction * 300, behavior: 'smooth' });
        }
    };

    const handleJoinSession = (session) => {
        setJoinedSessions(prevSessions => [...prevSessions, session]);
        alert('Successfully joined session!');
    };

    const handleScheduleSession = (e) => {
        e.preventDefault();
        const form = e.target;
        const newSession = {
            title: 'Mentorship Session',
            mentorName: form.mentor.value,
            date: form.date.value,
            time: form.time.value,
        };
        setJoinedSessions(prevSessions => [...prevSessions, newSession]);
        alert('Successfully scheduled and joined session!');
        form.reset();
    };

    return (
        <div className="text-white p-8 bg-gray-900 min-h-screen">
            <div className="max-w-7xl mx-auto">
                <h1 className="text-4xl font-bold mb-8 text-sky-400">Mentorship Hub</h1>

                <section>
                    <h2 className="text-3xl font-semibold mb-6">Available Mentors</h2>
                    
                    {/* Category Filters */}
                    <div className="flex flex-wrap gap-2 mb-4">
                        {categories.map(category => (
                            <button
                                key={category}
                                onClick={() => setFilter(category)}
                                className={`px-3 py-1 text-sm font-semibold rounded-full transition-all duration-300 ${filter === category ? 'bg-sky-600 text-white' : 'bg-gray-700 hover:bg-gray-600 text-gray-300'}`}>
                                {category}
                            </button>
                        ))}
                    </div>

                    {/* Mentor Carousel */}
                    <div className="relative">
                        <div ref={scrollRef} className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide">
                            {filteredMentors.map(mentor => (
                                <MentorCard key={mentor.id} mentor={mentor} />
                            ))}
                        </div>
                        <button onClick={() => scroll(-1)} className="absolute top-1/2 -left-4 -translate-y-1/2 bg-gray-800/50 hover:bg-gray-700 rounded-full p-2 transition-all duration-300"><ChevronLeft size={20} /></button>
                        <button onClick={() => scroll(1)} className="absolute top-1/2 -right-4 -translate-y-1/2 bg-gray-800/50 hover:bg-gray-700 rounded-full p-2 transition-all duration-300"><ChevronRight size={20} /></button>
                    </div>
                </section>

                <section className="mt-12">
                    <div className="flex items-center justify-between mb-6">
                        <h2 className="text-3xl font-semibold">Sessions</h2>
                        <div className="flex gap-2">
                            <button
                                onClick={() => setView('upcoming')}
                                className={`px-3 py-1 text-sm font-semibold rounded-full transition-all duration-300 ${view === 'upcoming' ? 'bg-sky-600 text-white' : 'bg-gray-700 hover:bg-gray-600 text-gray-300'}`}
                            >
                                Upcoming Sessions
                            </button>
                            <button
                                onClick={() => setView('joined')}
                                className={`px-3 py-1 text-sm font-semibold rounded-full transition-all duration-300 ${view === 'joined' ? 'bg-sky-600 text-white' : 'bg-gray-700 hover:bg-gray-600 text-gray-300'}`}
                            >
                                Joined Sessions
                            </button>
                        </div>
                    </div>
                    <div className="space-y-6">
                        {view === 'upcoming' && sessions.map((session, index) => (
                            <MentorshipSession key={index} session={session} onJoin={handleJoinSession} />
                        ))}
                        {view === 'joined' && (
                            joinedSessions.length > 0 ? (
                                joinedSessions.map((session, index) => (
                                    <MentorshipSession key={index} session={session} isJoined={true} />
                                ))
                            ) : (
                                <div className="text-center py-8 text-gray-500">
                                    You haven't joined any sessions yet.
                                </div>
                            )
                        )}
                    </div>
                </section>

                {/* Schedule a Session Form */}
                <section className="mt-12">
                    <h2 className="text-3xl font-semibold mb-6">Schedule a Session</h2>
                    <div className="bg-gray-800/50 border border-gray-700 rounded-lg p-8">
                        <form onSubmit={handleScheduleSession}>
                            <div className="grid md:grid-cols-3 gap-6">
                                <div>
                                    <label htmlFor="mentor" className="block text-sm font-medium text-gray-300 mb-2">Select Mentor</label>
                                    <select id="mentor" name="mentor" required className="w-full bg-gray-700 border-gray-600 text-white rounded-md p-2 focus:ring-sky-500 focus:border-sky-500">
                                        {mentors.map(mentor => (
                                            <option key={mentor.id} value={mentor.name}>{mentor.name} - {mentor.expertise}</option>
                                        ))}
                                    </select>
                                </div>
                                <div>
                                    <label htmlFor="date" className="block text-sm font-medium text-gray-300 mb-2">Select Date</label>
                                    <input type="date" id="date" name="date" required className="w-full bg-gray-700 border-gray-600 text-white rounded-md p-2 focus:ring-sky-500 focus:border-sky-500" />
                                </div>
                                <div>
                                    <label htmlFor="time" className="block text-sm font-medium text-gray-300 mb-2">Select Time</label>
                                    <input type="time" id="time" name="time" required className="w-full bg-gray-700 border-gray-600 text-white rounded-md p-2 focus:ring-sky-500 focus:border-sky-500" />
                                </div>
                            </div>
                            <div className="mt-6">
                                <button type="submit" className="w-full bg-sky-600 hover:bg-sky-700 text-white font-bold py-2 px-4 rounded-md transition-all duration-300">
                                    Schedule Session
                                </button>
                            </div>
                        </form>
                    </div>
                </section>

                {/* Testimonials */}
                <section className="mt-12">
                    <h2 className="text-3xl font-semibold mb-6">What students are saying</h2>
                    <div className="grid md:grid-cols-2 gap-6">
                        <div className="bg-gray-800/50 border border-gray-700 rounded-lg p-6">
                            <p className="text-gray-400 italic">"The mentorship session was incredibly helpful. I feel much more confident about my career path."</p>
                            <p className="text-right text-sky-400 text-sm mt-2">- Alex</p>
                        </div>
                        <div className="bg-gray-800/50 border border-gray-700 rounded-lg p-6">
                            <p className="text-gray-400 italic">"I got practical advice that I could apply immediately. My mentor was very supportive."</p>
                            <p className="text-right text-sky-400 text-sm mt-2">- Sarah</p>
                        </div>
                    </div>
                </section>

                {/* Gamification */}
                <section className="mt-12">
                    <h2 className="text-3xl font-semibold mb-6">Your Mentorship Journey</h2>
                    <div className="bg-gray-800/50 border border-gray-700 rounded-lg p-6">
                        <div className="w-full bg-gray-700 rounded-full h-4">
                            <div className="bg-sky-600 h-4 rounded-full" style={{ width: '45%' }}></div>
                        </div>
                        <p className="text-gray-400 text-sm mt-2">You've completed 2 of 5 recommended sessions. Keep it up!</p>
                    </div>
                </section>
            </div>
        </div>
    );
};

export default MentorshipPage;
