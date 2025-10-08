import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { CROWD_PREDICTION_DATA, CROWD_LEVEL_TEXT_COLORS } from '../constants';
import { TempleName, TempleData } from '../types';
import { UsersIcon, ClockIcon, CarIcon } from './icons';

interface DashboardPageProps {
    templesData: Record<TempleName, TempleData> | null;
    isLoading: boolean;
}

const MetricCard: React.FC<{ icon: React.ReactNode; label: string; value: string | number; color: string; }> = ({ icon, label, value, color }) => (
    <div className="bg-white p-6 rounded-xl shadow-md flex items-center space-x-4 transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
        <div className={`p-3 rounded-full ${color}`}>
            {icon}
        </div>
        <div>
            <p className="text-gray-500">{label}</p>
            <p className="text-2xl font-bold text-gray-800">{value}</p>
        </div>
    </div>
);

const SkeletonMetricCard: React.FC = () => (
    <div className="bg-white p-6 rounded-xl shadow-md flex items-center space-x-4 animate-pulse">
        <div className="p-3 rounded-full bg-gray-200 w-12 h-12"></div>
        <div className="w-full">
            <div className="bg-gray-200 h-4 w-1/2 rounded mb-2"></div>
            <div className="bg-gray-200 h-8 w-1/3 rounded"></div>
        </div>
    </div>
);


const DashboardPage: React.FC<DashboardPageProps> = ({ templesData, isLoading }) => {
    const [selectedTempleName, setSelectedTempleName] = React.useState<TempleName>(TempleName.Somnath);
    
    const selectedTemple = templesData ? templesData[selectedTempleName] : null;

    const renderSkeleton = () => (
        <div className="bg-amber-50 min-h-screen p-4 sm:p-6 lg:p-8">
            <div className="container mx-auto">
                <div className="bg-gray-300 h-10 w-1/3 rounded animate-pulse mb-6"></div>
                <div className="flex space-x-2 mb-8 bg-white p-2 rounded-full shadow-sm max-w-max animate-pulse">
                    <div className="bg-gray-200 h-11 w-24 rounded-full"></div>
                    <div className="bg-gray-200 h-11 w-24 rounded-full"></div>
                    <div className="bg-gray-200 h-11 w-24 rounded-full"></div>
                    <div className="bg-gray-200 h-11 w-24 rounded-full"></div>
                </div>
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    <div className="lg:col-span-2 space-y-8">
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            <SkeletonMetricCard />
                            <SkeletonMetricCard />
                            <SkeletonMetricCard />
                        </div>
                        <div className="bg-white p-6 rounded-xl shadow-md animate-pulse">
                            <div className="bg-gray-200 h-6 w-1/2 rounded mb-4"></div>
                            <div className="bg-gray-200 w-full h-[300px] rounded"></div>
                        </div>
                    </div>
                    <div className="space-y-8">
                        <div className="bg-white p-6 rounded-xl shadow-md animate-pulse">
                            <div className="bg-gray-200 h-6 w-3/4 rounded mb-4"></div>
                            <div className="bg-gray-200 h-5 w-1/2 rounded mb-4"></div>
                            <div className="flex items-center">
                                <div className="bg-gray-200 w-12 h-12 rounded-full mr-3"></div>
                                <div className="w-full">
                                    <div className="bg-gray-200 h-5 w-1/3 rounded mb-2"></div>
                                    <div className="bg-gray-200 h-4 w-1/2 rounded"></div>
                                </div>
                            </div>
                            <div className="bg-gray-200 w-full h-16 rounded mt-4"></div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );

    if (isLoading || !templesData || !selectedTemple) {
        return renderSkeleton();
    }

    return (
        <div className="bg-amber-50 min-h-screen p-4 sm:p-6 lg:p-8">
            <div className="container mx-auto animate-fade-in">
                <h1 className="text-3xl md:text-4xl font-bold font-decorative text-amber-800 mb-6">Live Crowd Dashboard</h1>
                
                <div className="flex space-x-2 mb-8 bg-white p-2 rounded-full shadow-sm max-w-max">
                    {Object.values(TempleName).map(name => (
                        <button 
                            key={name} 
                            onClick={() => setSelectedTempleName(name)}
                            className={`px-4 py-2 text-sm md:px-6 md:py-3 md:text-base font-semibold rounded-full transition-all duration-200 ${selectedTempleName === name ? 'bg-orange-500 text-white shadow-md' : 'text-gray-600 hover:bg-amber-100 active:bg-amber-200'}`}
                        >
                            {name}
                        </button>
                    ))}
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    <div className="lg:col-span-2 space-y-8">
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            <MetricCard icon={<UsersIcon className="w-6 h-6 text-white"/>} label="Live Visitor Count" value={selectedTemple.liveStatus.visitorCount.toLocaleString()} color="bg-blue-500" />
                            <MetricCard icon={<ClockIcon className="w-6 h-6 text-white"/>} label="Queue Length (mins)" value={selectedTemple.liveStatus.waitTime} color="bg-purple-500"/>
                            <MetricCard icon={<CarIcon className="w-6 h-6 text-white"/>} label="Available Parking" value={selectedTemple.liveStatus.parkingSlots} color="bg-green-500"/>
                        </div>
                        <div className="bg-white p-6 rounded-xl shadow-md">
                            <h3 className="text-xl font-bold text-gray-800 mb-4">Crowd Prediction</h3>
                            <ResponsiveContainer width="100%" height={300}>
                                <LineChart data={CROWD_PREDICTION_DATA} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
                                    <CartesianGrid strokeDasharray="3 3" />
                                    <XAxis dataKey="name" />
                                    <YAxis />
                                    <Tooltip />
                                    <Legend />
                                    <Line type="monotone" dataKey="visitors" stroke="#f97316" strokeWidth={2} activeDot={{ r: 8 }} />
                                </LineChart>
                            </ResponsiveContainer>
                        </div>
                    </div>
                    <div className="space-y-8">
                        <div className="bg-white p-6 rounded-xl shadow-md">
                            <h3 className="text-xl font-bold text-gray-800 mb-2">Current Status</h3>
                            <p className={`text-lg font-bold ${CROWD_LEVEL_TEXT_COLORS[selectedTemple.liveStatus.crowdLevel]}`}>{selectedTemple.liveStatus.crowdLevel} Crowd</p>
                            
                            <div className="mt-6 pt-6 border-t">
                                <h4 className="font-semibold text-gray-700 mb-3">Weather</h4>
                                <div className="flex items-center">
                                    <selectedTemple.weather.icon className="w-10 h-10 text-yellow-500 mr-4" />
                                    <div>
                                        <p className="text-2xl font-bold">{selectedTemple.weather.temp}°C</p>
                                        <p className="text-gray-500 capitalize">{selectedTemple.weather.condition}</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default DashboardPage;