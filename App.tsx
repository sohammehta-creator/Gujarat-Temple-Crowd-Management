import React from 'react';
import Header from './components/Header';
import LandingPage from './components/LandingPage';
import DashboardPage from './components/DashboardPage';
import Chatbot from './components/Chatbot';
import Footer from './components/Footer';
import BookingPage from './components/BookingPage';
import BookingConfirmationPage from './components/BookingConfirmationPage';
import AboutPage from './components/AboutPage';
import type { BookingDetails, TempleData, TempleName } from './types';
import { sendBookingConfirmationEmail } from './services/emailService';
import { supabase } from './services/supabaseClient';
import { getIcon } from './utils';

export type View = 'landing' | 'dashboard' | 'booking' | 'bookingConfirmation' | 'about';

const App: React.FC = () => {
  const [currentView, setCurrentView] = React.useState<View>('landing');
  const [bookingDetails, setBookingDetails] = React.useState<BookingDetails | null>(null);
  const [templesData, setTemplesData] = React.useState<Record<TempleName, TempleData> | null>(null);
  const [isLoading, setIsLoading] = React.useState(true);
  const [error, setError] = React.useState<string | null>(null);

  React.useEffect(() => {
    const fetchTemples = async () => {
      const { data, error } = await supabase.from('temples').select('*');
      
      if (error) {
        console.error('Error fetching temples:', error);
        setError('Failed to load temple data. Please try again later.');
      } else if (data) {
        const formattedData = data.reduce((acc, temple) => {
          acc[temple.name as TempleName] = { 
            ...temple, 
            weather: { 
              ...temple.weather, 
              icon: getIcon(temple.weather.iconName) 
            }
          };
          return acc;
        }, {} as Record<TempleName, TempleData>);
        setTemplesData(formattedData);
      }
      setIsLoading(false);
    };
    
    fetchTemples();

    // Set up real-time subscription for live updates
    const channel = supabase.channel('temples-realtime')
      .on(
        'postgres_changes',
        { event: 'UPDATE', schema: 'public', table: 'temples' },
        (payload) => {
          console.log('Real-time update received!', payload);
          const updatedTemple = payload.new;

          // Update the state with the new data
          setTemplesData(prevData => {
            if (!prevData) return null;
            
            const newTempleData = { 
              ...updatedTemple, 
              weather: { 
                ...updatedTemple.weather, 
                icon: getIcon(updatedTemple.weather.iconName) 
              }
            };

            return {
              ...prevData,
              [updatedTemple.name as TempleName]: newTempleData
            };
          });
        }
      )
      .subscribe();

    // Cleanup subscription on component unmount
    return () => {
      supabase.removeChannel(channel);
    };
  }, []);

  const handleBookingConfirmed = async (details: Omit<BookingDetails, 'qrCodeUrl' | 'id'>) => {
    const qrDataString = JSON.stringify({
      temple: details.temple,
      date: details.date,
      timeSlot: details.timeSlot,
      name: details.name,
      bookingId: `GD-${Date.now()}`
    });
    
    const qrCodeUrl = `https://api.qrserver.com/v1/create-qr-code/?size=256x256&data=${encodeURIComponent(qrDataString)}`;
    
    const bookingDataToInsert = { ...details, qrCodeUrl };

    const { data, error } = await supabase.from('bookings').insert(bookingDataToInsert).select().single();

    if (error) {
        console.error("Failed to save booking:", error);
        alert("Sorry, there was an error confirming your booking. Please try again.");
        return;
    }

    try {
      await sendBookingConfirmationEmail(data);
    } catch (error) {
      console.error("Failed to send booking confirmation email:", error);
    }
    
    setBookingDetails(data);
    setCurrentView('bookingConfirmation');
  };

  const renderView = () => {
    if (error) {
      return <div className="flex justify-center items-center h-screen"><p className="text-xl font-semibold text-red-600">{error}</p></div>;
    }

    switch (currentView) {
      case 'dashboard':
        return <DashboardPage templesData={templesData} isLoading={isLoading} />;
      case 'booking':
        return <BookingPage onBookingConfirmed={handleBookingConfirmed} />;
      case 'bookingConfirmation':
        return <BookingConfirmationPage bookingDetails={bookingDetails} setCurrentView={setCurrentView} />;
      case 'about':
        return <AboutPage />;
      case 'landing':
      default:
        return <LandingPage setCurrentView={setCurrentView} templesData={templesData} isLoading={isLoading} />;
    }
  };

  return (
    <div className="bg-cream-100 min-h-screen text-gray-800 bg-[#FFF8F0]">
      <Header setCurrentView={setCurrentView} />
      <main>
        <div key={currentView} className="animate-fade-in">
          {renderView()}
        </div>
      </main>
      <Chatbot templesData={templesData} isLoading={isLoading} />
      <Footer setCurrentView={setCurrentView} />
    </div>
  );
};

export default App;