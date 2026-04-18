import React from 'react';
import { Star, Clock } from 'lucide-react';
import { movies } from '../data/movies';

export default function MovieGrid({ selectedMovie, onSelectMovie }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
      {movies.map((movie) => (
        <div
          key={movie.id}
          onClick={() => onSelectMovie(movie)}
          className={`relative group cursor-pointer rounded-xl overflow-hidden transition-all duration-300 ${
            selectedMovie?.id === movie.id 
              ? 'ring-4 ring-indigo-500 scale-[1.02]' 
              : 'hover:scale-[1.02] hover:ring-2 hover:ring-indigo-400/50'
          }`}
        >
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/40 to-transparent z-10" />
          <img 
            src={movie.poster} 
            alt={movie.title}
            className="w-full h-80 object-cover"
          />
          <div className="absolute bottom-0 left-0 right-0 p-4 z-20">
            <h3 className="font-bold text-xl mb-1 text-white">{movie.title}</h3>
            <p className="text-slate-300 text-sm mb-2">{movie.genre}</p>
            <div className="flex items-center space-x-4 text-xs font-medium text-slate-200">
              <span className="flex items-center text-yellow-500">
                <Star className="w-3.5 h-3.5 mr-1 fill-current" />
                {movie.rating}
              </span>
              <span className="flex items-center text-slate-300">
                <Clock className="w-3.5 h-3.5 mr-1" />
                {movie.duration}
              </span>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
