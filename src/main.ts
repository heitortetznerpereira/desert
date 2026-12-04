import { applyAllSettings } from "./settings";
import { Room } from "./Room";
import { Sprite } from "./render/Sprite";
import { Render } from "./render/Render";
import { MouseDetector } from "./render/MouseDetector";

const canvas = document.getElementById("canvas") as HTMLCanvasElement;
const gameContainer = document.getElementById(
  "game-container",
) as HTMLDivElement;
const uiFoodInfo = document.getElementById("ui-food-info") as HTMLSpanElement;
const uiWaterInfo = document.getElementById("ui-water-info") as HTMLSpanElement;
const uiGasInfo = document.getElementById("ui-gas-info") as HTMLSpanElement;

const ctx = canvas.getContext("2d") as CanvasRenderingContext2D;

applyAllSettings(canvas, gameContainer);
updateUiBasicInfo(100, 100, 100);

function updateUiBasicInfo(food: number, water: number, gas: number) {
  uiFoodInfo.textContent = "FOOD : " + food.toString();
  uiWaterInfo.textContent = "WATER : " + water.toString();
  uiGasInfo.textContent = "GAS : " + gas.toString();
}

const roomSprite = new Sprite(
  ctx,
  "./assets/sprites/spr_test_bg_01.png",
  0,
  0,
  new MouseDetector(canvas, 0, 0, 320, 180, () => {
    console.log("BG CLICKED!");
  }),
);
const render = new Render();
const enemy = new Sprite(
  ctx,
  "./assets/sprites/spr_heavy_soldier_01.png",
  100,
  100,
  new MouseDetector(canvas, 100, 100, 64, 64, () => {
    console.log("ENEMY CLICKED!")
  }, 1)
);
