import React, { useMemo, useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell } from 'recharts';
import { Filter } from 'lucide-react';
import { WC_HISTORY, TEAM_COLORS } from '../constants';

const Dashboard: React.FC = () => {
  const [selectedCountry, setSelectedCountry] = useState<string>('All');

  // Extract unique countries for filter
  const countries = useMemo(() => {
    const allCountries = new Set<string>();
    WC_HISTORY.forEach(y => {
      allCountries.add(y.winner);
      allCountries.add(y.runnerUp);
      allCountries.add(y.highestScoreInnings.playerCountry);
    });
    return Array.from(allCountries).sort();
  }, []);

  // Filter Data based on selection
  const filteredHistory = useMemo(() => {
    if (selectedCountry === 'All') return WC_HISTORY;
    return WC_HISTORY.filter(h => 
      h.winner === selectedCountry || 
      h.runnerUp === selectedCountry ||
      h.highestScoreInnings.playerCountry === selectedCountry
    );
  }, [selectedCountry]);

  // KPI Calculations
  const kpiStats = useMemo(() => {
    if (selectedCountry === 'All') {
      const counts: Record<string, number> = {};
      WC_HISTORY.forEach(y => counts[y.winner] = (counts[y.winner] || 0) + 1);
      const topWinner = Object.entries(counts).sort((a,b) => b[1] - a[1])[0];
      
      const highestScore = WC_HISTORY.reduce((max, y) => y.highestScoreInnings.runs > max.runs ? y.highestScoreInnings : max, WC_HISTORY[0].highestScoreInnings);

      return {
        totalLabel: "Total Tournaments",
        totalValue: WC_HISTORY.length,
        highlightLabel: "Most Successful",
        highlightValue: `${topWinner[0]} (${topWinner[1]})`,
        scoreLabel: "Highest Innings",
        scoreValue: `${highestScore.runs}`,
        scoreSub: `${highestScore.player} (${highestScore.playerCountry})`,
        lastLabel: "Last Winner",
        lastValue: WC_HISTORY[WC_HISTORY.length - 1].winner
      };
    } else {
      const wins = WC_HISTORY.filter(h => h.winner === selectedCountry).length;
      const runnerUps = WC_HISTORY.filter(h => h.runnerUp === selectedCountry).length;
      const highestScoreEntry = WC_HISTORY
        .filter(h => h.highestScoreInnings.playerCountry === selectedCountry)
        .sort((a, b) => b.highestScoreInnings.runs - a.highestScoreInnings.runs)[0];
      
      const lastAppearance = [...WC_HISTORY].reverse().find(h => h.winner === selectedCountry || h.runnerUp === selectedCountry);

      return {
        totalLabel: "Titles Won",
        totalValue: wins,
        highlightLabel: "Runner-Up Finishes",
        highlightValue: runnerUps,
        scoreLabel: "Best Innings (Player)",
        scoreValue: highestScoreEntry ? `${highestScoreEntry.highestScoreInnings.runs}` : 'N/A',
        scoreSub: highestScoreEntry ? `${highestScoreEntry.highestScoreInnings.player} (${highestScoreEntry.year})` : 'No data',
        lastLabel: "Last Appearance (Final)",
        lastValue: lastAppearance?.year || 'N/A'
      };
    }
  }, [selectedCountry, filteredHistory]);

  const winsByCountry = useMemo(() => {
    const counts: Record<string, number> = {};
    const sourceData = selectedCountry === 'All' ? WC_HISTORY : WC_HISTORY.filter(h => h.winner === selectedCountry);
    
    sourceData.forEach(y => {
      counts[y.winner] = (counts[y.winner] || 0) + 1;
    });
    
    // If specific country selected but has 0 wins, ensure it appears with 0
    if (selectedCountry !== 'All' && !counts[selectedCountry]) {
        counts[selectedCountry] = 0;
    }

    return Object.entries(counts).map(([name, value]) => ({ name, value })).sort((a,b) => b.value - a.value);
  }, [selectedCountry]);

  const highestScoresTrend = useMemo(() => {
    let data = WC_HISTORY.map(y => ({
      year: y.year,
      score: y.highestScoreInnings.runs,
      player: y.highestScoreInnings.player,
      country: y.highestScoreInnings.playerCountry
    }));

    if (selectedCountry !== 'All') {
      data = data.filter(d => d.country === selectedCountry);
    }
    return data;
  }, [selectedCountry]);

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Filter Header */}
      <div className="flex justify-between items-center bg-white p-4 rounded-xl border border-slate-100 shadow-sm">
        <div className="flex items-center gap-2 text-slate-600">
           <Filter size={20} />
           <span className="font-medium text-sm">Dashboard Filter</span>
        </div>
        <select 
            value={selectedCountry} 
            onChange={(e) => setSelectedCountry(e.target.value)}
            className="bg-slate-50 border border-slate-200 text-slate-800 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block p-2.5 outline-none min-w-[200px]"
        >
            <option value="All">All Countries</option>
            {countries.map(c => <option key={c} value={c}>{c}</option>)}
        </select>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
          <h3 className="text-slate-500 text-sm font-medium">{kpiStats.totalLabel}</h3>
          <p className="text-3xl font-bold text-slate-800">{kpiStats.totalValue}</p>
          <p className="text-xs text-slate-400 mt-1">{selectedCountry === 'All' ? '1975 - 2023' : `Matches: ${selectedCountry}`}</p>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
          <h3 className="text-slate-500 text-sm font-medium">{kpiStats.highlightLabel}</h3>
          <p className="text-3xl font-bold text-yellow-600">{kpiStats.highlightValue}</p>
          <p className="text-xs text-slate-400 mt-1">{selectedCountry === 'All' ? '6 Titles' : 'Finalist'}</p>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
          <h3 className="text-slate-500 text-sm font-medium">{kpiStats.scoreLabel}</h3>
          <p className="text-3xl font-bold text-slate-800">{kpiStats.scoreValue}</p>
          <p className="text-xs text-slate-400 mt-1">{kpiStats.scoreSub}</p>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
          <h3 className="text-slate-500 text-sm font-medium">{kpiStats.lastLabel}</h3>
          <p className="text-3xl font-bold text-slate-800">{kpiStats.lastValue}</p>
          <p className="text-xs text-slate-400 mt-1">{selectedCountry === 'All' ? '2023 Edition' : 'Year'}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Wins Chart */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
          <h3 className="text-lg font-semibold text-slate-800 mb-4">{selectedCountry === 'All' ? 'World Cup Titles by Country' : `Titles: ${selectedCountry}`}</h3>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={winsByCountry} layout="vertical" margin={{ top: 5, right: 30, left: 40, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" horizontal={false} />
                <XAxis type="number" allowDecimals={false} />
                <YAxis dataKey="name" type="category" width={100} tick={{fontSize: 12}} />
                <Tooltip cursor={{fill: 'transparent'}} contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
                <Bar dataKey="value" fill="#3b82f6" radius={[0, 4, 4, 0]}>
                  {winsByCountry.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={TEAM_COLORS[entry.name] || '#94a3b8'} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Win Distribution */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
          <h3 className="text-lg font-semibold text-slate-800 mb-4">Championship Distribution</h3>
          <div className="h-80">
            {selectedCountry === 'All' ? (
                <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                    <Pie
                    data={winsByCountry}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={100}
                    paddingAngle={5}
                    dataKey="value"
                    >
                    {winsByCountry.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={TEAM_COLORS[entry.name] || '#94a3b8'} />
                    ))}
                    </Pie>
                    <Tooltip />
                    <Legend />
                </PieChart>
                </ResponsiveContainer>
            ) : (
                <div className="flex flex-col items-center justify-center h-full text-center">
                    <p className="text-4xl font-bold text-slate-800 mb-2">{winsByCountry.find(w => w.name === selectedCountry)?.value || 0}</p>
                    <p className="text-slate-500">Titles Won</p>
                    <div className="w-full max-w-[200px] h-2 bg-slate-100 rounded-full mt-4 overflow-hidden">
                        <div 
                            className="h-full bg-indigo-600 rounded-full" 
                            style={{ width: `${((winsByCountry.find(w => w.name === selectedCountry)?.value || 0) / WC_HISTORY.length) * 100}%` }}
                        />
                    </div>
                    <p className="text-xs text-slate-400 mt-2">
                        {((winsByCountry.find(w => w.name === selectedCountry)?.value || 0) / WC_HISTORY.length * 100).toFixed(1)}% of all World Cups
                    </p>
                </div>
            )}
          </div>
        </div>
      </div>

      {/* Trends Chart */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
        <h3 className="text-lg font-semibold text-slate-800 mb-4">{selectedCountry === 'All' ? 'Highest Individual Score Trend (1975-2023)' : `Highest Innings by ${selectedCountry} Players (Top per WC)`}</h3>
        <div className="h-80">
          {highestScoresTrend.length > 0 ? (
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={highestScoresTrend} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="year" />
                <YAxis domain={[100, 250]} />
                <Tooltip 
                  content={({ active, payload, label }) => {
                    if (active && payload && payload.length) {
                      return (
                        <div className="bg-white p-3 border border-slate-200 shadow-lg rounded-lg">
                          <p className="font-bold">{label}</p>
                          <p className="text-indigo-600">{payload[0].payload.player}: {payload[0].value}</p>
                          <p className="text-xs text-slate-400">{payload[0].payload.country}</p>
                        </div>
                      );
                    }
                    return null;
                  }}
                />
                <Line type="monotone" dataKey="score" stroke="#6366f1" strokeWidth={3} activeDot={{ r: 8 }} />
              </LineChart>
            </ResponsiveContainer>
          ) : (
             <div className="h-full flex flex-col items-center justify-center text-slate-400">
                <p>No high score records found for {selectedCountry} in this dataset.</p>
                <p className="text-xs mt-1">Note: Only top scorer of each tournament is tracked.</p>
             </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;