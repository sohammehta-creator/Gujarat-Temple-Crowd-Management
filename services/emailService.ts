
import type { BookingDetails } from '../types';

/**
 * Simulates sending a booking confirmation email.
 * In a real application, this would make an API call to a backend service.
 * @param {BookingDetails} details - The booking details to include in the email.
 */
export const sendBookingConfirmationEmail = async (details: BookingDetails): Promise<void> => {
  if (!details.email) {
    console.error("Email address is missing. Cannot send confirmation.");
    return;
  }

  // In a real app, you would use a service like SendGrid, Mailgun, etc.
  // This is a simulation for demonstration purposes.
  console.log('--- SIMULATING EMAIL ---');
  console.log(`To: ${details.email}`);
  console.log('From: no-reply@gujarattourism.com');
  console.log(`Subject: Your Darshan Booking for ${details.temple} is Confirmed!`);
  console.log('--- EMAIL BODY ---');
  console.log(`
    Namaste ${details.name},

    Your booking for a darshan at ${details.temple} has been successfully confirmed.

    Booking Details:
    - Temple: ${details.temple}
    - Date: ${new Date(details.date + 'T00:00:00').toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
    - Time Slot: ${details.timeSlot}

    Please present the QR code below at the temple entrance for verification.
    QR Code URL: ${details.qrCodeUrl}

    We wish you a blessed darshan.

    Sincerely,
    The Gujarat Darshan Team
  `);
  console.log('--- END OF SIMULATION ---');

  // Simulate network delay for API call
  await new Promise(resolve => setTimeout(resolve, 500));
};
