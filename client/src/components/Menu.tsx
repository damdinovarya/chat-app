import { useEffect, useState } from "react";
import { socket } from "../lib/socket";

type RoomInfo = { name: string; members: number };
type Props = { onEnter: (room: string) => void };

const Menu = ({ onEnter }: Props) => {
  const [rooms, setRooms] = useState<RoomInfo[]>([]);
  const [roomName, setRoomName] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    const onUpdate = (list: RoomInfo[]) => setRooms(list);
    socket.on("roomsUpdate", onUpdate);
    socket.emit("roomsGet", (list) => setRooms(list || []));
    return () => {
      socket.off("roomsUpdate", onUpdate);
    };
  }, []);

  const enter = (room: string) => {
    socket.emit("roomJoin", room, (res) => {
      if (res.ok) {
        setError("");
        onEnter(room);
      } else {
        setError(res.error!);
      }
    });
  };

  const createOrEnter = (e: React.FormEvent) => {
    e.preventDefault();
    enter(roomName);
  };

  return (
    <div>
      <h1>Комнаты</h1>

      {rooms.length === 0 ? (
        <div>Комнат пока нет — создайте свою ниже</div>
      ) : (
        <ul>
          {rooms.map((room) => (
            <li key={room.name}>
              <button
                onClick={() => enter(room.name)}
                disabled={room.members >= 4}
              >
                Войти в #{room.name} ({room.members}/4)
              </button>
            </li>
          ))}
        </ul>
      )}

      <form onSubmit={createOrEnter}>
        <input
          value={roomName}
          onChange={(e) => setRoomName(e.target.value)}
          placeholder="Имя новой комнаты..."
        />
        <button type="submit">Создать</button>
        {error && <div style={{ color: "red" }}>{error}</div>}
      </form>
    </div>
  );
};

export default Menu;
