"use client";

import { useEffect, useRef, useState } from "react";

const COMPANY = process.env.NEXT_PUBLIC_COMPANY_NAME || "Công ty ABC";

const SUGGESTIONS = [
  "Giờ làm việc của công ty là mấy giờ?",
  "Mình được nghỉ phép bao nhiêu ngày?",
  "Lương được trả vào ngày nào?",
  "Ngày đầu đi làm mình cần chuẩn bị gì?",
];

export default function Home() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const endRef = useRef(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [messages, loading]);

  async function send(text) {
    const content = text.trim();
    if (!content || loading) return;
    const next = [...messages, { role: "user", content }];
    setMessages(next);
    setInput("");
    setLoading(true);
    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: next.map(({ role, content }) => ({ role, content })),
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Có lỗi xảy ra. Bạn thử lại sau nhé.");
      setMessages([...next, { role: "assistant", content: data.reply }]);
    } catch (e) {
      setMessages([...next, { role: "assistant", content: e.message, error: true }]);
    } finally {
      setLoading(false);
    }
  }

  function onKeyDown(e) {
    // isComposing: tránh gửi nhầm khi đang gõ dấu tiếng Việt (Telex/VNI)
    if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) {
      e.preventDefault();
      send(input);
    }
  }

  return (
    <main className="shell">
      <header className="top">
        <h1>Trợ lý onboarding</h1>
        <p>{COMPANY}</p>
      </header>

      <section className="thread" aria-live="polite">
        {messages.length === 0 && (
          <div className="empty">
            <p>
              Chào bạn! Mình giúp bạn tìm hiểu quy định, quy trình và phúc lợi của {COMPANY}.
              Bạn muốn hỏi gì?
            </p>
            <div className="chips">
              {SUGGESTIONS.map((s) => (
                <button key={s} type="button" onClick={() => send(s)}>
                  {s}
                </button>
              ))}
            </div>
          </div>
        )}

        {messages.map((m, i) => (
          <div key={i} className={`msg ${m.role}${m.error ? " error" : ""}`}>
            {m.content}
          </div>
        ))}

        {loading && (
          <div className="msg assistant typing" aria-label="Đang trả lời">
            <span /><span /><span />
          </div>
        )}
        <div ref={endRef} />
      </section>

      <form
        className="composer"
        onSubmit={(e) => {
          e.preventDefault();
          send(input);
        }}
      >
        <textarea
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={onKeyDown}
          placeholder="Nhập câu hỏi của bạn"
          rows={1}
          maxLength={1000}
          aria-label="Câu hỏi"
        />
        <button type="submit" disabled={loading || !input.trim()}>
          Gửi
        </button>
      </form>
      <p className="note">
        Trợ lý trả lời dựa trên sổ tay nhân viên. Thông tin chính thức vui lòng xác nhận với phòng Nhân sự.
      </p>
    </main>
  );
}
