/// <reference types="vite/client" />

declare module "*?w=400;800;1024&format=webp&as=srcset" {
  const srcset: string;
  export default srcset;
}

declare module "*?w=800" {
  const src: string;
  export default src;
}

declare module "*?w=24&format=webp&blur=8&as=dataurl" {
  const dataUrl: string;
  export default dataUrl;
}
