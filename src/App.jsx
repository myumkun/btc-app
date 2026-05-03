import { useState } from "react";

export default function App() {
  const BTC_ADDRESS = "35Fmwef9AzPVtQFqUkMbzPKtSjf2EndBXy";

  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");

  // 임시 데이터 (나중에 실제 연동 가능)
  const amount = 0.01342;
  const target = 1;
  const progress = (amount / target) * 100;

  const copyBTC = () => {
    navigator.clipboard.writeText(BTC_ADDRESS);
    alert("비트코인 주소 복사됨!");
  };

  const share = () => {
    navigator.clipboard.writeText(window.location.href);
    alert("링크 복사됨!");
  };

  const addMessage = () => {
    if (!input) return;
    setMessages([{ text: input }, ...messages]);
    setInput("");
  };

  return (
    <div
      style={{
        maxWidth: 400,
        margin: "50px auto",
        background: "white",
        color: "black",
        padding: 20,
        borderRadius: 12,
        boxShadow: "0 0 10px rgba(0,0,0,0.1)"
      }}
    >
      {/* 제목 */}
      <h2 style={{ textAlign: "center" }}>
        뮴뮴쿤에게 1 BTC 선물하기
      </h2>

      {/* 소개 */}
      <p style={{ textAlign: "center", fontSize: 14, color: "#555" }}>
        코인부자가 되고 싶은 귀여운 소녀 뮴뮴쿤에게 당신의 비트코인을 투자하세요
      </p>

      {/* 목표 */}
      <p style={{ textAlign: "center", fontWeight: "bold" }}>
        1 BTC 달성하면 귀여운 뮴뮴쿤이 등장합니다
      </p>

      {/* 진행률 */}
      <p>현재 받은 BTC: {amount}</p>

      <div style={{ background: "#eee", height: 10, borderRadius: 5 }}>
        <div
          style={{
            width: `${progress}%`,
            background: "#f7931a",
            height: "100%",
            borderRadius: 5
          }}
        />
      </div>

      <p>{amount} / {target} BTC</p>

      {/* 주소 */}
      <p style={{ wordBreak: "break-all", fontSize: 12 }}>
        {BTC_ADDRESS}
      </p>

      {/* 보내기 버튼 */}
      <button
        onClick={copyBTC}
        style={{
          width: "100%",
          marginTop: 10,
          padding: 12,
          background: "#f7931a",
          color: "white",
          border: "none",
          borderRadius: 8,
          fontWeight: "bold"
        }}
      >
        비트코인 보내기 (주소 복사)
      </button>

      {/* 공유 */}
      <button
        onClick={share}
        style={{
          width: "100%",
          marginTop: 10,
          padding: 10,
          background: "black",
          color: "white",
          border: "none",
          borderRadius: 8
        }}
      >
        링크 공유하기
      </button>

      {/* 후원 순위 */}
      <div style={{ marginTop: 20 }}>
        <h4>🏆 후원 순위</h4>
        <p>🥇 0.005 BTC - 익명</p>
        <p>🥈 0.003 BTC - 김OO</p>
        <p>🥉 0.001 BTC - 박OO</p>
      </div>

      {/* 메시지 */}
      <div style={{ marginTop: 20 }}>
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="메시지 남기기"
          style={{
            width: "100%",
            padding: 8,
            border: "1px solid #ccc",
            borderRadius: 6
          }}
        />
        <button
          onClick={addMessage}
          style={{
            width: "100%",
            marginTop: 10,
            padding: 10,
            background: "#ddd",
            border: "none",
            borderRadius: 8
          }}
        >
          메시지 등록
        </button>
      </div>

      {/* 메시지 리스트 */}
      <div style={{ marginTop: 20 }}>
        <h4>💬 최근 메시지</h4>
        {messages.map((m, i) => (
          <p key={i}>{m.text}</p>
        ))}
      </div>
    </div>
  );
}