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

  // Display user drawings or other elements on top of the video frame here if needed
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

