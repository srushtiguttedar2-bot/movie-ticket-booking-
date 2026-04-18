import React from 'react';
import { CalendarDays, Clock } from 'lucide-react';
import { showtimes } from '../data/movies';

export default function ShowtimeSelector({ selectedShowtime, onSelectShowtime }) {
  const dates = [
    { day: 'Today', date: '18 Apr' },
    { day: 'Tom', date: '19 Apr' },
    { day: 'Sat', date: '20 Apr' },
    { day: 'Sun', date: '21 Apr' },
  ];
  const [selectedDate, setSelectedDate] = React.useState(dates[0].date);

  return (
    <div className="space-y-6">
      <div>
        <h3 className="flex items-center text-lg font-semibold mb-4 text-slate-100">
          <CalendarDays className="w-5 h-5 mr-2 text-indigo-500" />
          Select Date
        </h3>
        <div className="flex space-x-3 overflow-x-auto pb-2 scrollbar-hide">
          {dates.map((d) => (
            <button
              key={d.date}
              onClick={() => setSelectedDate(d.date)}
              className={`flex flex-col items-center justify-center min-w-[5rem] py-2 px-3 rounded-xl border transition-all ${
                selectedDate === d.date
                  ? 'border-indigo-500 bg-indigo-500/20 text-indigo-300'
                  : 'border-slate-700 bg-slate-800 text-slate-400 hover:border-slate-500'
              }`}
            >
              <span className="text-xs font-medium uppercase mb-1 flex items-center justify-center h-4">{d.day}</span>
              <span className="font-bold text-sm h-5">{d.date.split(' ')[0]}</span>
            </button>
          ))}
        </div>
      </div>

      <div>
        <h3 className="flex items-center text-lg font-semibold mb-4 text-slate-100">
          <Clock className="w-5 h-5 mr-2 text-indigo-500" />
          Time
        </h3>
        <div className="flex flex-wrap gap-3">
          {showtimes.map((time) => (
            <button
              key={time}
              onClick={() => onSelectShowtime(time)}
              className={`py-2 px-4 rounded-lg font-medium text-sm transition-all duration-300 ${
                selectedShowtime === time
                  ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/30 scale-105'
                  : 'bg-slate-800/80 text-slate-300 hover:bg-slate-700'
              }`}
            >
              {time}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
