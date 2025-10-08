import React from 'react';
import { UsersIcon, ClockIcon, CarIcon, ChatBubbleIcon, QrCodeIcon, ZapIcon } from './icons';

const FeatureCard: React.FC<{ icon: React.ReactNode; title: string; description: string }> = ({ icon, title, description }) => (
    <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
        <div className="flex items-center justify-center w-12 h-12 rounded-full bg-amber-100 text-amber-600 mb-4">
            {icon}
        </div>
        <h3 className="text-lg font-bold text-gray-800 mb-2">{title}</h3>
        <p className="text-gray-600 text-sm">{description}</p>
    </div>
);


const AboutPage: React.FC = () => {
    return (
        <div className="bg-amber-50 min-h-screen p-4 sm:p-6 lg:p-8">
            <div className="container mx-auto max-w-5xl">
                <div className="text-center mb-12">
                    <span className="text-5xl text-orange-600">🕉️</span>
                    <h1 className="text-4xl md:text-5xl font-bold font-decorative text-amber-800 mt-4 mb-4">About Gujarat Darshan</h1>
                    <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                        A sophisticated web application for managing crowd density across Gujarat's major pilgrimage sites, combining real-time monitoring, predictive analytics, and visitor engagement tools.
                    </p>
                </div>

                <div className="bg-white p-8 rounded-xl shadow-md mb-12">
                    <h2 className="text-2xl font-bold text-center text-amber-700 mb-6">Our Mission</h2>
                    <p className="text-center text-gray-700 leading-relaxed">
                        Our mission is to enhance the pilgrimage experience by leveraging technology to provide a safe, serene, and spiritually fulfilling journey for every devotee. We aim to eliminate overcrowding and long wait times, ensuring that faith and devotion remain at the heart of the darshan experience.
                    </p>
                </div>

                <div>
                    <h2 className="text-3xl font-bold font-decorative text-center text-amber-800 mb-8">Core Features</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        <FeatureCard 
                            icon={<UsersIcon className="w-6 h-6" />}
                            title="Live Crowd Monitoring"
                            description="Get real-time updates on visitor counts, queue lengths, and crowd density at each temple to plan your visit better."
                        />
                        <FeatureCard 
                            icon={<ZapIcon className="w-6 h-6" />}
                            title="Predictive Analytics"
                            description="Our AI-powered dashboard predicts future crowd levels, helping you choose the best day and time for a peaceful darshan."
                        />
                        <FeatureCard 
                            icon={<QrCodeIcon className="w-6 h-6" />}
                            title="Seamless Darshan Booking"
                            description="Book your darshan slots in advance with our easy-to-use booking system and receive a digital QR pass via email."
                        />
                        <FeatureCard 
                            icon={<ChatBubbleIcon className="w-6 h-6" />}
                            title="AI Darshan Assistant"
                            description="An intelligent, voice-enabled chatbot to answer all your queries about temple timings, status, and history."
                        />
                         <FeatureCard 
                            icon={<ClockIcon className="w-6 h-6" />}
                            title="Real-Time Updates"
                            description="Powered by a Supabase backend, all data on the platform is live, ensuring you have the most current information."
                        />
                        <FeatureCard 
                            icon={<CarIcon className="w-6 h-6" />}
                            title="Complete Visitor Info"
                            description="From available parking slots to current weather conditions, get all the information you need for a hassle-free visit."
                        />
                    </div>
                </div>

            </div>
        </div>
    );
};

export default AboutPage;