import { applyAllSettings } from './settings';
import { Room } from './room';

const canvas = document.getElementById("canvas") as HTMLCanvasElement;
const gameContainer = document.getElementById("game-container") as HTMLDivElement;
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

const room = new Room(['./assets/sprites/spr_test_bg_01.png', './assets/sprites/spr_test_bg_02.png']);
setInterval(() => {room.show(ctx)}, 1000);
room.show(ctx);
