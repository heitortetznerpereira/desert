import { RENDER_WIDTH } from "../settings";

export class MouseDetector {
  static getMouseDetectors() {
    return mouseDetectors;
  }
  static updateMouseDetectors() {
    for (let key in mouseDetectors) {
      const mds = mouseDetectors[key];
      let highest = mds[0];
      if (!highest) return;
      mds.forEach((md) => {
        if (md.priority > highest.priority) {
          highest = md;
        }
      });

      highest.onMouseLeftPress();
      mds.length = 0;
    }
  }

  x: number;
  y: number;
  width: number;
  height: number;
  onMouseLeftPress: () => void;
  priority: number;
  constructor(
    canvas: HTMLCanvasElement,
    x = 0,
    y = 0,
    width = 0,
    height = 0,
    onMouseLeftPress = () => {},
    priority = 0,
  ) {
    this.x = x;
    this.y = y;
    this.width = width;
    this.height = height;
    this.onMouseLeftPress = onMouseLeftPress;
    this.priority = priority;

    canvas.addEventListener("mousedown", (e) => {
      const scale = canvas.offsetWidth / RENDER_WIDTH;
      const mouseX = e.offsetX / scale;
      const mouseY = e.offsetY / scale;
      if (
        mouseX >= this.x &&
        mouseX <= this.x + this.width &&
        mouseY >= this.y &&
        mouseY <= this.y + this.height
      ) {
        if (!mouseDetectors["mousedown"]) {
          mouseDetectors["mousedown"] = [];
        }

        mouseDetectors["mousedown"].push(this);
      }
    });
  }
}

let mouseDetectors: { [id: string]: MouseDetector[] } = {};
