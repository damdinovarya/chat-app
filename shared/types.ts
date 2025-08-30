export interface Room {
  name: string;
  members: number;
}

export type Ack = (res: { ok: boolean; error?: string }) => void;

export interface ServerToClientEvents {
  message: (msg: { room: string; author: string; text: string }) => void;
  roomsUpdate: (rooms: Room[]) => void;
}

export interface ClientToServerEvents {
  login: (username: string, ack: Ack) => void;
  message: (msg: { room: string; text: string }) => void;
  roomsGet: (ack: (rooms: Room[]) => void) => void;
  roomJoin: (room: string, ack: Ack) => void;
  roomLeave: (room: string, ack: Ack) => void;
}

export interface InterServerEvents {
  ping: () => void;
}

export interface SocketData {
  name: string;
}
