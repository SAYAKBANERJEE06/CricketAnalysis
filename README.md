# Preview

[https://cricket-analysis.vercel.app]


# CricSight - Cricket World Cup Analytics

CricSight is a professional-grade Business Intelligence (BI) dashboard designed for the visualization and deep-dive analysis of historical Cricket World Cup data. It features interactive data modeling, player comparison tools, and geospatial venue insights.

##  Features

### 1. World Cup Overview Dashboard
* **Interactive KPIs**: Real-time tracking of total tournaments, most successful teams, highest individual scores, and championship history.
* **Dynamic Context Filtering**: Global filtering system allows users to isolate data by country to analyze specific title runs, win rates, and scoring trends.
* **Advanced Visualizations**:
    * **Titles by Country**: Ranked distribution of tournament victories.
    * **Championship Distribution**: Proportional analysis of global titles.
    * **Performance Trends**: Multi-decade line charts tracking the evolution of high-score benchmarks (1975–2023).

### 2. Player Analytics (Comparison Tool)
* **Head-to-Head Benchmarking**: Side-by-side comparison engine for evaluating player performance metrics.
* **Multi-Dimensional Radar Charts**: Visual normalization of key performance indicators:
    * Batting: Runs, Average, Strike Rate.
    * Bowling: Wickets, Economy, and Strike Rate.
    * Discipline: Extras control and match consistency.
* **Granular Stat Cards**: Detailed breakdown of player roles, career centuries, and efficiency ratings.

### 3. Venue & Geospatial Insights
* **Venue Performance Matrix**: Analysis of team success rates across international cricket grounds.
* **Stadium Metrics**: Statistical correlation between venue types, Win/Loss ratios, and Average Runs Conceded.
* **Composed Charts**: High-density visuals mapping match outcomes against run-rate trends per stadium.

##  Tech Stack

* **Frontend Framework**: React 19
* **Language**: TypeScript (Strictly Typed)
* **Styling**: Tailwind CSS
* **Visualization Engine**: Recharts (D3-based)
* **Icons**: Lucide React
* **State Management**: React Context & Hooks

##  Setup & Installation



1.  **Install Dependencies**:
    ```bash
    npm install
    ```

2.  **Start Development Server**:
    ```bash
    npm start
    ```

3.  **Production Build**:
    ```bash
    npm run build
    ```

##  Data Architecture

The application utilizes a structured relational dataset (located in `src/data/constants.ts`) covering:
* **World Cup Records**: Comprehensive finals data from 1975 to 2023.
* **Player Profiles**: Statistical snapshots of legendary cricketers with normalized metrics for comparison.
* **Venue Intelligence**: Historical performance data for 8 major international stadiums.

##  Usage Guide

* **Global Filters**: Use the primary navigation filter to update the dashboard view from "Global" to specific team performance.
* **Comparative Analysis**: Navigate to the Player Tool and select two athletes from the dropdowns to generate a comparative radar profile.
* **Performance Tracking**: Hover over chart elements in the Overview tab for precise data tooltips and historical context.

---
*CricSight: Precision analytics for the world's most celebrated cricket tournament.*# CricketAnalysis
