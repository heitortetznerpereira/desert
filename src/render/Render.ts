import { RENDER_HEIGHT, RENDER_WIDTH } from "../settings";
import { Updatable } from "../Updatable";
import { MouseDetector } from "./MouseDetector";

export class Render {
  canvas: HTMLCanvasElement;
  ctx: CanvasRenderingContext2D;

  constructor() {
    this.canvas = document.getElementById("canvas") as HTMLCanvasElement;
    this.ctx = this.canvas.getContext("2d");
    requestAnimationFrame(this.loop);
  }

  loop = () => {
    MouseDetector.updateMouseDetectors();
    this.ctx.clearRect(0, 0, RENDER_WIDTH, RENDER_HEIGHT);
    Updatable.getUpdatables().forEach((updatable) => {
      updatable.update();
    })
    requestAnimationFrame(this.loop);
  }
}
