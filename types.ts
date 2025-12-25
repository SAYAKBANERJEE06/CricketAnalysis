export interface WorldCupYear {
  year: number;
  winner: string;
  runnerUp: string;
  host: string;
  highestScoreInnings: {
    player: string;
    runs: number;
    opponent: string;
    playerCountry: string;
  };
}

export interface PlayerStats {
  id: string;
  name: string;
  country: string;
  matches: number;
  runs: number;
  average: number;
  strikeRate: number;
  hundreds: number;
  wickets?: number;
  economy?: number;
  wides?: number;
  noBalls?: number;
  role: 'Batsman' | 'Bowler' | 'All-Rounder';
}

export interface VenueStat {
  venue: string;
  city: string;
  matchesPlayed: number;
  wins: number;
  losses: number;
  avgRunsConceded: number;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: Date;
}