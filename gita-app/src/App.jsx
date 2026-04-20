import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useEffect, useRef, useState } from "react";
import Home from "./pages/Home";
import Situation from "./pages/Situation";

function App() {
  const [ambientOn, setAmbientOn] = useState(true);
  const [audioUnlocked, setAudioUnlocked] = useState(false);
  const [language, setLanguage] = useState("en");
  const [ambientVolume, setAmbientVolume] = useState(0.3);

  const ambientAudioRef = useRef(null);

  useEffect(() => {
    const audio = ambientAudioRef.current;
    if (!audio) return;

    audio.loop = true;
    audio.volume = 0;

    audio.play().then(() => {
      setAudioUnlocked(true);
    }).catch(() => {});
  }, []);

  useEffect(() => {
    const unlockAudio = () => {
      const audio = ambientAudioRef.current;
      if (!audio || audioUnlocked) return;

      audio.play().then(() => {
        setAudioUnlocked(true);
      }).catch(() => {});
    };

    window.addEventListener("click", unlockAudio);
    return () => window.removeEventListener("click", unlockAudio);
  }, [audioUnlocked]);

  useEffect(() => {
    const audio = ambientAudioRef.current;
    if (!audio) return;

    let fadeInterval;

    if (ambientOn) {
      audio.play().catch(() => {});
      fadeInterval = setInterval(() => {
        if (audio.volume < ambientVolume) {
          audio.volume = Math.min(audio.volume + 0.02, ambientVolume);
        } else if (audio.volume > ambientVolume) {
          audio.volume = Math.max(audio.volume - 0.02, ambientVolume);
        } else {
          clearInterval(fadeInterval);
        }
      }, 120);
    } else {
      fadeInterval = setInterval(() => {
        if (audio.volume > 0.02) {
          audio.volume = Math.max(audio.volume - 0.02, 0);
        } else {
          audio.volume = 0;
          audio.pause();
          clearInterval(fadeInterval);
        }
      }, 120);
    }

    return () => {
      if (fadeInterval) clearInterval(fadeInterval);
    };
  }, [ambientOn, ambientVolume]);

  return (
    <>
      <audio ref={ambientAudioRef} preload="auto">
        <source src="/audio/ambient-chant.mp3" type="audio/mpeg" />
      </audio>

      <BrowserRouter>
        <Routes>
          <Route
            path="/"
            element={
              <Home
                ambientOn={ambientOn}
                setAmbientOn={setAmbientOn}
                language={language}
                setLanguage={setLanguage}
              />
            }
          />
          <Route
            path="/state/:id"
            element={
              <Situation
                ambientOn={ambientOn}
                setAmbientOn={setAmbientOn}
                language={language}
                setLanguage={setLanguage}
                setAmbientVolume={setAmbientVolume}
              />
            }
          />
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;