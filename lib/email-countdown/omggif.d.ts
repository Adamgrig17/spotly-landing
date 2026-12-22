declare module 'omggif' {
  export interface GifWriterOptions {
    palette?: number[];
    loop?: number;
    background?: number;
  }

  export interface GifFrameOptions {
    palette?: number[];
    delay?: number;
    disposal?: number;
    transparent?: number;
  }

  export class GifWriter {
    constructor(buf: Uint8Array, width: number, height: number, opts?: GifWriterOptions);
    addFrame(x: number, y: number, w: number, h: number, indexedPixels: Uint8Array, opts?: GifFrameOptions): number;
    end(): number;
  }
}
