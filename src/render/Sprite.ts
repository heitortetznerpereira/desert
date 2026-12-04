import { Updatable } from "../Updatable";
import type { MouseDetector } from "./MouseDetector";

export class Sprite {
  posX: number;
  posY: number;
  mouse_detector: MouseDetector;
  path: string;
  image: HTMLImageElement;
  updatable: Updatable;
  zIndex: number;
  private static globalZIndex = Number.MIN_SAFE_INTEGER;
  constructor(ctx: CanvasRenderingContext2D, path = '', posX = 0 , posY = 0, mouse_detector: MouseDetector) {
    this.posX = posX;
    this.posY = posY;
    this.mouse_detector = mouse_detector;

    this.zIndex = Sprite.globalZIndex;
    Sprite.globalZIndex += 1;

    this.image = new Image();
    this.path = path;
    this.image.src = this.path;
    this.updatable = new Updatable(() => {
      ctx.drawImage(this.image, this.posX, this.posY);
    });
  }

}
