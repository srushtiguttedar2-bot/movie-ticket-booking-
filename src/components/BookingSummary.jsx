import React from 'react';
import { Ticket, CreditCard } from 'lucide-react';

export default function BookingSummary({ movie, showtime, selectedSeats, pricePerSeat, onCheckout }) {
  const total = selectedSeats.length * pricePerSeat;


  if (!movie) {
    return (
      <div className="bg-slate-800/40 rounded-3xl p-8 border border-slate-700/50 h-full flex flex-col items-center justify-center text-center">
        <Ticket className="w-16 h-16 text-slate-600 mb-4" />
        <h3 className="text-xl font-medium text-slate-400 mb-2">No Movie Selected</h3>
        <p className="text-sm text-slate-500">Choose a movie to start your booking.</p>
      </div>
    );
  }

  return (
    <div className="bg-gradient-to-b from-slate-800/80 to-slate-800/30 rounded-3xl p-6 sm:p-8 border border-slate-700/50 h-full flex flex-col">
      <h3 className="text-2xl font-bold text-white mb-8 flex items-center">
        <Ticket className="w-6 h-6 mr-3 text-indigo-400" />
        Booking Summary
      </h3>

      <div className="flex space-x-5 mb-8">
        <img 
          src={movie.poster} 
          alt={movie.title}
          className="w-24 h-36 object-cover rounded-xl shadow-lg ring-1 ring-slate-700"
        />
        <div className="flex flex-col justify-center">
          <h4 className="font-bold text-xl text-white mb-1">{movie.title}</h4>
          <p className="text-slate-400 text-sm mb-3">{movie.genre}</p>
          <div className="inline-flex w-max items-center bg-slate-700/50 px-3 py-1.5 rounded-lg text-sm font-medium text-indigo-300">
            {showtime || "Select Showtime"}
          </div>
        </div>
      </div>

      <div className="space-y-4 mb-8 flex-grow">
        <div className="flex justify-between items-center text-sm">
          <span className="text-slate-400">Selected Seats</span>
          <span className="font-medium text-white text-right max-w-[150px] leading-relaxed">
            {selectedSeats.length > 0 ? selectedSeats.join(', ') : '-'}
          </span>
        </div>
        <div className="flex justify-between items-center text-sm">
          <span className="text-slate-400">Price per seat</span>
          <span className="font-medium text-white">${pricePerSeat.toFixed(2)}</span>
        </div>
        <div className="h-px w-full bg-slate-700/50 my-4" />
        <div className="flex justify-between items-end">
          <span className="text-slate-300 font-medium text-lg">Total</span>
          <span className="font-bold text-3xl text-indigo-400">${total.toFixed(2)}</span>
        </div>
      </div>

      <button
        disabled={selectedSeats.length === 0 || !showtime}
        onClick={onCheckout}
        className="mt-auto w-full bg-indigo-600 hover:bg-indigo-500 disabled:bg-slate-700 disabled:text-slate-400 text-white font-bold py-4 px-4 rounded-2xl transition-all flex items-center justify-center space-x-2 shadow-lg shadow-indigo-600/20 disabled:shadow-none"
      >
        <CreditCard className="w-5 h-5" />
        <span className="text-lg">Buy Tickets {total > 0 && `· $${total.toFixed(2)}`}</span>
      </button>
    </div>
  );
}
