import { useEffect, useState } from "react";
import { socket } from "./lib/socket";
import Login from "./components/Login";
import Menu from "./components/Menu";
import Chat from "./components/Chat";

type View = "login" | "menu" | "chat";

const App = () => {
  const [view, setView] = useState<View>("login");
  const [room, setRoom] = useState<string | null>(null);
  const [error, setError] = useState<string>("");

  useEffect(() => {
    const onDisconnect = () => {
      setRoom(null);
      setView("login");
      setError("Соединение потеряно. Переподключитесь.");
    };
    socket.on("disconnect", onDisconnect);
    return () => {
      socket.off("disconnect", onDisconnect);
    };
  }, []);

  const handleLoggedIn = () => {
    setError("");
    setView("menu");
  };

  const handleEnterRoom = (r: string) => {
    setRoom(r);
    setView("chat");
  };

  const handleLeaveRoom = () => {
    if (!room) return;
    socket.emit("roomLeave", room, (res: { ok: boolean; error?: string }) => {
      if (!res.ok) {
        setError(res.error || "Не удалось выйти из комнаты");
        return;
      }
      setError("");
      setRoom(null);
      setView("menu");
    });
  };

  return (
    <div>
      {error && <div>{error}</div>}

      {view === "login" && <Login onSuccess={handleLoggedIn} />}
      {view === "menu" && <Menu onEnter={handleEnterRoom} />}
      {view === "chat" && room && (
        <Chat room={room} onLeave={handleLeaveRoom} />
      )}
    </div>
  );
};

export default App;
