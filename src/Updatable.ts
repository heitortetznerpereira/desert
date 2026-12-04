export class Updatable{
  static getUpdatables() {
    return updatables;
  }

  update: () => void;

  constructor(update: () => void) {
    updatables.push(this);
    this.update= update;
  }
}

let updatables: Updatable[] = [];
