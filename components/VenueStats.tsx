import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, ComposedChart, Line } from 'recharts';
import { INDIA_VENUE_STATS } from '../constants';

const VenueStats: React.FC = () => {
  return (
    <div className="space-y-6 animate-fade-in">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
            <div className="flex justify-between items-start mb-6">
                <div>
                    <h2 className="text-xl font-bold text-slate-800">Geospatial: Team India's Venue Performance</h2>
                    <p className="text-slate-500 text-sm mt-1">Analyzing historical win rates and conditions at key venues</p>
                </div>
                <span className="bg-blue-100 text-blue-800 text-xs font-semibold px-2.5 py-0.5 rounded">Team India Focus</span>
            </div>

            <div className="h-96 w-full">
                <ResponsiveContainer width="100%" height="100%">
                    <ComposedChart
                        layout="vertical"
                        data={INDIA_VENUE_STATS}
                        margin={{ top: 20, right: 30, left: 40, bottom: 20 }}
                    >
                        <CartesianGrid stroke="#f5f5f5" />
                        <XAxis type="number" />
                        <YAxis dataKey="venue" type="category" scale="band" width={140} tick={{fontSize: 12}} />
                        <Tooltip 
                            contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                            cursor={{fill: '#f8fafc'}}
                        />
                        <Legend />
                        <Bar dataKey="wins" name="Wins" stackId="a" fill="#154c79" barSize={20} />
                        <Bar dataKey="losses" name="Losses" stackId="a" fill="#ef4444" barSize={20} />
                        <Line type="monotone" dataKey="avgRunsConceded" name="Avg Runs Conceded" stroke="#f59e0b" strokeWidth={2} />
                    </ComposedChart>
                </ResponsiveContainer>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-8">
                {INDIA_VENUE_STATS.slice(0, 3).map((v) => (
                    <div key={v.venue} className="p-4 bg-slate-50 rounded-lg border border-slate-200">
                        <div className="flex justify-between items-center mb-2">
                            <span className="font-semibold text-slate-700 text-sm">{v.city}</span>
                            <span className={`text-xs px-2 py-1 rounded-full ${v.wins > v.losses ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                                {((v.wins / v.matchesPlayed) * 100).toFixed(0)}% Win Rate
                            </span>
                        </div>
                        <h4 className="font-bold text-lg">{v.venue}</h4>
                        <div className="mt-3 text-sm text-slate-600">
                            Avg Runs Conceded: <span className="font-mono font-medium">{v.avgRunsConceded}</span>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    </div>
  );
};

export default VenueStats;
