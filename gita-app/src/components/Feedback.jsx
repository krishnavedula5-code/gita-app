import { useState } from "react";

export default function Feedback() {
  const [selected, setSelected] = useState(null);
  const [text, setText] = useState("");

  const handleSubmit = (value) => {
    setSelected(value);
    console.log("Feedback:", value, text);
  };

  return (
    <div
      style={{
        marginTop: "24px",
        padding: "18px",
        borderRadius: "16px",
        background: "rgba(255,255,255,0.72)",
        border: "1px solid rgba(139,111,71,0.16)",
      }}
    >
      <p
        style={{
          marginTop: 0,
          marginBottom: "12px",
          color: "#4f3d28",
          fontSize: "16px",
          fontWeight: "600",
        }}
      >
        Did this help you?
      </p>

      <div
        style={{
          display: "flex",
          gap: "10px",
          flexWrap: "wrap",
          marginBottom: "12px",
        }}
      >
        <button
          onClick={() => handleSubmit("yes")}
          style={{
            border: "1px solid rgba(139,111,71,0.18)",
            background: selected === "yes" ? "#ead9ba" : "rgba(255,255,255,0.92)",
            color: "#5b4630",
            padding: "10px 16px",
            borderRadius: "999px",
            cursor: "pointer",
            fontSize: "14px",
          }}
        >
          Yes
        </button>

        <button
          onClick={() => handleSubmit("somewhat")}
          style={{
            border: "1px solid rgba(139,111,71,0.18)",
            background:
              selected === "somewhat" ? "#ead9ba" : "rgba(255,255,255,0.92)",
            color: "#5b4630",
            padding: "10px 16px",
            borderRadius: "999px",
            cursor: "pointer",
            fontSize: "14px",
          }}
        >
          Somewhat
        </button>

        <button
          onClick={() => handleSubmit("no")}
          style={{
            border: "1px solid rgba(139,111,71,0.18)",
            background: selected === "no" ? "#ead9ba" : "rgba(255,255,255,0.92)",
            color: "#5b4630",
            padding: "10px 16px",
            borderRadius: "999px",
            cursor: "pointer",
            fontSize: "14px",
          }}
        >
          No
        </button>
      </div>

      <textarea
        placeholder="Tell me why (optional)"
        value={text}
        onChange={(e) => setText(e.target.value)}
        style={{
          width: "100%",
          minHeight: "90px",
          padding: "12px",
          borderRadius: "12px",
          border: "1px solid rgba(139,111,71,0.18)",
          background: "rgba(255,255,255,0.94)",
          color: "#5b4630",
          fontSize: "14px",
          resize: "vertical",
          boxSizing: "border-box",
        }}
      />

      {selected && (
        <div
          style={{
            marginTop: "12px",
            color: "#7a664b",
            fontSize: "14px",
            lineHeight: 1.7,
          }}
        >
          Thank you for sharing your response.
        </div>
      )}
    </div>
  );
}