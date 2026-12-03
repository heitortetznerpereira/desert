export class Room {
    bg_img_paths: string[] = [];
    bg_imgs: HTMLImageElement[] = [];
    frame : number;

    constructor(bg_img_paths: string[] = ['', '']) {
        bg_img_paths.forEach((path, id) => {
          this.bg_img_paths[id] = path;  
          this.bg_imgs[id] = new Image();
        });
        this.frame = 0;
    }

    show(ctx: CanvasRenderingContext2D) {
        console.log("CALLED!");

        const id = this.frame % this.bg_imgs.length
        const img = this.bg_imgs[id];

        img.onload = () => {
            console.log("LOADED!");
            ctx.drawImage(img, 0, 0);
        };

        img.onerror = (e) => {
            console.error("Failed to load image:", e);
        };

        img.src = this.bg_img_paths[id];
        console.log("SRC : " + img.src);
        this.frame++;

    }
}