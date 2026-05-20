/* eslint-disable */
import React, { useState, useEffect } from "react";
import './App.css';

const firebaseConfig = {
  apiKey: process.env.REACT_APP_FIREBASE_API_KEY,
  authDomain: process.env.REACT_APP_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.REACT_APP_FIREBASE_PROJECT_ID,
  storageBucket: process.env.REACT_APP_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.REACT_APP_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.REACT_APP_FIREBASE_APP_ID,
  measurementId: process.env.REACT_APP_FIREBASE_MEASUREMENT_ID,
  databaseURL: process.env.REACT_APP_FIREBASE_DATABASE_URL
};

const DEFAULT_ROUND = {
  title: "Rodada 1",
  deadline: "2026-06-11T16:00", 
  games: [
    { id: 1, home: { name: "México", code: "mx" }, away: { name: "África do Sul", code: "za" }, date: "Jogo de Abertura - 11/06 às 16:00" },
    { id: 2, home: { name: "Brasil", code: "br" }, away: { name: "Marrocos", code: "ma" }, date: "Fase de Grupos - 1ª Rodada" },
    { id: 3, home: { name: "Estados Unidos", code: "us" }, away: { name: "Paraguai", code: "py" }, date: "Fase de Grupos - 1ª Rodada" }
  ]
};

export default function App() {
  const [firebaseReady, setFirebaseReady] = useState(false);

  useEffect(() => {
    const loadFirebase = async () => {
      try {
        const scriptApp = document.createElement("script");
        scriptApp.src = "https://www.gstatic.com/firebasejs/10.8.0/firebase-app-compat.js";
        document.head.appendChild(scriptApp);
        scriptApp.onload = () => {
          const scriptDb = document.createElement("script");
          scriptDb.src = "https://www.gstatic.com/firebasejs/10.8.0/firebase-database-compat.js";
          document.head.appendChild(scriptDb);
          scriptDb.onload = () => setFirebaseReady(true);
        };
      } catch (err) { console.error(err); }
    };
    loadFirebase();
  }, []);

  return (
    <div className="app">
      <div className="header">
        <div className="header-clinic">Desafio da Copa 2026</div>
        <div className="header-title">Palpites <span>Premiados</span></div>
      </div>
      
      {DEFAULT_ROUND.games.map((game) => (
        <div key={game.id} className="game-card">
          <p>{game.home.name} x {game.away.name}</p>
          <div className="matchup">
            <img src={`https://flagcdn.com/w40/${game.home.code}.png`} className="flag-img" alt={game.home.name} />
            <div className="score-input-wrap">
              <button className="score-btn">-</button> 0 <button className="score-btn">+</button>
            </div>
            <span>×</span>
            <div className="score-input-wrap">
              <button className="score-btn">-</button> 0 <button className="score-btn">+</button>
            </div>
            <img src={`https://flagcdn.com/w40/${game.away.code}.png`} className="flag-img" alt={game.away.name} />
          </div>
        </div>
      ))}
      <button className="submit-btn">Confirmar Meus Palpites</button>
    </div>
  );
}