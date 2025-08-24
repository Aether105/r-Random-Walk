let walker;

function setup() {
  let pos = createCanvas(640, 240);

  pos.center();

  walker = new Walker();
  background(230, 230, 230);
}

class Walker {
  constructor() {

  // Starts the walker in the centre of the canvas.
    this.x = width/2;
    this.y = height/2;
  }

  // Displays the walker as a point.
  show() {
    stroke(0);
    strokeWeight(2);
    point(this.x, this.y);
  }

  step(){
    // Randomly chooses a direction: 0, 1, 2, or 3.
    let choice = floor(random(4));

    if (choice === 0){
      this.x += +3;
    } else if (choice === 1){
      this.x += -3;
    } else if (choice === 2){
      this.y += +3;
    } else {
      this.y += -3;
    }
  }
}

function draw(){

  walker.step();
  walker.show();
}
