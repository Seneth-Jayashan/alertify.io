import { io, Socket } from "socket.io-client";
import { getAccessToken } from "./auth";

let socket: Socket | null = null;

export function getSocket(): Socket {
  if (!socket) {
    socket = io(
      process.env.NEXT_PUBLIC_SOCKET_URL!,
      {
        auth: {
          token: getAccessToken(),
        },
        autoConnect: false,
      },
    );
  }

  return socket;
}
