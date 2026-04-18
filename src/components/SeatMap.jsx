import React, { useMemo } from 'react';
import clsx from 'clsx';
import { MonitorPlay } from 'lucide-react';

export default function SeatMap({ selectedSeats, onToggleSeat }) {
  const rows = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'];
  const cols = Array.from({ length: 10 }, (_, i) => i + 1);

  // Mock some occupied seats
  const occupiedSeats = useMemo(() => new Set(['D5', 'D6', 'E4', 'E5', 'E6', 'F1', 'F2', 'F9', 'F10', 'H8']), []);

  return (
    <div className="flex flex-col items-center bg-slate-800/30 p-6 rounded-2xl border border-slate-700/50">
      <div className="w-full max-w-sm mb-12 relative">
        <div className="h-1 bg-gradient-to-r from-transparent via-indigo-500 to-transparent w-full opacity-50 blur-sm absolute -top-1" />
        <div className="h-1 bg-gradient-to-r from-transparent via-indigo-400 to-transparent w-full" />
        <div className="text-center mt-4 text-slate-400 font-medium tracking-[0.2em] text-xs flex items-center justify-center">
          <MonitorPlay className="w-4 h-4 mr-2" />
          SCREEN
        </div>
      </div>

      <div className="overflow-x-auto w-full pb-4">
        <div className="min-w-max mx-auto space-y-3">
          {rows.map((row) => (
            <div key={row} className="flex items-center justify-center space-x-2">
              <span className="w-6 text-sm font-bold text-slate-500 text-center mr-2">{row}</span>
              <div className="flex space-x-2">
                {cols.map((col) => {
                  const seatId = `${row}${col}`;
                  const isOccupied = occupiedSeats.has(seatId);
                  const isSelected = selectedSeats.includes(seatId);

                  // Add a gap after column 5 for the aisle
                  const addAisle = col === 5;

                  return (
                    <React.Fragment key={seatId}>
                      <button
                        disabled={isOccupied}
                        onClick={() => onToggleSeat(seatId)}
                        className={clsx(
                          "w-7 h-7 sm:w-8 sm:h-8 rounded-t-xl rounded-b-sm text-[10px] font-bold transition-all duration-300",
                          isOccupied 
                            ? "bg-slate-700 text-slate-500 cursor-not-allowed" 
                            : isSelected
                              ? "bg-indigo-500 text-white shadow-md shadow-indigo-500/40 ring-2 ring-indigo-400 ring-offset-2 ring-offset-slate-900"
                              : "bg-slate-800 text-transparent hover:bg-slate-600 border border-slate-600 hover:border-slate-500 hover:text-slate-300"
                        )}
                      >
                        {isSelected ? <span className="block">{col}</span> : <span className="block opacity-0 hover:opacity-100">{col}</span>}
                      </button>
                      {addAisle && <div className="w-6" />}
                    </React.Fragment>
                  );
                })}
              </div>
              <span className="w-6 text-sm font-bold text-slate-500 text-center ml-2">{row}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="flex items-center justify-center space-x-6 mt-8 text-sm">
        <div className="flex items-center space-x-2">
          <div className="w-4 h-4 rounded-t-md rounded-b-sm bg-slate-800 border border-slate-600" />
          <span className="text-slate-400">Available</span>
        </div>
        <div className="flex items-center space-x-2">
          <div className="w-4 h-4 rounded-t-md rounded-b-sm bg-indigo-500 shadow-sm shadow-indigo-500/40" />
          <span className="text-slate-300">Selected</span>
        </div>
        <div className="flex items-center space-x-2">
          <div className="w-4 h-4 rounded-t-md rounded-b-sm bg-slate-700" />
          <span className="text-slate-500">Occupied</span>
        </div>
      </div>
    </div>
  );
}
