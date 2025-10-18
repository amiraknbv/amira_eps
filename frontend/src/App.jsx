import React from 'react';
import HeroHeader from './components/HeroHeader.jsx';
import TourForm from './components/TourForm.jsx';
import StatusBanner from './components/StatusBanner.jsx';
import VideoResult from './components/VideoResult.jsx';
import useGenerateVideo from './hooks/useGenerateVideo.js';
import './styles/layout.css';

const App = () => {
  const { triggerGeneration, result, reset, error, isLoading } = useGenerateVideo();

  const handleSubmit = async (payload) => {
    try {
      await triggerGeneration(payload);
    } catch (err) {
      console.error('Generation request failed', err);
    }
  };

  return (
    <div className="layout">
      <HeroHeader />
      <StatusBanner isGenerating={isLoading} error={error} />
      <div className="grid">
        <TourForm onSubmit={handleSubmit} isSubmitting={isLoading} />
        <VideoResult result={result} onReset={reset} />
      </div>
      <footer className="footer">
        <p>
          Inspired by Higgsfield&apos;s product surface. Built for travel brands that need immersive
          visuals fast.
        </p>
        <span>© {new Date().getFullYear()} VoyageFlow Studio</span>
      </footer>
    </div>
  );
};

export default App;
