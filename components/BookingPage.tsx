
import React from 'react';
import { TempleName } from '../types';
import type { BookingDetails } from '../types';

interface BookingPageProps {
    onBookingConfirmed: (details: Omit<BookingDetails, 'qrCodeUrl' | 'id'>) => void;
}

const timeSlots = [
    '07:00 - 08:00', '08:00 - 09:00', '09:00 - 10:00',
    '10:00 - 11:00', '11:00 - 12:00', '16:00 - 17:00',
    '17:00 - 18:00', '18:00 - 19:00', '19:00 - 20:00'
];

const today = new Date().toISOString().split('T')[0];

const BookingPage: React.FC<BookingPageProps> = ({ onBookingConfirmed }) => {
    const [selectedTemple, setSelectedTemple] = React.useState<TempleName>(TempleName.Somnath);
    const [date, setDate] = React.useState(today);
    const [timeSlot, setTimeSlot] = React.useState('');
    const [name, setName] = React.useState('');
    const [email, setEmail] = React.useState('');
    const [phone, setPhone] = React.useState('');
    const [errors, setErrors] = React.useState<Partial<Record<keyof Omit<BookingDetails, 'qrCodeUrl' | 'id'> | 'form', string>>>({});

    const validate = (): boolean => {
        const newErrors: Partial<Record<keyof Omit<BookingDetails, 'qrCodeUrl' | 'id'> | 'form', string>> = {};
        if (!selectedTemple) newErrors.temple = 'Please select a temple.';
        if (!date) newErrors.date = 'Please select a date.';
        if (!timeSlot) newErrors.timeSlot = 'Please select a time slot.';
        if (!name.trim()) newErrors.name = 'Name is required.';
        if (!email.trim()) {
            newErrors.email = 'Email is required.';
        } else if (!/\S+@\S+\.\S+/.test(email)) {
            newErrors.email = 'Email is invalid.';
        }
        if (!phone.trim()) {
            newErrors.phone = 'Phone number is required.';
        } else if (!/^\d{10}$/.test(phone)) {
            newErrors.phone = 'Phone number must be 10 digits.';
        }
        
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (validate()) {
            onBookingConfirmed({ temple: selectedTemple, date, timeSlot, name, email, phone });
        } else {
            setErrors(prev => ({...prev, form: "Please correct the errors above."}))
        }
    };

    const FormInput: React.FC<{id: keyof Omit<BookingDetails, 'qrCodeUrl' | 'id'>, label: string, type: string, value: string, onChange: (e: React.ChangeEvent<HTMLInputElement>) => void, placeholder?: string}> = ({id, label, type, value, onChange, placeholder}) => (
        <div>
            <label htmlFor={id} className="block text-sm font-medium text-gray-700 mb-1">{label}</label>
            <input
                type={type}
                id={id}
                name={id}
                value={value}
                onChange={onChange}
                placeholder={placeholder}
                className={`w-full px-3 py-2 border ${errors[id] ? 'border-red-500' : 'border-gray-300'} rounded-md shadow-sm focus:outline-none focus:ring-amber-500 focus:border-amber-500`}
                min={type === 'date' ? today : undefined}
            />
            {errors[id] && <p className="text-red-500 text-xs mt-1">{errors[id]}</p>}
        </div>
    );

    return (
        <div className="bg-amber-50 min-h-screen p-4 sm:p-6 lg:p-8">
            <div className="container mx-auto max-w-4xl">
                <h1 className="text-3xl md:text-4xl font-bold font-decorative text-amber-800 mb-6 text-center">Book Your Darshan Slot</h1>
                <div className="bg-white p-8 rounded-xl shadow-md">
                    <form onSubmit={handleSubmit} noValidate>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
                            {/* Temple & Date Selection */}
                            <div>
                                <label htmlFor="temple" className="block text-sm font-medium text-gray-700 mb-1">Select Temple</label>
                                <select id="temple" value={selectedTemple} onChange={e => setSelectedTemple(e.target.value as TempleName)} className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-amber-500 focus:border-amber-500">
                                    {Object.values(TempleName).map(name => <option key={name} value={name}>{name}</option>)}
                                </select>
                            </div>
                            <div>
                                <label htmlFor="date" className="block text-sm font-medium text-gray-700 mb-1">Select Date</label>
                                <input type="date" id="date" value={date} onChange={e => setDate(e.target.value)} min={today} className={`w-full px-3 py-2 border ${errors.date ? 'border-red-500' : 'border-gray-300'} rounded-md shadow-sm focus:outline-none focus:ring-amber-500 focus:border-amber-500`} />
                                {errors.date && <p className="text-red-500 text-xs mt-1">{errors.date}</p>}
                            </div>
                        </div>

                        {/* Time Slot Selection */}
                        <div className="mb-8">
                             <label className="block text-sm font-medium text-gray-700 mb-2">Select Time Slot</label>
                            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
                                {timeSlots.map(slot => (
                                    <button type="button" key={slot} onClick={() => setTimeSlot(slot)} className={`px-4 py-3 text-sm font-semibold rounded-md transition-all border-2 transform hover:scale-105 active:scale-100 ${timeSlot === slot ? 'bg-orange-500 text-white border-orange-500' : 'bg-white text-gray-700 border-gray-200 hover:border-orange-400'}`}>
                                        {slot}
                                    </button>
                                ))}
                            </div>
                            {errors.timeSlot && <p className="text-red-500 text-xs mt-2 text-center">{errors.timeSlot}</p>}
                        </div>

                        {/* Personal Details */}
                        <div className="border-t pt-8">
                             <h2 className="text-xl font-bold text-gray-800 mb-6">Your Details</h2>
                             <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <FormInput id="name" label="Full Name" type="text" value={name} onChange={e => setName(e.target.value)} placeholder="Enter your full name" />
                                <FormInput id="phone" label="Phone Number" type="tel" value={phone} onChange={e => setPhone(e.target.value)} placeholder="10-digit mobile number" />
                                <div className="md:col-span-2">
                                  <FormInput id="email" label="Email Address" type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="you@example.com" />
                                </div>
                             </div>
                        </div>

                        {errors.form && <p className="text-red-600 text-center mt-6 font-semibold">{errors.form}</p>}

                        <div className="mt-8 text-center">
                            <button type="submit" className="bg-orange-500 text-white font-bold py-3 px-12 rounded-full text-lg hover:bg-orange-600 transition transform hover:scale-105 active:scale-95 shadow-lg">
                                Confirm Booking
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default BookingPage;