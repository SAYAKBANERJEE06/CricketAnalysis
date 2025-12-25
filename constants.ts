import { WorldCupYear, PlayerStats, VenueStat } from './types';

export const WC_HISTORY: WorldCupYear[] = [
  { year: 1975, winner: 'West Indies', runnerUp: 'Australia', host: 'England', highestScoreInnings: { player: 'Glenn Turner', runs: 171, opponent: 'East Africa', playerCountry: 'New Zealand' } },
  { year: 1979, winner: 'West Indies', runnerUp: 'England', host: 'England', highestScoreInnings: { player: 'Viv Richards', runs: 138, opponent: 'England', playerCountry: 'West Indies' } },
  { year: 1983, winner: 'India', runnerUp: 'West Indies', host: 'England', highestScoreInnings: { player: 'Kapil Dev', runs: 175, opponent: 'Zimbabwe', playerCountry: 'India' } },
  { year: 1987, winner: 'Australia', runnerUp: 'England', host: 'India/Pakistan', highestScoreInnings: { player: 'Viv Richards', runs: 181, opponent: 'Sri Lanka', playerCountry: 'West Indies' } },
  { year: 1992, winner: 'Pakistan', runnerUp: 'England', host: 'Australia/NZ', highestScoreInnings: { player: 'Rameez Raja', runs: 119, opponent: 'New Zealand', playerCountry: 'Pakistan' } },
  { year: 1996, winner: 'Sri Lanka', runnerUp: 'Australia', host: 'India/Pak/SL', highestScoreInnings: { player: 'Gary Kirsten', runs: 188, opponent: 'UAE', playerCountry: 'South Africa' } },
  { year: 1999, winner: 'Australia', runnerUp: 'Pakistan', host: 'England', highestScoreInnings: { player: 'Sourav Ganguly', runs: 183, opponent: 'Sri Lanka', playerCountry: 'India' } },
  { year: 2003, winner: 'Australia', runnerUp: 'India', host: 'South Africa', highestScoreInnings: { player: 'Craig Wishart', runs: 172, opponent: 'Namibia', playerCountry: 'Zimbabwe' } },
  { year: 2007, winner: 'Australia', runnerUp: 'Sri Lanka', host: 'West Indies', highestScoreInnings: { player: 'Imran Nazir', runs: 160, opponent: 'Zimbabwe', playerCountry: 'Pakistan' } },
  { year: 2011, winner: 'India', runnerUp: 'Sri Lanka', host: 'India/Ban/SL', highestScoreInnings: { player: 'Virender Sehwag', runs: 175, opponent: 'Bangladesh', playerCountry: 'India' } },
  { year: 2015, winner: 'Australia', runnerUp: 'New Zealand', host: 'Australia/NZ', highestScoreInnings: { player: 'Martin Guptill', runs: 237, opponent: 'West Indies', playerCountry: 'New Zealand' } },
  { year: 2019, winner: 'England', runnerUp: 'New Zealand', host: 'England', highestScoreInnings: { player: 'David Warner', runs: 166, opponent: 'Bangladesh', playerCountry: 'Australia' } },
  { year: 2023, winner: 'Australia', runnerUp: 'India', host: 'India', highestScoreInnings: { player: 'Glenn Maxwell', runs: 201, opponent: 'Afghanistan', playerCountry: 'Australia' } },
];

