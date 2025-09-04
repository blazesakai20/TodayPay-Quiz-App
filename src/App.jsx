import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Quiz from './pages/Quiz';
import Results from './pages/Results';
import Topbar from './components/Topbar';
export default function App(){ 
  return (
    <div className="min-h-screen flex flex-col">
      <Topbar />
      <main className="flex-1 py-12">
        <Routes>
          <Route path='/' element={<Home/>} />
          <Route path='/quiz' element={<Quiz/>} />
          <Route path='/results' element={<Results/>} />
        </Routes>
      </main>
      <footer className="text-center text-sm text-slate-500 py-6">Quiz App — Redesigned UI</footer>
    </div>
  )
}