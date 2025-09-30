
import React from 'react';
import ScholarshipCard from '../../components/ui/ScholarshipCard';

const scholarships = [
    // Government Internships
    {
        title: 'National Science Internship',
        description: 'A prestigious government internship for students interested in scientific research. Offers hands-on experience in national labs and research centers.',
        eligibility: 'Undergraduate students in science streams with minimum 70% marks.',
        steps: 'Register on the official portal, upload documents, clear online test, attend interview.',
        link: 'https://govscienceintern.in',
        category: 'Government Internship',
    },
    {
        title: 'Digital India Internship',
        description: 'Internship under the Ministry of Electronics & IT, focusing on digital transformation projects.',
        eligibility: 'Students in Computer Science, IT, or related fields.',
        steps: 'Fill online form, submit project proposal, selection by committee.',
        link: 'https://digitalindiainternship.in',
        category: 'Government Internship',
    },
    {
        title: 'ISRO Student Internship',
        description: 'Work with ISRO scientists on space technology and satellite projects.',
        eligibility: 'Engineering students (Aerospace, Mechanical, Electronics).',
        steps: 'Apply online, submit academic transcripts, interview.',
        link: 'https://isro.gov.in/internship',
        category: 'Government Internship',
    },
    {
        title: 'RBI Summer Internship',
        description: 'Internship at Reserve Bank of India for economics and finance students.',
        eligibility: 'Postgraduate students in Economics, Finance, or Management.',
        steps: 'Online application, written test, interview.',
        link: 'https://rbi.org.in/internship',
        category: 'Government Internship',
    },
    {
        title: 'DRDO Research Internship',
        description: 'Internship at Defence Research and Development Organisation for research-oriented students.',
        eligibility: 'Final year engineering and science students.',
        steps: 'Apply on DRDO portal, submit research proposal, interview.',
        link: 'https://drdo.gov.in/internship',
        category: 'Government Internship',
    },
    {
        title: 'Indian Railways Internship',
        description: 'Internship program for students in civil, mechanical, and electrical engineering.',
        eligibility: 'Engineering students in relevant branches.',
        steps: 'Online registration, document verification, selection.',
        link: 'https://indianrailways.gov.in/internship',
        category: 'Government Internship',
    },
    // Private Company Internships
    {
        title: 'Google Summer Internship',
        description: 'Work on real-world projects with Google engineers. Stipend and mentorship provided.',
        eligibility: 'Students in Computer Science or related fields.',
        steps: 'Apply via Google Careers, coding test, interviews.',
        link: 'https://careers.google.com/internships',
        category: 'Private Company Internship',
    },
    {
        title: 'Microsoft Explore Internship',
        description: 'Internship for first and second-year students to explore software engineering.',
        eligibility: 'First/second-year students in CS/IT.',
        steps: 'Online application, coding challenge, interview.',
        link: 'https://careers.microsoft.com/internships',
        category: 'Private Company Internship',
    },
    {
        title: 'Amazon Operations Internship',
        description: 'Internship in Amazon operations, supply chain, and logistics.',
        eligibility: 'Students in management, engineering, or logistics.',
        steps: 'Apply online, assessment, interview.',
        link: 'https://www.amazon.jobs/en/internships',
        category: 'Private Company Internship',
    },
    {
        title: 'Tata Consultancy Services Internship',
        description: 'Internship in IT services, consulting, and business solutions.',
        eligibility: 'Students in engineering, IT, or business.',
        steps: 'Register on TCS portal, online test, interview.',
        link: 'https://nextstep.tcs.com/internship',
        category: 'Private Company Internship',
    },
    {
        title: 'Infosys InStep Internship',
        description: 'Global internship program at Infosys for students in technology and business.',
        eligibility: 'Students in engineering, management, or design.',
        steps: 'Online application, interview.',
        link: 'https://www.infosys.com/instep',
        category: 'Private Company Internship',
    },
    {
        title: 'Reliance Industries Internship',
        description: 'Internship in energy, petrochemicals, textiles, retail, and telecom.',
        eligibility: 'Students in engineering, science, or management.',
        steps: 'Apply online, selection process.',
        link: 'https://www.ril.com/careers/internships.aspx',
        category: 'Private Company Internship',
    },
    // Bank & Govt Company Internships
    {
        title: 'SBI Youth for India Internship',
        description: 'Internship program by State Bank of India for rural development projects.',
        eligibility: 'Graduates and postgraduates in any discipline.',
        steps: 'Online application, essay, interview.',
        link: 'https://youthforindia.org',
        category: 'Bank/Govt Company Internship',
    },
    {
        title: 'LIC Internship',
        description: 'Internship at Life Insurance Corporation of India for students interested in insurance and finance.',
        eligibility: 'Students in finance, management, or related fields.',
        steps: 'Apply on LIC portal, interview.',
        link: 'https://licindia.in/internship',
        category: 'Bank/Govt Company Internship',
    },
    {
        title: 'ONGC Internship',
        description: 'Internship at Oil and Natural Gas Corporation for engineering and science students.',
        eligibility: 'Engineering and science students.',
        steps: 'Online application, selection process.',
        link: 'https://ongcindia.com/internship',
        category: 'Bank/Govt Company Internship',
    },
    {
        title: 'Bank of Baroda Internship',
        description: 'Internship for students interested in banking and finance.',
        eligibility: 'Students in commerce, finance, or management.',
        steps: 'Apply online, interview.',
        link: 'https://bankofbaroda.in/internship',
        category: 'Bank/Govt Company Internship',
    },
    {
        title: 'BHEL Internship',
        description: 'Internship at Bharat Heavy Electricals Limited for engineering students.',
        eligibility: 'Engineering students in electrical, mechanical, or civil.',
        steps: 'Apply on BHEL portal, interview.',
        link: 'https://bhel.com/internship',
        category: 'Bank/Govt Company Internship',
    },
    {
        title: 'GAIL Internship',
        description: 'Internship at Gas Authority of India Limited for students in chemical and mechanical engineering.',
        eligibility: 'Engineering students in chemical/mechanical.',
        steps: 'Online application, interview.',
        link: 'https://gailonline.com/internship',
        category: 'Bank/Govt Company Internship',
    },
    // More Private Company Internships
    {
        title: 'Wipro Internship',
        description: 'Internship in IT, consulting, and business process services at Wipro.',
        eligibility: 'Students in engineering, IT, or business.',
        steps: 'Apply online, assessment, interview.',
        link: 'https://careers.wipro.com/internships',
        category: 'Private Company Internship',
    },
    {
        title: 'HDFC Bank Internship',
        description: 'Internship at HDFC Bank for students interested in banking and finance.',
        eligibility: 'Students in commerce, finance, or management.',
        steps: 'Apply online, interview.',
        link: 'https://hdfcbank.com/internship',
        category: 'Bank/Govt Company Internship',
    },
    {
        title: 'ICICI Bank Internship',
        description: 'Internship at ICICI Bank for students interested in banking and finance.',
        eligibility: 'Students in commerce, finance, or management.',
        steps: 'Apply online, interview.',
        link: 'https://icicibank.com/internship',
        category: 'Bank/Govt Company Internship',
    },
    {
        title: 'Axis Bank Internship',
        description: 'Internship at Axis Bank for students interested in banking and finance.',
        eligibility: 'Students in commerce, finance, or management.',
        steps: 'Apply online, interview.',
        link: 'https://axisbank.com/internship',
        category: 'Bank/Govt Company Internship',
    },
    {
        title: 'Capgemini Internship',
        description: 'Internship in IT consulting and services at Capgemini.',
        eligibility: 'Students in engineering, IT, or business.',
        steps: 'Apply online, assessment, interview.',
        link: 'https://www.capgemini.com/internships',
        category: 'Private Company Internship',
    },
];

const categories = [
    'Government Internship',
    'Private Company Internship',
    'Bank/Govt Company Internship',
];

const ScholarshipPage = () => {
    return (
        <div className="min-h-screen bg-gradient-to-br from-indigo-900 via-purple-900 to-black py-10 px-4">
            <h1 className="text-4xl font-extrabold text-center text-white mb-6">Internship & Scholarship Opportunities</h1>
            <p className="text-center text-lg text-gray-200 mb-10">Explore top internships and scholarships. Click on Apply Now to visit the official site.</p>
            {categories.map((cat) => (
                <div key={cat} className="mb-12">
                    <h2 className="text-2xl font-bold text-yellow-400 mb-4">{cat}</h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
                        {scholarships.filter(s => s.category === cat).map((sch, idx) => (
                            <ScholarshipCard key={sch.title + idx} {...sch} />
                        ))}
                    </div>
                </div>
            ))}
        </div>
    );
};

export default ScholarshipPage;
