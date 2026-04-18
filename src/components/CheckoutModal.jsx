import React from 'react';
import { CheckCircle, CalendarDays, Clock, Ticket } from 'lucide-react';

export default function CheckoutModal({ isOpen, onClose, bookingDetails }) {
  if (!isOpen || !bookingDetails) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/80 backdrop-blur-sm px-4">
      <div className="bg-gradient-to-br from-slate-800 to-slate-900 border border-slate-700/50 p-8 rounded-3xl w-full max-w-md shadow-2xl shadow-indigo-500/20 transform animate-fadeIn relative">
        <div className="flex justify-center mb-6">
          <div className="rounded-full bg-indigo-500/20 p-3">
            <CheckCircle className="w-16 h-16 text-indigo-400" />
          </div>
        </div>
        
        <h2 className="text-3xl font-bold text-center text-white mb-2">Booking Confirmed!</h2>
        <p className="text-center text-slate-400 mb-8">Your tickets have been sent to your email.</p>

        <div className="bg-slate-800/50 rounded-2xl p-5 mb-8 border border-slate-700/50 space-y-4">
          <div className="flex items-center space-x-4 pb-4 border-b border-slate-700/50">
            <img 
              src={bookingDetails.movie.poster} 
              alt="Movie Poster" 
              className="w-16 h-24 object-cover rounded-lg ring-1 ring-slate-600"
            />
            <div>
              <h3 className="font-bold text-xl text-white">{bookingDetails.movie.title}</h3>
              <p className="text-slate-400 text-sm">{bookingDetails.movie.genre}</p>
            </div>
          </div>
          
          <div className="grid grid-cols-2 gap-4">
             <div>
               <p className="text-slate-500 text-xs mb-1 uppercase tracking-wider font-semibold">Date</p>
               <p className="text-white text-sm font-medium flex items-center">
                 <CalendarDays className="w-4 h-4 mr-1 text-slate-400" /> Today
               </p>
             </div>
             <div>
               <p className="text-slate-500 text-xs mb-1 uppercase tracking-wider font-semibold">Time</p>
               <p className="text-white text-sm font-medium flex items-center">
                 <Clock className="w-4 h-4 mr-1 text-slate-400" /> {bookingDetails.showtime}
               </p>
             </div>
          </div>
          
          <div>
            <p className="text-slate-500 text-xs mb-1 uppercase tracking-wider font-semibold">Seats</p>
            <p className="text-white text-sm font-medium flex items-center">
              <Ticket className="w-4 h-4 mr-1 text-slate-400" />
              {bookingDetails.selectedSeats.join(', ')}
            </p>
          </div>
        </div>

        <button 
          onClick={onClose}
          className="w-full bg-indigo-600 hover:bg-indigo-500 text-white font-bold py-3 px-4 rounded-xl transition-colors shadow-lg shadow-indigo-600/30"
        >
          View My Tickets
        </button>
      </div>
    </div>
  );
}
