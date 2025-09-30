import React from 'react';
import { Link } from 'react-router-dom';
import { BorderBeam } from '../../components/common/BorderBeam.jsx';
import AnimatedBackground from '../../components/common/AnimatedBackground.jsx';
import './EventPage.css';

// --- Mock Data ---
const mockEvents = [
    {
        id: 1,
        title: 'AI & Machine Learning Workshop',
        description: 'An interactive workshop covering the fundamentals of AI and ML, with hands-on projects and real-world case studies.',
        type: 'online',
        time: '2025-10-20T14:00:00Z',
        joinLink: 'https://meet.google.com/xyz-abc-pqr',
        address: null,
        speaker: {
            name: 'Rohan Verma',
            institute: 'IIT Delhi',
            passoutYear: 2015,
            profilePicture: `https://api.dicebear.com/8.x/initials/svg?seed=Rohan%20Verma`,
            jobRole: 'AI Research Scientist',
            company: 'Microsoft Research'
        }
    },
    {
        id: 2,
        title: 'Startup Pitching Competition',
        description: 'Showcase your innovative startup ideas to a panel of venture capitalists and industry leaders. Win seed funding and mentorship.',
        type: 'offline',
        time: '2025-11-05T09:30:00Z',
        joinLink: null,
        address: 'Auditorium, Main Campus, MIT Ujjain',
        speaker: {
            name: 'Anjali Mehta',
            institute: 'IIM Ahmedabad',
            passoutYear: 2012,
            profilePicture: `https://api.dicebear.com/8.x/initials/svg?seed=Anjali%20Mehta`,
            jobRole: 'Venture Capitalist',
            company: 'Sequoia Capital'
        }
    },
    {
        id: 3,
        title: 'Design Thinking Masterclass',
        description: 'Learn the principles of design thinking and how to apply them to solve complex problems and drive innovation.',
        type: 'online',
        time: '2025-11-12T18:00:00Z',
        joinLink: 'https://meet.google.com/xyz-abc-pqr',
        address: null,
        speaker: {
            name: 'Siddharth Roy',
            institute: 'National Institute of Design',
            passoutYear: 2010,
            profilePicture: `https://api.dicebear.com/8.x/initials/svg?seed=Siddharth%20Roy`,
            jobRole: 'UX Design Lead',
            company: 'Adobe'
        }
    },
    {
        id: 4,
        title: 'Alumni Networking Meet',
        description: 'Connect with fellow alumni, share experiences, and build your professional network in an informal setting.',
        type: 'offline',
        time: '2025-11-25T17:00:00Z',
        joinLink: null,
        address: 'The Grand Hotel, New Delhi',
        speaker: {
            name: 'Alumni Association',
            institute: 'Your College',
            passoutYear: 'Various',
            profilePicture: `https://api.dicebear.com/8.x/initials/svg?seed=Alumni`,
            jobRole: 'Networking Event',
            company: 'All Industries'
        }
    },
    {
        id: 5,
        title: 'Blockchain & Web3 Explained',
        description: 'A deep dive into the world of blockchain, cryptocurrencies, and the next generation of the web.',
        type: 'online',
        time: '2025-12-02T16:00:00Z',
        joinLink: 'https://meet.google.com/xyz-abc-pqr',
        address: null,
        speaker: {
            name: 'Kavya Singh',
            institute: 'IIIT Hyderabad',
            passoutYear: 2019,
            profilePicture: `https://api.dicebear.com/8.x/initials/svg?seed=Kavya%20Singh`,
            jobRole: 'Blockchain Developer',
            company: 'Polygon'
        }
    },
    {
        id: 6,
        title: 'Career Guidance: Off-Campus Placements',
        description: 'Learn the strategies to crack off-campus job interviews and land your dream job in top tech companies.',
        type: 'online',
        time: '2025-12-10T19:00:00Z',
        joinLink: 'https://meet.google.com/xyz-abc-pqr',
        address: null,
        speaker: {
            name: 'Arjun Patel',
            institute: 'NIT Warangal',
            passoutYear: 2020,
            profilePicture: `https://api.dicebear.com/8.x/initials/svg?seed=Arjun%20Patel`,
            jobRole: 'Software Engineer',
            company: 'Atlassian'
        }
    },
    {
        id: 7,
        title: 'Entrepreneurship Conclave',
        description: 'A full-day event with talks from successful entrepreneurs, workshops, and networking opportunities.',
        type: 'offline',
        time: '2026-01-15T09:00:00Z',
        joinLink: null,
        address: 'Convention Center, Bangalore',
        speaker: {
            name: 'Multiple Speakers',
            institute: 'Various',
            passoutYear: 'N/A',
            profilePicture: `https://api.dicebear.com/8.x/initials/svg?seed=Conclave`,
            jobRole: 'Entrepreneurs & VCs',
            company: 'Startup Ecosystem'
        }
    },
    {
        id: 8,
        title: 'Introduction to Quantum Computing',
        description: 'Explore the fascinating world of quantum computing and its potential to revolutionize technology.',
        type: 'online',
        time: '2026-01-22T17:00:00Z',
        joinLink: 'https://meet.google.com/xyz-abc-pqr',
        address: null,
        speaker: {
            name: 'Dr. Meera Iyer',
            institute: 'IISc Bangalore',
            passoutYear: 2008,
            profilePicture: `https://api.dicebear.com/8.x/initials/svg?seed=Meera%20Iyer`,
            jobRole: 'Quantum Researcher',
            company: 'IBM Quantum'
        }
    }
];

