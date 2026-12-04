export const MINIGAME_IDS = [
  "collapsingPlatforms", "sumo", "kingOfTheHill", "rollingHazard",
  "obstacleCourse", "iceSkating", "trafficDodge", "meteorShower",
  "hotPotato", "treasureHunt", "miniFootball", "memoryMaster",
] as const;
export type MiniGameId = (typeof MINIGAME_IDS)[number];
