
import React from 'react';
import type { BookingDetails } from '../types';
import type { View } from '../App';

interface BookingConfirmationPageProps {
    bookingDetails: BookingDetails | null;
    setCurrentView: (view: View) => void;
}

const BookingConfirmationPage: React.FC<BookingConfirmationPageProps> = ({ bookingDetails, setCurrentView }) => {
    if (!bookingDetails) {
        return (
            <div className="flex flex-col items-center justify-center min-h-[60vh] text-center p-8">
                <h1 className="text-2xl font-bold text-amber-800 mb-4">No Booking Found</h1>
                <p className="text-gray-600 mb-6">It seems you haven't made a booking yet. Please go back to book a darshan.</p>
                <button
                    onClick={() => setCurrentView('booking')}
                    className="bg-orange-500 text-white font-bold py-2 px-6 rounded-full hover:bg-orange-600 transition"
                >
                    Book Darshan
                </button>
            </div>
        );
    }

    const { temple, date, timeSlot, name, email, qrCodeUrl } = bookingDetails;
    
    // Format date for better readability
    const formattedDate = new Date(date + 'T00:00:00').toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
    });

    return (
        <div className="bg-amber-50 min-h-screen p-4 sm:p-6 lg:p-8">
            <div className="container mx-auto max-w-2xl">
                <div className="bg-white p-8 rounded-xl shadow-2xl text-center">
                    <div className="mb-6">
                        <svg className="w-20 h-20 mx-auto text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                    </div>
                    <h1 className="text-3xl md:text-4xl font-bold font-decorative text-green-600 mb-2">Booking Confirmed!</h1>
                    <p className="text-gray-600 mb-8">Your darshan slot has been successfully booked.</p>
                    
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 my-8 text-left">
                        <div className="bg-amber-50 p-6 rounded-lg">
                             <h2 className="text-xl font-bold text-amber-800 mb-4">Your QR Pass</h2>
                             <p className="text-sm text-gray-600 mb-2">Show this code at the temple entrance.</p>
                              {qrCodeUrl ? (
                                <img 
                                  src={qrCodeUrl} 
                                  alt={`QR Code for ${temple} booking`} 
                                  className="w-full h-auto p-2 border rounded-md" 
                                />
                             ) : (
                                <div className="w-full aspect-square bg-gray-200 flex items-center justify-center p-2 border rounded-md">
                                    <p className="text-gray-500 text-sm">QR Code not available.</p>
                                </div>
                             )}
                        </div>
                        <div className="space-y-4 pt-4">
                           <div>
                                <p className="text-sm font-semibold text-gray-500">Temple</p>
                                <p className="text-lg font-bold text-gray-800">{temple}</p>
                           </div>
                           <div>
                                <p className="text-sm font-semibold text-gray-500">Date & Time</p>
                                <p className="text-lg font-bold text-gray-800">{formattedDate} at {timeSlot}</p>
                           </div>
                            <div>
                                <p className="text-sm font-semibold text-gray-500">Booked For</p>
                                <p className="text-lg font-bold text-gray-800">{name}</p>
                           </div>
                        </div>
                    </div>
                    
                    <div className="mt-6 bg-blue-100 border-l-4 border-blue-500 text-blue-700 p-4 rounded-r-lg text-left">
                        <p className="font-bold">Check Your Email</p>
                        <p className="text-sm">A confirmation with your QR code has been sent to <strong>{email}</strong>. Please keep it handy for your visit.</p>
                    </div>

                    <button
                        onClick={() => setCurrentView('landing')}
                        className="mt-10 bg-orange-500 text-white font-bold py-3 px-12 rounded-full text-lg hover:bg-orange-600 transition transform hover:scale-105 shadow-lg"
                    >
                        Back to Home
                    </button>
                </div>
            </div>
        </div>
    );
};

export default BookingConfirmationPage;
