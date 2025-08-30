import type { Server } from "socket.io";
import type { Room } from "../../../shared/types";

export function listRooms(io: Server): Room[] {
  const { rooms, sids } = io.of("/").adapter;
  const result: Room[] = [];
  for (const [name, sockets] of rooms) {
    if (sids.has(name)) {
      continue;
    }
    result.push({ name, members: sockets.size });
  }
  return result;
}

export function makeBroadcastRooms(io: Server) {
  return () => {
    io.emit("roomsUpdate", listRooms(io));
  };
}
