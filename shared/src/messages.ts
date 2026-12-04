// İstemci -> Sunucu mesajları (sunucu her zaman doğrular)
export const ClientMsg = {
  SetReady: "setReady",
  SetCharacter: "setCharacter",
  StartGame: "startGame",
  Input: "input",
} as const;

export type PlayerInput = { x: number; z: number; jump: boolean; action: boolean };

export type Phase = "lobby" | "board" | "minigame" | "results";
