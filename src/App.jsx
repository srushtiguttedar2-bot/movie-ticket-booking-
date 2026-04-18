import React, { useState, useEffect } from 'react';
import { Popcorn, Clapperboard, User, Menu } from 'lucide-react';
import MovieGrid from './components/MovieGrid';
import ShowtimeSelector from './components/ShowtimeSelector';
import SeatMap from './components/SeatMap';
import BookingSummary from './components/BookingSummary';
import CheckoutModal from './components/CheckoutModal';

export default function App() {
  const [selectedMovie, setSelectedMovie] = useState(null);
  const [selectedShowtime, setSelectedShowtime] = useState('');
  const [selectedSeats, setSelectedSeats] = useState([]);
  const [isCheckoutModalOpen, setIsCheckoutModalOpen] = useState(false);
  const pricePerSeat = 14.50; // Standard price

  // Reset showtime and seats when movie changes
  useEffect(() => {
    setSelectedShowtime('');
    setSelectedSeats([]);
  }, [selectedMovie]);

  const handleToggleSeat = (seatId) => {
    setSelectedSeats((prev) => 
      prev.includes(seatId) 
        ? prev.filter(id => id !== seatId)
        : [...prev, seatId]
    );
  };

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 font-sans selection:bg-indigo-500/30">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-slate-900/80 backdrop-blur-md border-b border-slate-800 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 inline-block w-full">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3 text-indigo-400">
              <Clapperboard className="w-8 h-8" />
              <h1 className="text-2xl font-bold tracking-tight text-white">Cinematix</h1>
            </div>
            <nav className="hidden md:flex space-x-8">
              <a href="#" className="text-white font-medium hover:text-indigo-400 transition">Movies</a>
              <a href="#" className="text-slate-400 hover:text-white transition">Cinemas</a>
              <a href="#" className="text-slate-400 hover:text-white transition">Offers</a>
            </nav>
            <div className="flex items-center space-x-4">
              <button className="md:hidden text-slate-300 hover:text-white transition">
                <Menu className="w-6 h-6" />
              </button>
              <button className="flex items-center justify-center w-10 h-10 rounded-full bg-slate-800 border border-slate-700 hover:border-indigo-500 transition group cursor-pointer">
                <User className="w-5 h-5 text-slate-400 group-hover:text-indigo-400" />
              </button>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-16">
        {/* Step 1: Movies */}
        <section>
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-3xl font-bold flex items-center">
              <span className="bg-indigo-500 text-white w-8 h-8 rounded-full flex items-center justify-center text-lg mr-3 shadow-lg shadow-indigo-500/30">1</span>
              Now Showing
            </h2>
          </div>
          <MovieGrid 
            selectedMovie={selectedMovie} 
            onSelectMovie={setSelectedMovie} 
          />
        </section>

        {/* Step 2 & 3: Showtime & Seats - Only show if movie selected */}
        {selectedMovie && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 opacity-0 animate-fadeIn">
            
            <div className="lg:col-span-2 space-y-12">
              <section>
                <div className="flex items-center mb-6">
                  <h2 className="text-2xl font-bold flex items-center">
                    <span className="bg-indigo-500 text-white w-8 h-8 rounded-full flex items-center justify-center text-lg mr-3 shadow-lg shadow-indigo-500/30">2</span>
                    Select Showtime
                  </h2>
                </div>
                <div className="bg-slate-800/20 p-6 sm:p-8 rounded-3xl border border-slate-700/50">
                  <ShowtimeSelector 
                    selectedShowtime={selectedShowtime} 
                    onSelectShowtime={setSelectedShowtime} 
                  />
                </div>
              </section>

              <section className={`transition-all duration-500 ${!selectedShowtime ? 'opacity-40 pointer-events-none grayscale' : 'opacity-100'}`}>
                <div className="flex items-center mb-6">
                  <h2 className="text-2xl font-bold flex items-center">
                    <span className="bg-indigo-500 text-white w-8 h-8 rounded-full flex items-center justify-center text-lg mr-3 shadow-lg shadow-indigo-500/30">3</span>
                    Choose Seats
                  </h2>
                </div>
                <SeatMap 
                  selectedSeats={selectedSeats} 
                  onToggleSeat={handleToggleSeat} 
                />
              </section>
            </div>

            {/* Sidebar Summary */}
            <div className="lg:col-span-1">
              <div className="sticky top-28 h-[calc(100vh-8rem)]">
                <BookingSummary 
                  movie={selectedMovie}
                  showtime={selectedShowtime}
                  selectedSeats={selectedSeats}
                  pricePerSeat={pricePerSeat}
                  onCheckout={() => setIsCheckoutModalOpen(true)}
                />
              </div>
            </div>
          </div>
        )}
      </main>
      
      {/* Footer */}
      <footer className="border-t border-slate-800 bg-slate-900 py-12 mt-20">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <div className="flex items-center justify-center space-x-2 text-slate-500 mb-4">
            <Popcorn className="w-5 h-5" />
            <span className="font-semibold">Cinematix Booking Experience</span>
          </div>
          <p className="text-sm text-slate-600">Built securely for Srushti Repo 2.</p>
        </div>
      </footer>

      <CheckoutModal 
        isOpen={isCheckoutModalOpen}
        onClose={() => {
          setIsCheckoutModalOpen(false);
          setSelectedMovie(null);
        }}
        bookingDetails={{ 
          movie: selectedMovie, 
          showtime: selectedShowtime, 
          selectedSeats: selectedSeats 
        }}
      />
    </div>
  );
}
