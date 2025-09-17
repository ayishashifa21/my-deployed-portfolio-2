// src/App.jsx
import React from 'react';
import './App.css';
import Card from './components/Card';

const cards = [
  {
    title: 'Web Development',
    description: 'Building modern, responsive websites using React, JavaScript and CSS.',
    image: 'https://source.unsplash.com/800x600/?code,computer'
  },
  {
    title: 'Photography',
    description: 'Capturing natural lighting and creative compositions.',
    image: 'https://source.unsplash.com/800x600/?photography,camera'
  },
  {
    title: 'Fitness & Health',
    description: 'Daily workouts, yoga and nutrition for a balanced lifestyle.',
    image: 'https://source.unsplash.com/800x600/?fitness,yoga'
  }
];

export default function App() {
  return (
    <div className="app">
      <header className="header">
        <h1>Ayisha Shifa</h1>
        <p>Full Stack Developer & Creative Enthusiast</p>
      </header>

      <main className="cards-container">
        {cards.map((c, i) => <Card key={i} {...c} />)}
      </main>
    </div>
  );
}
