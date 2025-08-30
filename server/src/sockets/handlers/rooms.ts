import type { Server, Socket } from "socket.io";
import { validateName } from "../../lib/utils";
import { listRooms } from "../roomsService";
import type { Ack } from "../../../../shared/types";

export function onRoomsGet(io: Server) {
  return (_ack: (rooms: ReturnType<typeof listRooms>) => void) => {
    _ack(listRooms(io));
  };
}

export function onRoomJoin(io: Server, socket: Socket) {
  return async (room: string, ack: Ack) => {
    const v = validateName(room);
    if (!v.ok) {
      return ack({ ok: false, error: v.error });
    }

    const size = io.sockets.adapter.rooms.get(room)?.size ?? 0;
    if (size >= 4) {
      return ack({ ok: false, error: "Комната заполнена (макс. 4)" });
    }

    await socket.join(room);
    ack({ ok: true });
  };
}

export function onRoomLeave(socket: Socket) {
  return async (room: string, ack: Ack) => {
    const v = validateName(room);
    if (!v.ok) {
      return ack({ ok: false, error: v.error });
    }

    if (!socket.rooms.has(room)) {
      return ack({ ok: false, error: "Вы не в этой комнате" });
    }

    await socket.leave(room);

    const author = socket.data.name;
    socket.to(room).emit("message", { room, author, text: `${author} left` });
    ack({ ok: true });
  };
}
