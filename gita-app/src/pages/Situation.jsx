import { useParams, Link } from "react-router-dom";
import { useMemo, useRef, useState, useEffect } from "react";
import { states } from "../data/states";
import { verses } from "../data/verses";
import { translations } from "../data/translations";
import Feedback from "../components/Feedback";

export default function Situation({
  ambientOn,
  setAmbientOn,
  language,
  setLanguage,
  setAmbientVolume,
}) {
  const { id } = useParams();
  const [openVerseId, setOpenVerseId] = useState(null);
  const [playingVerseId, setPlayingVerseId] = useState(null);

  const verseAudioRef = useRef(null);

  const state = useMemo(() => states.find((s) => s.id === id), [id]);
  const t = translations[language];

  useEffect(() => {
    return () => {
      if (verseAudioRef.current) {
        verseAudioRef.current.pause();
      }
      setAmbientVolume(0.3);
    };
  }, [setAmbientVolume]);

  if (!state) {
    return <div style={{ padding: "2rem" }}>State not found</div>;
  }

  const translatedState = t.states[state.id];
  const relatedVerses = verses.filter((v) => v.states.includes(id));

  const toggleVerse = (verseId) => {
    setOpenVerseId((prev) => (prev === verseId ? null : verseId));

    if (verseAudioRef.current) {
      verseAudioRef.current.pause();
      verseAudioRef.current.currentTime = 0;
    }

    setPlayingVerseId(null);
    setAmbientVolume(0.3);
  };

  const handleVerseAudioToggle = (verse) => {
    if (!verseAudioRef.current) return;

    if (playingVerseId === verse.id) {
      verseAudioRef.current.pause();
      verseAudioRef.current.currentTime = 0;
      setPlayingVerseId(null);
      setAmbientVolume(0.3);
      return;
    }

    verseAudioRef.current.src = verse.chantFile;
    verseAudioRef.current.load();

    verseAudioRef.current
      .play()
      .then(() => {
        setPlayingVerseId(verse.id);
        setAmbientVolume(0.08);
      })
      .catch((error) => {
        console.error("Verse audio could not play:", error);
      });
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        padding: "40px 20px 60px",
        background: state.theme.background,
        display: "flex",
        justifyContent: "center",
      }}
    >
      <audio
        ref={verseAudioRef}
        preload="auto"
        onEnded={() => {
          setPlayingVerseId(null);
          setAmbientVolume(0.3);
        }}
      />

      <div style={{ width: "100%", maxWidth: "980px" }}>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: "22px",
            gap: "12px",
            flexWrap: "wrap",
          }}
        >
          <Link
            to="/"
            style={{
              color: state.theme.accent,
              textDecoration: "none",
              fontSize: "15px",
            }}
          >
            {t.backToStates}
          </Link>

          <div
            style={{
              display: "flex",
              gap: "10px",
              alignItems: "center",
              flexWrap: "wrap",
            }}
          >
            <div>
              <label
                style={{
                  marginRight: "10px",
                  color: "#5b4630",
                  fontSize: "14px",
                }}
              >
                {t.chooseLanguage}
              </label>
              <select
                value={language}
                onChange={(e) => setLanguage(e.target.value)}
                style={{
                  border: "1px solid rgba(139,111,71,0.2)",
                  background: "rgba(255,255,255,0.8)",
                  color: "#5b4630",
                  borderRadius: "10px",
                  padding: "10px 12px",
                  fontSize: "14px",
                }}
              >
                <option value="en">English</option>
                <option value="hi">हिन्दी</option>
                <option value="cs">Čeština</option>
                <option value="gu">ગુજરાતી</option>
                <option value="te">తెలుగు</option>
              </select>
            </div>

            <button
              onClick={() => setAmbientOn((prev) => !prev)}
              style={{
                border: "1px solid rgba(139,111,71,0.2)",
                background: ambientOn ? "#e9dcc3" : "rgba(255,255,255,0.72)",
                color: "#5b4630",
                borderRadius: "999px",
                padding: "10px 16px",
                cursor: "pointer",
                fontSize: "14px",
              }}
            >
              {ambientOn ? t.ambientOn : t.ambientOff}
            </button>
          </div>
        </div>

        <div
          style={{
            background: state.theme.card,
            border: "1px solid rgba(139,111,71,0.18)",
            borderRadius: "24px",
            padding: "30px",
            marginBottom: "28px",
            boxShadow: "0 10px 30px rgba(90,72,42,0.06)",
          }}
        >
          <div
            style={{
              fontSize: "13px",
              letterSpacing: "2px",
              color: state.theme.accent,
              marginBottom: "10px",
            }}
          >
            {t.innerState}
          </div>

          <h2
            style={{
              margin: 0,
              fontSize: "42px",
              color: "#3e2f1f",
              lineHeight: 1.1,
            }}
          >
            {translatedState.title}
          </h2>

          <p
            style={{
              marginTop: "14px",
              marginBottom: 0,
              color: "#6c5a43",
              fontSize: "18px",
              lineHeight: 1.8,
            }}
          >
            {translatedState.moodLine}
          </p>

          <h4
            style={{
              marginTop: "24px",
              marginBottom: "12px",
              color: "#5f4b33",
            }}
          >
            {t.commonSituations}
          </h4>

          <ul
            style={{
              margin: 0,
              paddingLeft: "20px",
              color: "#6c5a43",
              lineHeight: 1.9,
              fontSize: "17px",
            }}
          >
            {translatedState.problems.map((p, i) => (
              <li key={i}>{p}</li>
            ))}
          </ul>
        </div>

        <div
          style={{
            marginBottom: "12px",
            color: "#5f4b33",
            fontSize: "30px",
            fontWeight: "600",
          }}
        >
          {t.guidanceTitle}
        </div>

        <div
          style={{
            marginBottom: "20px",
            color: "#6c5a43",
            fontSize: "16px",
            lineHeight: 1.8,
          }}
        >
          {t.guidanceIntro}
        </div>

        {relatedVerses.map((v) => {
          const isOpen = openVerseId === v.id;
          const isPlaying = playingVerseId === v.id;
          const translatedVerse = t.verses[v.id];

          return (
            <div
              key={v.id}
              style={{
                marginTop: "18px",
                padding: "24px",
                borderRadius: "22px",
                background: state.theme.card,
                border: "1px solid rgba(139,111,71,0.18)",
                boxShadow: "0 10px 30px rgba(90,72,42,0.06)",
              }}
            >
              <div
                style={{
                  fontSize: "13px",
                  letterSpacing: "2px",
                  color: state.theme.accent,
                  marginBottom: "10px",
                }}
              >
                VERSE {v.id}
              </div>

              <div
                style={{
                  fontSize: "26px",
                  fontWeight: "600",
                  color: "#3e2f1f",
                  marginBottom: "10px",
                }}
              >
                {translatedVerse.principle}
              </div>

              <div
                style={{
                  color: "#6c5a43",
                  fontSize: "16px",
                  lineHeight: 1.8,
                  marginBottom: "16px",
                }}
              >
                {translatedVerse.preview}
              </div>

              <button
                onClick={() => toggleVerse(v.id)}
                style={{
                  border: "none",
                  background: "#ead9ba",
                  color: "#4b3823",
                  padding: "12px 18px",
                  borderRadius: "999px",
                  cursor: "pointer",
                  fontSize: "15px",
                  fontWeight: "500",
                }}
              >
                {isOpen ? t.closeGuidance : t.readGuidance}
              </button>

              {isOpen && (
                <div style={{ marginTop: "22px" }}>
                  <div
                    style={{
                      marginBottom: "14px",
                      fontSize: "15px",
                      color: "#7a664b",
                    }}
                  >
                    {t.guidanceIntro}
                  </div>

                  <button
                    onClick={() => handleVerseAudioToggle(v)}
                    style={{
                      border: "1px solid rgba(139,111,71,0.18)",
                      background: "rgba(255,255,255,0.8)",
                      color: "#5b4630",
                      padding: "10px 16px",
                      borderRadius: "999px",
                      cursor: "pointer",
                      fontSize: "14px",
                      marginBottom: "18px",
                    }}
                  >
                    {isPlaying ? `⏹ ${t.stopVerseChant}` : `🔊 ${t.playVerseChant}`}
                  </button>

                  <div
                    style={{
                      whiteSpace: "pre-line",
                      fontSize: "24px",
                      lineHeight: 1.9,
                      color: "#3e2f1f",
                      marginBottom: "20px",
                      textAlign: "center",
                      padding: "18px",
                      borderRadius: "18px",
                      background: "rgba(248,243,232,0.85)",
                    }}
                  >
                    {v.verse}
                  </div>

                  <p
                    style={{
                      color: "#5f4b33",
                      lineHeight: 1.85,
                      fontSize: "17px",
                    }}
                  >
                    <strong>{t.meaning}:</strong> {translatedVerse.meaning}
                  </p>

                  <p
                    style={{
                      color: "#5f4b33",
                      lineHeight: 1.85,
                      fontSize: "17px",
                    }}
                  >
                    <strong>{t.lifeExplanation}:</strong> {translatedVerse.explanation}
                  </p>

                  <div
                    style={{
                      marginTop: "18px",
                      padding: "18px",
                      borderRadius: "16px",
                      background: "rgba(248,243,232,0.9)",
                      border: "1px solid rgba(139,111,71,0.12)",
                    }}
                  >
                    <div
                      style={{
                        fontSize: "18px",
                        fontWeight: "600",
                        color: "#4f3d28",
                        marginBottom: "10px",
                      }}
                    >
                      {t.roleGuidance}
                    </div>

                    <ul
                      style={{
                        margin: 0,
                        paddingLeft: "20px",
                        color: "#6c5a43",
                        lineHeight: 1.9,
                        fontSize: "16px",
                      }}
                    >
                      <li>
                        <strong>{t.student}:</strong> {translatedVerse.roles.student}
                      </li>
                      <li>
                        <strong>{t.professional}:</strong>{" "}
                        {translatedVerse.roles.professional}
                      </li>
                      <li>
                        <strong>{t.parent}:</strong> {translatedVerse.roles.parent}
                      </li>
                    </ul>
                  </div>

                  <div
                    style={{
                      marginTop: "18px",
                      padding: "16px 18px",
                      borderRadius: "14px",
                      background: "#efe3cd",
                      color: "#4a3824",
                      fontSize: "16px",
                      lineHeight: 1.8,
                    }}
                  >
                    <strong>{t.takeaway}:</strong> {translatedVerse.takeaway}
                  </div>

                  <Feedback />

                <div
                style={{
                    marginTop: "18px",
                    padding: "18px",
                    borderRadius: "16px",
                    background: "rgba(255,255,255,0.72)",
                    border: "1px solid rgba(139,111,71,0.16)",
                    textAlign: "center",
                }}
                >
                <div
                    style={{
                    fontSize: "18px",
                    fontWeight: "600",
                    color: "#4f3d28",
                    marginBottom: "10px",
                    }}
                >
                    Support or collaborate
                </div>

                <p
                    style={{
                    margin: "0 0 10px",
                    fontSize: "15px",
                    color: "#6c5a43",
                    lineHeight: 1.8,
                    }}
                >
                    If this resonates, feel free to support the project or reach out directly.
                </p>

                <div
                    style={{
                    margin: "16px auto 14px",
                    width: "220px",
                    maxWidth: "100%",
                    padding: "12px",
                    borderRadius: "16px",
                    background: "rgba(248,243,232,0.9)",
                    border: "1px solid rgba(139,111,71,0.12)",
                    }}
                >
                    <img
                    src="/support-qr.png"
                    alt="UPI QR code"
                    style={{
                        width: "100%",
                        height: "auto",
                        display: "block",
                        borderRadius: "12px",
                    }}
                    />
                </div>

                <p
                    style={{
                    margin: "0 0 6px",
                    color: "#5b4630",
                    fontSize: "15px",
                    fontWeight: "500",
                    }}
                >
                    Scan to support
                </p>

                <p
                    style={{
                    margin: "0 0 6px",
                    color: "#5b4630",
                    fontSize: "15px",
                    }}
                >
                    UPI: 8309689413@ybl
                </p>

                <p
                    style={{
                    margin: 0,
                    color: "#5b4630",
                    fontSize: "15px",
                    }}
                >
                    Email: krishnavedula5@gmail.com
                </p>
                </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}