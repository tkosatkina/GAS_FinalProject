/**
 * Project:     Final Project
 * Prepared by: Tatiana Kosatkina (8914510), 
 * Course:      SENG3040 - Graphics, Animation and Sound
 * Date:        December 11, 2026
 * 
 * Description: This project is a photobooth application that allows a user to 
 *              edit and draw on a live video feed from their webcam, 
 *              and then save the image to their local machine.
 */

// Constants
const VIDEO_WIDTH = 640; // Width of the video feed in pixels
const VIDEO_HEIGHT = 480; // Height of the video feed in pixels

// Variables
let container;
let canvas;
let videoX = 0;
let videoY = 0;
let capture;
let imageCount = 1;

let currentTool = 'none';
let selectedStampIndex = -1;
let drawingHistory = [];

let isDrawingShape = false;
let shapeStartX, shapeStartY;

//=== TODO: ADD STAMP IMAGES & PRELOAD FUNCTION INSTEAD OF COLOURED SQUARES ===|
// let stamps = [];                                                            |
// function preload() {                                                        |
//   stamps[0] = loadImage('<stamp file>');                                    |
//   stamps[1] = loadImage('<stamp file>');                                    |
//   stamps[2] = loadImage('<stamp file>');                                    |
//   stamps[3] = loadImage('<stamp file>');                                    |
// }                                                                           |
//=============================================================================|

function setup() {
  container = document.getElementById('canvas-container');
  
  canvas = createCanvas(container.clientWidth, max(VIDEO_HEIGHT, document.documentElement.clientHeight));
  canvas.parent('canvas-container');

  // Initialize video capture
  capture = createCapture(VIDEO);
  capture.size(VIDEO_WIDTH, VIDEO_HEIGHT);
  capture.hide();

  updateVideoPosition();

  createGui();

}

function draw() {
  background(220);

  // Get current frame from the video capture and draw it on the canvas
  let frame = capture.get();

  // Apply any filters or effects to the frame here if needed
  applyFilter(frame, gui.filterSelect.value());
  
  // Display the video frame in the center of the canvas
  image(frame, videoX, videoY, VIDEO_WIDTH, VIDEO_HEIGHT);

  push();
  translate(videoX, videoY)

  // Display user drawings or other elements on top of the video frame here if needed
  for (let item of drawingHistory){
    renderHistoryItem(item);
  }

  if (isDrawingShape){
    let previewItem = {
      type: currentTool,
      x1: shapeStartX,
      y1: shapeStartY,
      x2: mouseX - videoX,
      y2: mouseY - videoY,
      strokeColor: gui.strokePicker.value(),
      fillColor: gui.fillPicker.value(),
      weight: getThicknessValue()
    };
    renderHistoryItem(previewItem);
  }

  if (currentTool === 'stamp' && selectedStampIndex !== -1 && isMouseOverVideo()){
    push();
    noStroke();
    //=== TODO: THIS WILL BE REPLACED ONCE STAMP IMAGES ARE ADDED ===\\
    let stampColors = ['#ff4d4d', '#4da6ff', '#5cd65c', '#ffcc00'];
    let chosenColor = color(stampColors[selectedStampIndex]);
    chosenColor.setAlpha(150);
    fill(chosenColor);
    rectMode(CENTER);
    rect(mouseX - videoX, mouseY - videoY, 40, 40);
    pop();
  }
  pop();
}

function mousePressed(){
  if (isMouseOverVideo()){
    let relativeX = mouseX - videoX;
    let relativeY = mouseY - videoY;

    if (currentTool === 'rect' || currentTool === 'ellipse'){
      isDrawingShape = true;
      shapeStartX = relativeX;
      shapeStartY = relativeY;
    }
    else if (currentTool === 'stamp' && selectedStampIndex !== -1){
      drawingHistory.push({
        type: 'stamp',
        imgIndex: selectedStampIndex,
        x: relativeX,
        y: relativeY
      });
    }
  }
}

function mouseReleased(){
  if (isDrawingShape) {
    isDrawingShape = false;
    let relativeX = mouseX - videoX;
    let relativeY = mouseY - videoY;

    drawingHistory.push({
      type: currentTool,
      x1: shapeStartX,
      y1: shapeStartY,
      x2: relativeX,
      y2: relativeY,
      strokeColor: gui.strokePicker.value(),
      fillColor: gui.fillPicker.value(),
      weight: getThicknessValue()
    });
  }
}

// Function to resize the canvas when the window is resized
function windowResized() {
  resizeCanvas(container.clientWidth, max(VIDEO_HEIGHT, document.documentElement.clientHeight));
  updateVideoPosition();
}

// Function to update the position of the video workspace based on the current canvas size
function updateVideoPosition() {
  videoX = (width - VIDEO_WIDTH) / 2;
  videoY = (height - VIDEO_HEIGHT) / 2;
}

// Function to handle key presses for capturing images
function keyPressed(event) {

  //--- Escape key to stop placing stamps ---\\
  if (keyCode === ESCAPE){
    currentTool = 'none';
    selectedStampIndex = -1;
    if (gui.toolSelect){
      gui.toolSelect.selected('none');
    }
    return false;
  }

  if (key === ' ' && !event.repeat) { // Spacebar pressed and not a repeat
    saveImage();

    // Prevent default action (like scrolling) when spacebar is pressed
    return false;
  }
}

function isMouseOverVideo(){
  return mouseX >= videoX && mouseX <= videoX + VIDEO_WIDTH && mouseY >= videoY && mouseY <= videoY + VIDEO_HEIGHT;
}

function getThicknessValue(){
  let val = gui.thicknessSelect.value();
  if (val === 'none') return 0;
  return int(val);
}

// Function to save curent content of the video workspace to a local file
function saveImage() {
  let imageCapture = get(videoX, videoY, VIDEO_WIDTH, VIDEO_HEIGHT);

  // Save as a png file
  imageCapture.save('photobooth_capture_' + imageCount, 'png');
  imageCount++;
}

function renderHistoryItem(item){
  push();
  if (item.type === 'stamp'){
    let stampColors = ['#ff4d4d', '#4da6ff', '#5cd65c', '#ffcc00'];
    fill(stampColors[item.imgIndex]);
    noStroke();
    rectMode(CENTER);
    rect(item.x, item.y, 40, 40);
  }
  else if (item.type === 'rect' || item.type === 'ellipse'){
    if (item.weight === 0){
      noStroke();
    }
    else{
      stroke(item.strokeColor);
      strokeWeight(item.weight);
    }
    fill(item.fillColor);

    let x = min(item.x1, item.x2);
    let y = min(item.y1, item.y2);
    let w = max(1, abs(item.x2 - item.x1));
    let h = max(1, abs(item.y2 - item.y1));
    
    rectMode(CORNER);
    ellipseMode(CORNER);

    if (item.type === 'rect'){
      rect(x, y, w, h);
    }
    else{
      ellipse(x, y, w, h);
    }
  }
  pop();
}