export const PLAYERS: PlayerStats[] = [
  { id: '1', name: 'Sachin Tendulkar', country: 'India', role: 'Batsman', matches: 45, runs: 2278, average: 56.95, strikeRate: 88.98, hundreds: 6, wides: 0, noBalls: 0 },
  { id: '2', name: 'Ricky Ponting', country: 'Australia', role: 'Batsman', matches: 46, runs: 1743, average: 45.86, strikeRate: 79.95, hundreds: 5, wides: 0, noBalls: 0 },
  { id: '3', name: 'Kumar Sangakkara', country: 'Sri Lanka', role: 'Batsman', matches: 37, runs: 1532, average: 56.74, strikeRate: 86.55, hundreds: 5, wides: 0, noBalls: 0 },
  { id: '4', name: 'Virat Kohli', country: 'India', role: 'Batsman', matches: 37, runs: 1795, average: 59.83, strikeRate: 88.20, hundreds: 5, wides: 0, noBalls: 0 },
  { id: '5', name: 'Rohit Sharma', country: 'India', role: 'Batsman', matches: 28, runs: 1575, average: 60.57, strikeRate: 105.49, hundreds: 7, wides: 0, noBalls: 0 },
  { id: '6', name: 'Glenn McGrath', country: 'Australia', role: 'Bowler', matches: 39, runs: 115, average: 10.5, strikeRate: 40.0, hundreds: 0, wickets: 71, economy: 3.96, wides: 25, noBalls: 4 },
  { id: '7', name: 'Muttiah Muralitharan', country: 'Sri Lanka', role: 'Bowler', matches: 40, runs: 69, average: 6.9, strikeRate: 70.0, hundreds: 0, wickets: 68, economy: 3.88, wides: 42, noBalls: 12 },
  { id: '8', name: 'Wasim Akram', country: 'Pakistan', role: 'Bowler', matches: 38, runs: 400, average: 22.0, strikeRate: 90.0, hundreds: 0, wickets: 55, economy: 4.04, wides: 88, noBalls: 35 },
  { id: '9', name: 'Lasith Malinga', country: 'Sri Lanka', role: 'Bowler', matches: 29, runs: 100, average: 5.0, strikeRate: 60.0, hundreds: 0, wickets: 56, economy: 5.51, wides: 76, noBalls: 28 },
  { id: '10', name: 'Mitchell Starc', country: 'Australia', role: 'Bowler', matches: 28, runs: 150, average: 12.0, strikeRate: 80.0, hundreds: 0, wickets: 65, economy: 5.15, wides: 65, noBalls: 8 },
  { id: '11', name: 'Shoaib Akhtar', country: 'Pakistan', role: 'Bowler', matches: 19, runs: 50, average: 5.0, strikeRate: 50.0, hundreds: 0, wickets: 30, economy: 5.20, wides: 94, noBalls: 45 }, // High extras
];

export const INDIA_VENUE_STATS: VenueStat[] = [
  { venue: 'Wankhede Stadium', city: 'Mumbai', matchesPlayed: 6, wins: 4, losses: 2, avgRunsConceded: 245 },
  { venue: 'Eden Gardens', city: 'Kolkata', matchesPlayed: 8, wins: 5, losses: 3, avgRunsConceded: 230 },
  { venue: 'M. Chinnaswamy', city: 'Bangalore', matchesPlayed: 7, wins: 5, losses: 1, avgRunsConceded: 290 },
  { venue: 'MA Chidambaram', city: 'Chennai', matchesPlayed: 5, wins: 3, losses: 2, avgRunsConceded: 215 },
  { venue: 'Feroz Shah Kotla', city: 'Delhi', matchesPlayed: 5, wins: 5, losses: 0, avgRunsConceded: 205 },
  { venue: 'Old Trafford', city: 'Manchester', matchesPlayed: 4, wins: 2, losses: 2, avgRunsConceded: 240 },
  { venue: 'MCG', city: 'Melbourne', matchesPlayed: 5, wins: 3, losses: 2, avgRunsConceded: 260 },
  { venue: 'The Oval', city: 'London', matchesPlayed: 4, wins: 1, losses: 3, avgRunsConceded: 280 },
];

export const TEAM_COLORS: Record<string, string> = {
  India: '#154c79',
  Australia: '#f1c40f',
  'Sri Lanka': '#2980b9',
  Pakistan: '#27ae60',
  England: '#c0392b',
  'West Indies': '#8e44ad',
  'New Zealand': '#2c3e50',
  'South Africa': '#006400',
  'Zimbabwe': '#d35400',
};