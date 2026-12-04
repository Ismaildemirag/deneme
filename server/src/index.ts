import { Server } from "colyseus";
import { WebSocketTransport } from "@colyseus/ws-transport";
import { ROOM_NAME } from "../../shared/src/index";
import { PartyRoom } from "./rooms/PartyRoom";

const port = Number(process.env.PORT ?? 2567);

const gameServer = new Server({
  transport: new WebSocketTransport({}),
});

gameServer.define(ROOM_NAME, PartyRoom);

gameServer.listen(port).then(() => {
  console.log(`[server] Colyseus dinleniyor: ${port}`);
});
