export const RENDER_WIDTH = 320;
export const RENDER_HEIGHT = 180;
const MAX_SCALE = 4;


export function applyAllSettings(canvas : HTMLCanvasElement, gameContainer: HTMLDivElement) {
    canvas.width = RENDER_WIDTH;
    canvas.height = RENDER_HEIGHT;
    gameContainer.style.maxWidth = (RENDER_WIDTH * MAX_SCALE).toString() + 'px';
    gameContainer.style.aspectRatio = RENDER_WIDTH.toString() + '/' + RENDER_HEIGHT.toString();
}
