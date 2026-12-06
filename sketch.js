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
const GUI_PANEL_WIDTH = 320; // Width of the GUI panel in pixels


function setup() {
  let container = document.getElementById('canvas-container');
  
  let canvas = createCanvas(container.clientWidth, windowHeight);
  canvas.parent('canvas-container');

  createGui();
}

function draw() {
  background(220);
}

// Function to resize the canvas when the window is resized
function windowResized() {
  let container = document.getElementById('canvas-container');
  resizeCanvas(container.clientWidth, windowHeight);
}
