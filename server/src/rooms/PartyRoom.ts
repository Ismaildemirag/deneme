import { Room, Client } from "colyseus";
import {
  ClientMsg, MAX_PLAYERS, MAX_NAME_LENGTH, CHARACTER_COUNT,
  ROOM_CODE_ALPHABET, ROOM_CODE_LENGTH, RECONNECT_WINDOW_SECONDS,
} from "../../../shared/src/index";
import { PartyState, PlayerState } from "./PartyState";

function makeCode(): string {
  let c = "";
  for (let i = 0; i < ROOM_CODE_LENGTH; i++) {
    c += ROOM_CODE_ALPHABET[Math.floor(Math.random() * ROOM_CODE_ALPHABET.length)];
  }
  return c;
}

/** AŞAMA 1 İSKELETİ: Lobi + bağlantı + yeniden bağlanma temeli.
 *  Board/mini oyun mantığı sonraki aşamalarda eklenecek. */
export class PartyRoom extends Room<PartyState> {
  maxClients = MAX_PLAYERS;

  onCreate() {
    this.setState(new PartyState());
    this.state.roomCode = makeCode();
    this.setMetadata({ roomCode: this.state.roomCode });

    this.onMessage(ClientMsg.SetReady, (client, ready: unknown) => {
      const p = this.state.players.get(client.sessionId);
      if (p && typeof ready === "boolean") p.ready = ready;
    });

    this.onMessage(ClientMsg.SetCharacter, (client, idx: unknown) => {
      const p = this.state.players.get(client.sessionId);
      if (p && Number.isInteger(idx) && (idx as number) >= 0 && (idx as number) < CHARACTER_COUNT) {
        p.character = idx as number;
      }
    });
  }

  onJoin(client: Client, options: { name?: string }) {
    const p = new PlayerState();
    p.name = String(options?.name ?? "Oyuncu").trim().slice(0, MAX_NAME_LENGTH) || "Oyuncu";
    p.isHost = this.state.players.size === 0;
    this.state.players.set(client.sessionId, p);
  }

  async onLeave(client: Client, code: number) {
    const p = this.state.players.get(client.sessionId);
    if (!p) return;
    p.connected = false;
    try {
      // 1000 = bilinçli çıkış
      if (code === 1000) throw new Error("consented");
      await this.allowReconnection(client, RECONNECT_WINDOW_SECONDS);
      p.connected = true;
    } catch {
      this.state.players.delete(client.sessionId);
      if (p.isHost) this.migrateHost();
    }
  }

  private migrateHost() {
    for (const [, pl] of this.state.players) {
      if (pl.connected) { pl.isHost = true; return; }
    }
  }
}
