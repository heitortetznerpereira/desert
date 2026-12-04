import { RENDER_WIDTH } from "../settings";

export class MouseDetector {
  x: number;
  y: number;
  width: number;
  height: number;
  onMouseLeftPress: () => void;
  constructor(
    canvas: HTMLCanvasElement,
    x = 0,
    y = 0,
    width = 0,
    height = 0,
    onMouseLeftPress = () => {},
  ) {
    this.x = x;
    this.y = y;
    this.width = width;
    this.height = height;
    this.onMouseLeftPress = onMouseLeftPress;

    canvas.addEventListener("mousedown", (e) => {
      const scale = canvas.offsetWidth / RENDER_WIDTH;
      const mouseX = e.offsetX / scale;
      const mouseY = e.offsetY / scale;
      console.log(mouseX, mouseY);
      if (
        mouseX >= this.x &&
        mouseX <= this.x + this.width &&
        mouseY >= this.y &&
        mouseY <= this.y + this.height
      ) {
        this.onMouseLeftPress();
      }
    });
  }
}
