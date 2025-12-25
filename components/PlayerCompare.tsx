import React, { useState } from 'react';
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer, Legend, Tooltip } from 'recharts';
import { PLAYERS, TEAM_COLORS } from '../constants';
import { PlayerStats } from '../types';

const PlayerCompare: React.FC = () => {
  const [player1Id, setPlayer1Id] = useState<string>(PLAYERS[0].id);
  const [player2Id, setPlayer2Id] = useState<string>(PLAYERS[1].id);

  const p1 = PLAYERS.find(p => p.id === player1Id);
  const p2 = PLAYERS.find(p => p.id === player2Id);

  const normalize = (val: number, max: number) => (val / max) * 100;

  // Generate normalized data for radar chart based on Role
  const chartData = [
    {
      subject: 'Matches',
      A: p1 ? normalize(p1.matches, 50) : 0,
      B: p2 ? normalize(p2.matches, 50) : 0,
      fullMark: 100,
    },
    {
      subject: 'Runs',
      A: p1 ? normalize(p1.runs, 2500) : 0,
      B: p2 ? normalize(p2.runs, 2500) : 0,
      fullMark: 100,
    },
    {
      subject: 'Average',
      A: p1 ? normalize(p1.average, 70) : 0,
      B: p2 ? normalize(p2.average, 70) : 0,
      fullMark: 100,
    },
    {
      subject: 'Strike Rate',
      A: p1 ? normalize(p1.strikeRate, 120) : 0,
      B: p2 ? normalize(p2.strikeRate, 120) : 0,
      fullMark: 100,
    },
    {
      subject: 'Extras (Low)', // Inverted metric for bowlers, but let's keep it simple: Normalized Extras Count
      A: p1 ? normalize((p1.wides || 0) + (p1.noBalls || 0), 150) : 0,
      B: p2 ? normalize((p2.wides || 0) + (p2.noBalls || 0), 150) : 0,
      fullMark: 100,
    },
    {
      subject: 'Wickets',
      A: p1 ? normalize(p1.wickets || 0, 80) : 0,
      B: p2 ? normalize(p2.wickets || 0, 80) : 0,
      fullMark: 100,
    },
  ];

  return (
    <div className="space-y-8 animate-fade-in">
      <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
        <h2 className="text-xl font-bold text-slate-800 mb-6">Head-to-Head Analysis</h2>
        
        <div className="flex flex-col md:flex-row justify-between gap-8 mb-8">
          <div className="flex-1">
            <label className="block text-sm font-medium text-slate-600 mb-2">Select Player 1</label>
            <select 
              className="w-full p-3 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
              value={player1Id}
              onChange={(e) => setPlayer1Id(e.target.value)}
            >
              {PLAYERS.map(p => <option key={p.id} value={p.id}>{p.name} ({p.country})</option>)}
            </select>
          </div>
          
          <div className="flex items-center justify-center">
            <span className="bg-slate-100 text-slate-500 font-bold rounded-full w-10 h-10 flex items-center justify-center">VS</span>
          </div>

          <div className="flex-1">
            <label className="block text-sm font-medium text-slate-600 mb-2">Select Player 2</label>
            <select 
              className="w-full p-3 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
              value={player2Id}
              onChange={(e) => setPlayer2Id(e.target.value)}
            >
              {PLAYERS.map(p => <option key={p.id} value={p.id}>{p.name} ({p.country})</option>)}
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Stats Cards */}
            <div className="space-y-4">
              {p1 && (
                 <div className="p-4 rounded-lg bg-slate-50 border-l-4" style={{ borderLeftColor: TEAM_COLORS[p1.country] || '#ccc' }}>
                    <h3 className="font-bold text-lg">{p1.name}</h3>
                    <div className="grid grid-cols-2 gap-4 mt-2 text-sm">
                        <div>Matches: <span className="font-semibold">{p1.matches}</span></div>
                        <div>Role: <span className="font-semibold">{p1.role}</span></div>
                        <div>Runs: <span className="font-semibold">{p1.runs}</span></div>
                        <div>Avg: <span className="font-semibold">{p1.average}</span></div>
                        {p1.wickets !== undefined && <div>Wickets: <span className="font-semibold text-green-600">{p1.wickets}</span></div>}
                        {(p1.wides !== undefined) && 
                            <div className="col-span-2 mt-2 p-2 bg-white rounded border border-slate-100">
                                <p className="text-xs text-slate-500 uppercase font-semibold">Extras Analytics</p>
                                <div className="flex gap-4 mt-1">
                                    <span className="text-red-500">Wides: {p1.wides}</span>
                                    <span className="text-orange-500">No Balls: {p1.noBalls}</span>
                                </div>
                            </div>
                        }
                    </div>
                 </div>
              )}

              {p2 && (
                 <div className="p-4 rounded-lg bg-slate-50 border-l-4" style={{ borderLeftColor: TEAM_COLORS[p2.country] || '#ccc' }}>
                    <h3 className="font-bold text-lg">{p2.name}</h3>
                    <div className="grid grid-cols-2 gap-4 mt-2 text-sm">
                        <div>Matches: <span className="font-semibold">{p2.matches}</span></div>
                        <div>Role: <span className="font-semibold">{p2.role}</span></div>
                        <div>Runs: <span className="font-semibold">{p2.runs}</span></div>
                        <div>Avg: <span className="font-semibold">{p2.average}</span></div>
                        {p2.wickets !== undefined && <div>Wickets: <span className="font-semibold text-green-600">{p2.wickets}</span></div>}
                        {(p2.wides !== undefined) && 
                            <div className="col-span-2 mt-2 p-2 bg-white rounded border border-slate-100">
                                <p className="text-xs text-slate-500 uppercase font-semibold">Extras Analytics</p>
                                <div className="flex gap-4 mt-1">
                                    <span className="text-red-500">Wides: {p2.wides}</span>
                                    <span className="text-orange-500">No Balls: {p2.noBalls}</span>
                                </div>
                            </div>
                        }
                    </div>
                 </div>
              )}
            </div>

            {/* Radar Chart */}
            <div className="h-80 w-full relative">
                <ResponsiveContainer width="100%" height="100%">
                    <RadarChart cx="50%" cy="50%" outerRadius="80%" data={chartData}>
                    <PolarGrid />
                    <PolarAngleAxis dataKey="subject" tick={{ fontSize: 10 }} />
                    <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} />
                    <Radar
                        name={p1?.name}
                        dataKey="A"
                        stroke={TEAM_COLORS[p1?.country || ''] || '#8884d8'}
                        fill={TEAM_COLORS[p1?.country || ''] || '#8884d8'}
                        fillOpacity={0.3}
                    />
                    <Radar
                        name={p2?.name}
                        dataKey="B"
                        stroke={TEAM_COLORS[p2?.country || ''] || '#82ca9d'}
                        fill={TEAM_COLORS[p2?.country || ''] || '#82ca9d'}
                        fillOpacity={0.3}
                    />
                    <Legend />
                    <Tooltip />
                    </RadarChart>
                </ResponsiveContainer>
                <p className="text-center text-xs text-slate-400 mt-2">Metrics Normalized to Scale 0-100</p>
            </div>
        </div>
      </div>
    </div>
  );
};

export default PlayerCompare;
