import { Schema, MapSchema, type } from "@colyseus/schema";

export class PlayerState extends Schema {
  @type("string") name = "";
  @type("number") character = 0;
  @type("boolean") ready = false;
  @type("boolean") connected = true;
  @type("boolean") isHost = false;
  @type("number") x = 0;
  @type("number") y = 0;
  @type("number") z = 0;
}

export class PartyState extends Schema {
  @type("string") phase = "lobby";
  @type("string") roomCode = "";
  @type({ map: PlayerState }) players = new MapSchema<PlayerState>();
}
