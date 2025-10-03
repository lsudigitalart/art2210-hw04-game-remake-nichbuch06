
const blockwidth = 300;
const blockheight = 30;
let currentblock;
let blockdirection;
let blockspeed;
let placedBlocks = [];

function setup() {
  createCanvas(600, 600);

  newGame();
}


function draw() {
  background(220);
  drawScoreboard();
  updateBlock();
  drawBlocks();
}

function drawScoreboard() {
  fill(0);
  textSize(24);
  textAlign(LEFT, TOP);
  text('Score: ' + placedBlocks.length, 10, 10);
}

function keyReleased() {
  if (key == ' ') {
    placeBlock();
  }
}


function newGame() {
  currentblock = { x: 0, y: height - blockheight, width: blockwidth };
  blockdirection = 1;
  blockspeed = 2;
  placedBlocks = [];
}


function updateBlock() {
  currentblock.x += blockspeed * blockdirection;
  if (currentblock.x <= 0) {
    currentblock.x = 0;
    blockdirection *= -1;
  } else if (currentblock.x + currentblock.width >= width) {
    currentblock.x = width - currentblock.width;
    blockdirection *= -1;
  }
}


function drawBlocks() {
  fill(255, 0, 0 );
  rect(currentblock.x, currentblock.y, currentblock.width, blockheight);

  fill(0);
  for(let block of placedBlocks) {
    rect(block.x, block.y, block.width, blockheight);
  }
}



function placeBlock() {
  placedBlocks.push({ ...currentblock });

  if (placedBlocks.length === 1) {
    newBlock(currentblock.width, 0);
    return;
  }

  const previousBlock = placedBlocks[placedBlocks.length - 2];
  const leftEdge = Math.max(previousBlock.x, currentblock.x);
  const rightEdge = Math.min(previousBlock.x + previousBlock.width, currentblock.x + currentblock.width);
  const overlap = rightEdge - leftEdge;

  if (overlap <= 0) {
    console.log("Game Over");
    newGame();
    return;
  }

  
  blockspeed += 0.2;

  
  newBlock(overlap, leftEdge);
}


function newBlock(newWidth, newX) {
  const blockStackHeight = (placedBlocks.length) * blockheight;
  currentblock = {
    x: typeof newX === 'number' ? newX : 0,
    y: height - blockheight - blockStackHeight,
    width: newWidth
  };
  
  
}
