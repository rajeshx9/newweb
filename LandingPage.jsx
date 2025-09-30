import React from 'react';
import { Link } from 'react-router-dom';
import Button from '../components/common/Button';
import { InstagramIcon, LinkedinIcon, TwitterIcon } from '../components/icons/SocialIcons.jsx';
import AnimatedBackground from '../components/common/AnimatedBackground';
import { BorderBeam } from '../components/common/BorderBeam.jsx';
import Shuffle from '../components/common/Shuffle';

const testimonials = [
  {
    name: 'Sarah L.',
    role: 'Software Engineer, Class of 2018',
    avatar: 'https://i.pravatar.cc/150?img=1',
    review: "This platform has been an incredible resource for networking. "
  },
  {
    name: 'Michael B.',
    role: 'Product Manager, Class of 2015',
    avatar: 'https://i.pravatar.cc/150?img=32',
    review: "The mentorship program is top-notch. "
  },
  {
    name: 'Jessica P.',
    role: 'UX Designer, Class of 2020',
    avatar: 'https://i.pravatar.cc/150?img=5',
    review: "I found my first job through a posting on the job board. "
  },
  {
    name: 'David H.',
    role: 'Founder & CEO, Class of 2012',
    avatar: 'https://i.pravatar.cc/150?img=14',
    review: "As a founder, connecting with fellow alumni has opened doors for partnerships  and collaborations I wouldn't have found otherwise."
  },
];

