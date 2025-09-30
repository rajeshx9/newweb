
import React from 'react';
import { useParams } from 'react-router-dom';
import { alumniData } from './AlumniConnect';

const AlumniProfile = () => {
  const { id } = useParams();
  const alumni = alumniData.find(a => a.id === Number(id));
  const [showMessageModal, setShowMessageModal] = React.useState(false);
  const [message, setMessage] = React.useState("");
  const [showToast, setShowToast] = React.useState(false);

  if (!alumni) {
    return <div className="text-white p-8">Alumni not found.</div>;
  }

  const handleConnect = () => {
    setShowToast(true);
    setTimeout(() => setShowToast(false), 2000);
  };

  const handleSendMessage = () => {
    setShowMessageModal(false);
    setMessage("");
    setShowToast(true);
    setTimeout(() => setShowToast(false), 2000);
  };

  return (
    <div className="min-h-screen bg-[#f3f6fb] flex flex-col items-center pb-12">
      {/* Banner */}
      <div className="w-full h-48 md:h-64 relative bg-gradient-to-r from-sky-400 to-blue-700">
        <img src={alumni.banner} alt="Banner" className="w-full h-full object-cover opacity-60" />
        <div className="absolute left-1/2 -bottom-16 transform -translate-x-1/2">
          <img src={alumni.profilePicture} alt={alumni.name} className="w-32 h-32 rounded-full border-4 border-white shadow-xl object-cover" />
        </div>
      </div>
      {/* Profile Card */}
      <div className="mt-20 w-full max-w-3xl bg-white rounded-xl shadow-lg p-8 flex flex-col items-center relative">
        <h1 className="text-3xl font-bold mb-2 sparkle-text text-gray-900">{alumni.name}</h1>
        <div className="text-lg text-gray-700 mb-1">{alumni.role} @ {alumni.currentCompany}</div>
        <div className="text-sm text-gray-500 mb-2">{alumni.institute} | Class of {alumni.passingYear}</div>
        <button
          className="absolute right-8 top-8 px-4 py-2 bg-sky-600 hover:bg-sky-700 text-white rounded-full font-semibold shadow transition"
          onClick={handleConnect}
        >
          Connect
        </button>
        <button
          className="absolute right-8 top-20 px-4 py-2 bg-gray-200 hover:bg-gray-300 text-sky-700 rounded-full font-semibold shadow transition"
          onClick={() => setShowMessageModal(true)}
        >
          Message
        </button>
        <div className="w-full mt-6">
          <h2 className="text-xl font-semibold mb-2 text-sky-600">About</h2>
          <p className="text-gray-700 mb-6">{alumni.bio}</p>
          <h2 className="text-xl font-semibold mb-2 text-sky-600">Skills</h2>
          <div className="flex flex-wrap gap-2 mb-6">
            {alumni.skills.map(skill => (
              <span key={skill} className="bg-sky-100 text-sky-700 text-xs px-3 py-1 rounded-full font-semibold border border-sky-300">{skill}</span>
            ))}
          </div>
          <h2 className="text-xl font-semibold mb-2 text-sky-600">Experience</h2>
          <ul className="list-none mb-2">
            {alumni.experience.map((exp, idx) => (
              <li key={idx} className="mb-2 p-3 rounded-lg bg-gray-50 border border-gray-200">
                <div className="font-semibold text-gray-900">{exp.company}</div>
                <div className="text-gray-700">{exp.role}</div>
                <div className="text-xs text-gray-500">{exp.duration}</div>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Toast Notification */}
      {showToast && (
        <div className="fixed top-8 right-8 bg-sky-600 text-white px-6 py-3 rounded shadow-lg z-50 animate-fade-in">Action successful!</div>
      )}

      {/* Message Modal */}
      {showMessageModal && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl p-8 shadow-lg w-full max-w-md">
            <h2 className="text-xl font-bold mb-4 text-sky-700">Send Message to {alumni.name}</h2>
            <textarea
              className="w-full h-32 p-3 border border-gray-300 rounded mb-4 focus:outline-none focus:border-sky-500"
              value={message}
              onChange={e => setMessage(e.target.value)}
              placeholder="Type your message..."
            />
            <div className="flex justify-end gap-2">
              <button
                className="px-4 py-2 bg-gray-200 rounded font-semibold text-gray-700"
                onClick={() => setShowMessageModal(false)}
              >Cancel</button>
              <button
                className="px-4 py-2 bg-sky-600 hover:bg-sky-700 text-white rounded font-semibold"
                onClick={handleSendMessage}
                disabled={!message.trim()}
              >Send</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AlumniProfile;

// Sparkle text effect styles
const sparkleStyle = `
.sparkle-text {
  background: linear-gradient(90deg, #fff 0%, #38bdf8 40%, #fff 60%, #38bdf8 100%);
  background-size: 200% 200%;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  text-fill-color: transparent;
  position: relative;
  animation: sparkle 2s linear infinite;
}
@keyframes sparkle {
  0% { background-position: 0% 50%; }
  100% { background-position: 100% 50%; }
}
`;

if (typeof document !== 'undefined') {
  const styleTag = document.createElement('style');
  styleTag.innerHTML = sparkleStyle;
  document.head.appendChild(styleTag);
}
