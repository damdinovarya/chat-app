import type { Server, Socket } from "socket.io";
import { makeBroadcastRooms } from "./roomsService";
import { onLogin } from "./handlers/login";
import { onRoomsGet, onRoomJoin, onRoomLeave } from "./handlers/rooms";
import { onMessage } from "./handlers/chat";

export function registerSocketHandlers(io: Server) {
  const broadcastRooms = makeBroadcastRooms(io);
  const adapter = io.of("/").adapter;
  adapter.on("create-room", broadcastRooms);
  adapter.on("delete-room", broadcastRooms);
  adapter.on("join-room", broadcastRooms);
  adapter.on("leave-room", broadcastRooms);

  io.on("connection", (socket: Socket) => {
    console.log("user connected:", socket.id);

    // ЛОГИН
    socket.on("login", onLogin(socket));

    // КОМНАТЫ
    socket.on("roomsGet", onRoomsGet(io));
    socket.on("roomJoin", onRoomJoin(io, socket));
    socket.on("roomLeave", onRoomLeave(socket));

    // ЧАТ
    socket.on("message", onMessage(io, socket));

    socket.on("disconnect", (reason) => {
      console.log("user disconnected:", socket.id, reason);
    });
  });
}