const LandingPage = () => {
  return (
    <>
      {/* Hero Section */}
      <div className="relative h-[calc(100vh-68px)] flex items-center justify-center overflow-hidden">
        {/* Background Image */}
        <img
          src="/src/assets/bg.png"
          alt="Alumni meetup"
          className="absolute inset-0 w-full h-full object-cover filter blur-sm"
        />
        {/* Overlay */}
        <div className="absolute inset-0 bg-black/60"></div>

        {/* Content */}
        <div className="relative z-10 text-center px-4">
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight sparkle-text">
            Connect Grow<br/>EmPower
          </h1>
          <div className="mt-6 text-lg md:text-xl text-gray-200 max-w-3xl mx-auto font-bold tracking-wide">
            <Shuffle
              text="Your INtelligent Gateway to a Thriving Alumni Network"
              shuffleDirection="right"
              duration={0.35}
              shuffleTimes={1}
              ease="power3.out"
              stagger={0.03}
              threshold={0.1}
              triggerOnce={true}
            />
          </div>
          <div className="mt-10">
            <Link to="/register">
              <Button size="lg" variant="rainbow">Explore Your Nexus</Button>
            </Link>
          </div>
        </div>
      </div>

      
        {/* Features Section */}
        <div className="bg-black/70 py-20 sm:py-28">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mx-auto max-w-2xl lg:text-center">
              <h2 className="text-base font-semibold leading-7 text-sky-400">What We Offer</h2>
              <p className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Everything you need to reconnect and grow
              </p>
              <p className="mt-6 text-lg leading-8 text-gray-400">
                Our platform provides a comprehensive suite of tools to empower our alumni community.
              </p>
            </div>
            <div className="mx-auto mt-16 max-w-2xl sm:mt-20 lg:mt-24 lg:max-w-none">
              <div className="grid grid-cols-1 gap-x-8 gap-y-16 lg:grid-cols-2 lg:gap-y-16">
                {/* Event Card */}
                <div className="relative rounded-xl border border-white/10 bg-gray-900/70 p-6 shadow-2xl shadow-sky-500/10">
                  <BorderBeam size={150} duration={8} delay={0} />
                  <Link to="/register" className="group">
                    <div className="flex items-center gap-x-6">
                      <div className="flex h-12 w-12 flex-none items-center justify-center rounded-lg bg-gray-800 group-hover:bg-gray-700 transition-colors">
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="h-6 w-6 text-sky-400">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0h18M12 12.75h.008v.008H12v-.008z" />
                        </svg>
                      </div>
                      <h3 className="text-base font-semibold leading-7 text-white">Events</h3>
                    </div>
                    <p className="mt-4 flex-auto text-gray-400">Stay updated with the latest alumni meetups, webinars, and networking events.</p>
                  </Link>
                </div>

                {/* Mentorship Card */}
                <div className="relative rounded-xl border border-white/10 bg-gray-900/70 p-6 shadow-2xl shadow-sky-500/10">
                  <BorderBeam size={150} duration={8} delay={2} />
                  <Link to="/register" className="group">
                    <div className="flex items-center gap-x-6">
                      <div className="flex h-12 w-12 flex-none items-center justify-center rounded-lg bg-gray-800 group-hover:bg-gray-700 transition-colors">
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="h-6 w-6 text-sky-400">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M18 18.72a9.094 9.094 0 003.741-.479 3 3 0 00-4.682-2.72m-7.5-2.28a4.5 4.5 0 00-1.38 2.16l-2.252 8.654a.75.75 0 00.938.938l8.654-2.252a4.5 4.5 0 002.16-1.38m-7.5-2.28l-3.75-3.75a1.125 1.125 0 010-1.591l9-9a1.125 1.125 0 011.591 0l3.75 3.75a1.125 1.125 0 010 1.591l-9 9z" />
                        </svg>
                      </div>
                      <h3 className="text-base font-semibold leading-7 text-white">Mentorship Sessions</h3>
                    </div>
                    <p className="mt-4 flex-auto text-gray-400">Connect with experienced alumni for invaluable career guidance and support.</p>
                  </Link>
                </div>

                {/* Courses Card */}
                <div className="relative rounded-xl border border-white/10 bg-gray-900/70 p-6 shadow-2xl shadow-sky-500/10">
                  <BorderBeam size={150} duration={8} delay={4} />
                  <Link to="/register" className="group">
                    <div className="flex items-center gap-x-6">
                      <div className="flex h-12 w-12 flex-none items-center justify-center rounded-lg bg-gray-800 group-hover:bg-gray-700 transition-colors">
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="h-6 w-6 text-sky-400">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25" />
                        </svg>
                      </div>
                      <h3 className="text-base font-semibold leading-7 text-white">Courses</h3>
                    </div>
                    <p className="mt-4 flex-auto text-gray-400">Access exclusive courses and workshops to upskill and advance your career.</p>
                  </Link>
                </div>

                {/* Donate Card */}
                <div className="relative rounded-xl border border-white/10 bg-gray-900/70 p-6 shadow-2xl shadow-sky-500/10">
                  <BorderBeam size={150} duration={8} delay={6} />
                  <Link to="/register" className="group">
                    <div className="flex items-center gap-x-6">
                      <div className="flex h-12 w-12 flex-none items-center justify-center rounded-lg bg-gray-800 group-hover:bg-gray-700 transition-colors">
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="h-6 w-6 text-sky-400">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M21 11.25v8.25a1.5 1.5 0 01-1.5 1.5H5.25a1.5 1.5 0 01-1.5-1.5v-8.25M12 4.875A2.625 2.625 0 1012 10.125 2.625 2.625 0 0012 4.875z" />
                          <path strokeLinecap="round" strokeLinejoin="round" d="M12 10.125v1.875m-3.75-3.75h7.5" />
                        </svg>
                      </div>
                      <h3 className="text-base font-semibold leading-7 text-white">Donate</h3>
                    </div>
                    <p className="mt-4 flex-auto text-gray-400">Support your alma mater and contribute to the success of future generations.</p>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
            <AnimatedBackground>
        {/* Alumni Say Section */}
        <div className="bg-black/70 py-20 sm:py-28">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
                What Our Alumni Say
              </h2>
              <p className="mt-6 text-lg leading-8 text-gray-400">
                Hear from those who have walked the halls before you.
              </p>
            </div>
          </div>
          <div className="relative mt-16 overflow-hidden group">
            <div className="flex whitespace-nowrap animate-marquee-scroll group-hover:pause">
              {[...testimonials, ...testimonials].map((testimonial, index) => (
                <div key={index} className="inline-block w-96 mx-4 align-top ">
                  <div className="border-beam w-250 h-full flex flex-col justify-center min-h-[14rem] p-4">
                    <div className="flex items-center mb-4">
                      <img className="w-12 h-12 rounded-full object-cover flex-shrink-0" src={testimonial.avatar} alt={testimonial.name} />
                      <div className="ml-4 text-left">
                        <p className="font-semibold text-white">{testimonial.name}</p>
                        <p className="text-sm text-sky-400">{testimonial.role}</p>
                      </div>
                    </div>
                    <p className="text-gray-300 text-left italic break-words">"{testimonial.review}"</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="bg-black/70">
          <div className="mx-auto max-w-4xl py-16 px-6 text-center sm:py-20 lg:px-8">
            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Ready To Explore your Nexus?
            </h2>
            <div className="mt-8 flex justify-center">
              <Link to="/register">
                <Button size="lg" variant="rainbow">Sign up Now</Button>
              </Link>
            </div>
          </div>
        </div>
        </AnimatedBackground>

        {/* Footer Section */}
        <footer className="bg-gray-900/80 border-t border-white/10" aria-labelledby="footer-heading">
          <h2 id="footer-heading" className="sr-only">Footer</h2>
          <div className="mx-auto max-w-7xl px-6 pb-8 pt-16 sm:pt-24 lg:px-8 lg:pt-32">
            <div className="xl:grid xl:grid-cols-3 xl:gap-8">
              <div className="space-y-8">
              <Link to="/" className="text-2xl font-bold text-white">
                <span className="text-sky-400">San</span>gam
              </Link>
                <p className="text-sm leading-6 text-gray-300">Your intelligent gateway to a thriving alumni network.</p>
              </div>
              <div className="mt-16 grid grid-cols-2 gap-8 xl:col-span-2 xl:mt-0">
                <div className="md:grid md:grid-cols-2 md:gap-8">
                  <div>
                    <h3 className="text-sm font-semibold leading-6 text-white">Navigation</h3>
                    <ul role="list" className="mt-6 space-y-4">
                      <li><Link to="/" className="text-sm leading-6 text-gray-300 hover:text-white">Home</Link></li>
                      <li><a href="#features" className="text-sm leading-6 text-gray-300 hover:text-white">Features</a></li>
                      <li><a href="#" className="text-sm leading-6 text-gray-300 hover:text-white">About</a></li>
                      <li><a href="#" className="text-sm leading-6 text-gray-300 hover:text-white">Contact</a></li>
                    </ul>
                  </div>
                  <div className="mt-10 md:mt-0">
                    <h3 className="text-sm font-semibold leading-6 text-white">Platform</h3>
                    <ul role="list" className="mt-6 space-y-4">
                      <li><Link to="/events" className="text-sm leading-6 text-gray-300 hover:text-white">Events</Link></li>
                      <li><Link to="/mentorship" className="text-sm leading-6 text-gray-300 hover:text-white">Mentorship</Link></li>
                      <li><Link to="/courses" className="text-sm leading-6 text-gray-300 hover:text-white">Courses</Link></li>
                      <li><Link to="/donate" className="text-sm leading-6 text-gray-300 hover:text-white">Donate</Link></li>
                    </ul>
                  </div>
                </div>
                <div className="md:grid md:grid-cols-2 md:gap-8">
                  <div>
                    <h3 className="text-sm font-semibold leading-6 text-white">Connect</h3>
                    <ul role="list" className="mt-6 space-y-4">
                      <li><a href="#" className="flex items-center gap-x-2 text-sm leading-6 text-gray-300 hover:text-white"><InstagramIcon className="h-5 w-5" /> Instagram</a></li>
                      <li><a href="#" className="flex items-center gap-x-2 text-sm leading-6 text-gray-300 hover:text-white"><LinkedinIcon className="h-5 w-5" /> LinkedIn</a></li>
                      <li><a href="#" className="flex items-center gap-x-2 text-sm leading-6 text-gray-300 hover:text-white"><TwitterIcon className="h-5 w-5" /> Twitter</a></li>
                    </ul>
                  </div>
                  <div className="mt-10 md:mt-0">
                    <h3 className="text-sm font-semibold leading-6 text-white">Contact Us</h3>
                    <ul role="list" className="mt-6 space-y-4">
                      <li className="text-sm leading-6 text-gray-300">contact@sangam.com</li>
                      <li className="text-sm leading-6 text-gray-300">+1 (555) 123-4567</li>
                      <li className="text-sm leading-6 text-gray-300">123 Alumni Ave, College Town, USA</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
            <div className="mt-16 border-t border-white/10 pt-8 sm:mt-20 lg:mt-24">
              <p className="text-xs leading-5 text-gray-400 text-center">
              &copy; {new Date().getFullYear()} Sangam. All rights reserved.
              </p>
            </div>
          </div>
        </footer>
      
    </>
  );
};

export default LandingPage;