// --- Helper to format date and time ---
const formatDateTime = (isoString) => {
    const date = new Date(isoString);
    const options = { year: 'numeric', month: 'long', day: 'numeric', hour: '2-digit', minute: '2-digit' };
    return date.toLocaleDateString(undefined, options);
};

// --- EventCard Component ---
const EventCard = ({ event }) => {
    return (
        <div className="relative bg-gray-900/50 border border-gray-700 rounded-xl overflow-hidden transform hover:-translate-y-2 transition-transform duration-300 ease-in-out">
            <BorderBeam size={200} duration={12} delay={Math.random() * 10} />
            {/* Speaker Info */}
            <Link to={`/users/${encodeURIComponent(event.speaker.name)}`}>
                <div className="p-6 bg-gray-900/70 hover:bg-gray-800/70 transition-colors">
                    <div className="flex items-center gap-4">
                        <img src={event.speaker.profilePicture} alt={event.speaker.name} className="w-16 h-16 rounded-full object-cover border-2 border-sky-500" />
                        <div>
                            <p className="font-bold text-lg text-white">{event.speaker.name}</p>
                            <p className="text-sm text-gray-400">{event.speaker.jobRole} at {event.speaker.company}</p>
                            <p className="text-xs text-gray-500">{event.speaker.institute} '{event.speaker.passoutYear}</p>
                        </div>
                    </div>
                </div>
            </Link>

            {/* Event Details */}
            <div className="p-6">
                <h3 className="text-2xl font-bold text-sky-400 mb-2">{event.title}</h3>
                <p className="text-gray-300 mb-4 text-sm">{event.description}</p>
                
                <div className="text-sm text-gray-400 space-y-2 mb-6">
                    <p><strong>Time:</strong> {formatDateTime(event.time)}</p>
                    {event.type === 'offline' && <p><strong>Venue:</strong> {event.address}</p>}
                </div>

                {/* Action Button */}
                <a 
                    href={event.type === 'online' ? event.joinLink : '#'}
                    target={event.type === 'online' ? '_blank' : '_self'}
                    rel="noopener noreferrer"
                    className="block w-full text-center px-4 py-3 bg-sky-600 text-white font-bold rounded-lg hover:bg-sky-700 transition-colors duration-300"
                >
                    {event.type === 'online' ? 'Join Now' : 'View Details'}
                </a>
            </div>
        </div>
    );
};

// --- Main EventsPage Component ---
const EventsPage = () => {
    return (
        <AnimatedBackground className="fixed-background">
            <div className="min-h-[calc(100vh-68px)] bg-black/80 text-white p-4 sm:p-8">
                <div className="max-w-7xl mx-auto">
                    <h1 className="text-4xl font-bold mb-8 text-center">Upcoming Events</h1>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        {mockEvents.map(event => (
                            <EventCard key={event.id} event={event} />
                        ))}
                    </div>
                </div>
            </div>
        </AnimatedBackground>
    );
};

export default EventsPage;