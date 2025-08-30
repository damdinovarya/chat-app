import type { Server, Socket } from "socket.io";

export function onMessage(io: Server, socket: Socket) {
  return ({ room, text }: { room: string; text: string }) => {
    const author = socket.data.name;
    io.to(room).emit("message", { room, author, text });
  };
}
