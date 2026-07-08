import { useEffect, useRef, useState } from "react";
import api from "../../api/axios";
import { useAuth } from "../../context/AuthContext";
import { formatTime } from "../../utils/format";

const POLL_INTERVAL = 4000;

const ChatWindow = ({ complaintId }) => {
  const { user } = useAuth();
  const [messages, setMessages] = useState([]);
  const [text, setText] = useState("");
  const [loading, setLoading] = useState(true);
  const [sending, setSending] = useState(false);
  const bottomRef = useRef(null);

  const fetchMessages = async () => {
    try {
      const res = await api.get(`/chat/${complaintId}`);
      setMessages(res.data.data);
    } catch (err) {
      // silent fail on poll to avoid noisy UI; initial load errors still surface via loading state
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMessages();
    const interval = setInterval(fetchMessages, POLL_INTERVAL);
    return () => clearInterval(interval);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [complaintId]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages.length]);

  const handleSend = async (e) => {
    e.preventDefault();
    if (!text.trim()) return;
    setSending(true);
    try {
      const res = await api.post(`/chat/${complaintId}`, { text });
      setMessages((prev) => [...prev, res.data.data]);
      setText("");
    } catch (err) {
      // keep the draft text if sending fails so the user doesn't lose it
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="folder-card flex flex-col h-[420px]">
      <div className="px-5 py-3 border-b border-paper-line">
        <p className="font-mono text-[10px] tracking-[0.2em] text-ink-soft uppercase">
          Correspondence Log
        </p>
      </div>

      <div className="flex-1 overflow-y-auto px-5 py-4 flex flex-col gap-3">
        {loading ? (
          <p className="text-xs text-ink-soft font-mono">Loading correspondence…</p>
        ) : messages.length === 0 ? (
          <p className="text-xs text-ink-soft font-mono">
            No messages yet. Say hello to get the conversation started.
          </p>
        ) : (
          messages.map((m) => {
            const isMine = m.sender?._id === user?._id;
            return (
              <div key={m._id} className={`flex flex-col ${isMine ? "items-end" : "items-start"}`}>
                <div
                  className={`max-w-[75%] rounded-sm px-3 py-2 text-sm ${
                    isMine ? "bg-ink text-paper" : "bg-paper border border-paper-line text-ink"
                  }`}
                >
                  {m.text}
                </div>
                <span className="text-[10px] text-ink-soft font-mono mt-1">
                  {m.sender?.name} · {formatTime(m.createdAt)}
                </span>
              </div>
            );
          })
        )}
        <div ref={bottomRef} />
      </div>

      <form onSubmit={handleSend} className="border-t border-paper-line px-4 py-3 flex gap-2">
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Write a message…"
          className="flex-1 bg-paper border border-paper-line rounded-sm px-3 py-2 text-sm outline-none focus:border-ink"
        />
        <button
          type="submit"
          disabled={sending || !text.trim()}
          className="px-4 py-2 bg-ink text-paper text-sm rounded-sm disabled:opacity-40"
        >
          Send
        </button>
      </form>
    </div>
  );
};

export default ChatWindow;
