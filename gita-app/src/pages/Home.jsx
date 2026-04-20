import { useNavigate } from "react-router-dom";
import { states } from "../data/states";
import { translations } from "../data/translations";

export default function Home({
  ambientOn,
  setAmbientOn,
  language,
  setLanguage,
}) {
  const navigate = useNavigate();
  const t = translations[language];

  return (
    <div
      style={{
        minHeight: "100vh",
        padding: "48px 20px",
        background:
          "linear-gradient(180deg, #f8f3e8 0%, #f4ecdc 35%, #efe3cd 100%)",
        display: "flex",
        justifyContent: "center",
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: "980px",
          textAlign: "center",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: "18px",
            gap: "12px",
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
              background: ambientOn ? "#e9dcc3" : "rgba(255,255,255,0.7)",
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

        <div style={{ marginBottom: "34px" }}>
          <div
            style={{
              fontSize: "14px",
              letterSpacing: "3px",
              color: "#8b6f47",
              marginBottom: "12px",
            }}
          >
            शांतिः • stillness • guidance
          </div>

          <h1
            style={{
              margin: 0,
              fontSize: "56px",
              fontWeight: "600",
              color: "#3e2f1f",
              lineHeight: 1.08,
            }}
          >
            {t.appTitle}
          </h1>

          <p
            style={{
              marginTop: "16px",
              fontSize: "20px",
              color: "#6c5a43",
              lineHeight: 1.7,
              maxWidth: "760px",
              marginLeft: "auto",
              marginRight: "auto",
            }}
          >
            {t.appSubtitle}
          </p>

          <p
            style={{
              marginTop: "14px",
              fontSize: "17px",
              color: "#7a6548",
              lineHeight: 1.8,
              maxWidth: "720px",
              marginLeft: "auto",
              marginRight: "auto",
            }}
          >
            When life feels uncertain, start from your state of mind — not from a chapter.
          </p>
        </div>

        <div
          style={{
            margin: "0 auto 20px",
            maxWidth: "780px",
            color: "#8b6f47",
            fontSize: "15px",
            letterSpacing: "1px",
          }}
        >
          Choose your current state
        </div>

        <div
          style={{
            margin: "0 auto 36px",
            maxWidth: "780px",
            padding: "20px 22px",
            borderRadius: "20px",
            background: "rgba(255,255,255,0.58)",
            border: "1px solid rgba(139,111,71,0.18)",
            color: "#6c5a43",
            lineHeight: 1.8,
            boxShadow: "0 10px 30px rgba(90,72,42,0.06)",
            fontSize: "16px",
          }}
        >
          {t.homeIntro}
        </div>

        <div
          style={{
            display: "grid",
            gap: "16px",
          }}
        >
          {states.map((state) => {
            const translatedState = t.states[state.id];

            return (
              <div
                key={state.id}
                onClick={() => navigate(`/state/${state.id}`)}
                style={{
                  padding: "24px 24px",
                  borderRadius: "20px",
                  cursor: "pointer",
                  background: "rgba(255,255,255,0.72)",
                  border: "1px solid rgba(139,111,71,0.18)",
                  boxShadow: "0 8px 24px rgba(90,72,42,0.06)",
                  textAlign: "left",
                  transition: "transform 0.2s ease, box-shadow 0.2s ease",
                }}
              >
                <div
                  style={{
                    fontSize: "26px",
                    fontWeight: "600",
                    color: "#3e2f1f",
                    marginBottom: "8px",
                  }}
                >
                  {translatedState.title}
                </div>

                <div
                  style={{
                    color: "#6c5a43",
                    lineHeight: 1.7,
                    fontSize: "16px",
                    marginBottom: "10px",
                  }}
                >
                  {translatedState.moodLine}
                </div>

                <div
                  style={{
                    color: "#8b6f47",
                    fontSize: "14px",
                    lineHeight: 1.6,
                  }}
                >
                  {translatedState.problems[0]}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}