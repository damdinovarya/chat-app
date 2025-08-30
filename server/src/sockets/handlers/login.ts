import type { Socket } from "socket.io";
import { validateName } from "../../lib/utils";
import type { Ack } from "../../../../shared/types";


export function onLogin(socket: Socket) {
  return (username: string, ack: Ack) => {
    const validation = validateName(username);
    if (!validation.ok) {
      return ack({ ok: false, error: validation.error });
    }

    socket.data.name = username;
    ack({ ok: true });
  };
}
