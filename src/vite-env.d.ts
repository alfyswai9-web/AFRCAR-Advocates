/// <reference types="vite/client" />

declare module "*?w=400;800;1024&format=webp&as=srcset" {
  const srcset: string;
  export default srcset;
}

declare module "*?w=800" {
  const src: string;
  export default src;
}
