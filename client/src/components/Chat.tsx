import { useState, useEffect } from "react";
import type { ServerToClientEvents } from "../../../shared/types";
import { socket } from "../lib/socket";

type Message = Parameters<ServerToClientEvents["message"]>[0];
type Props = { room: string; onLeave: () => void };

const Chat = ({ room, onLeave }: Props) => {
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState<Message[]>([]);

  useEffect(() => {
    const onMessage = (msg: Message) => setMessages((prev) => [...prev, msg]);

    socket.on("message", onMessage);

    return () => {
      socket.off("message", onMessage);
    };
  }, []);

  const sendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    const text = message.trim();
    if (!text) return;
    socket.emit("message", { room, text });
    setMessage("");
  };

  return (
    <div>
      <div>
        <h2>Комната: #{room}</h2>
        <button onClick={onLeave}>Выйти</button>
      </div>
      <form onSubmit={sendMessage}>
        <input
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Введите сообщение…"
        />
        <button type="submit">Отправить</button>
      </form>

      <ul>
        {messages.map((msg, i) => (
          <li key={i}>
            <b>{msg.author}</b>
            {msg.text}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Chat;
