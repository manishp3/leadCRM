import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Features from './components/Features';
import Benefits from './components/Benefits';
import CTA from './components/CTA';
import Footer from './components/Footer';
import './App.css';
import SlideText from './components/SlideText';
import VideoInfo from './components/VideoInfo';
import Testimonials from './components/Testimonials';
import Rating from './components/Rating';
import Floating from './components/Floating';
import YourCRM from './components/YourCRM';
import Revenue from './components/Revenue';
import Questions from './components/Questions';
import ChatBot from 'react-chatbotify';
import Chatboat from './components/Chatboat';
import Sales from './components/Sales';

function App() {
  return (
    <div className="App">

      <Header />

      <main>
        <Hero />
        <SlideText />
        <VideoInfo />
        <Testimonials />
        <Rating />
        <Sales />
        <Floating />
        <YourCRM />
        <Revenue />
        <Questions />
        <Chatboat />
        {/*<Features />
        <Benefits />
        <CTA /> */}
      </main>
      <Footer />
    </div>
  );
}

export default App;
