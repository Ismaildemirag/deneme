// Sunucu adresi koda gömülmez; build sırasında VITE_SERVER_URL ile gelir.
export const SERVER_URL: string =
  (import.meta.env.VITE_SERVER_URL as string | undefined) ?? "ws://localhost:2567";
