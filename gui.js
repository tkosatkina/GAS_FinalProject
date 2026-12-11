// Create GUI object
let gui = {};

/**
 * This function creates GUI for the photobooth
 */
function createGui() {
    let drawingControlsContainer = select('#gui-panel');

    // Filters controls
    createP('<b>Filters</b>').parent(drawingControlsContainer);
    createSpan('Select filter: ').parent(drawingControlsContainer);
    gui.filterSelect = createSelect().parent(drawingControlsContainer);
    gui.filterSelect.option('No filter', 'none');
    gui.filterSelect.option('Invert', 'invert');
    gui.filterSelect.option('Posterize', 'posterize');
    gui.filterSelect.option('Grayscale', 'grayscale');
    gui.filterSelect.option('Blur', 'blur');
    gui.filterSelect.selected('none');
    gui.filterSelect.style('margin-bottom', '15px');

    // --- Drawing Tools (Rectangles & Ellipses) --- \\
    createP('<b>Drawing Tools</b>').parent(drawingControlsContainer);
    gui.toolSelect = createSelect().parent(drawingControlsContainer);
    gui.toolSelect.option('None Selected', 'none');
    gui.toolSelect.option('Rectangle', 'rect');
    gui.toolSelect.option('Ellipse', 'ellipse');
    gui.toolSelect.changed(() => {
        currentTool = gui.toolSelect.value();
        if (currentTool !== 'stamp') selectedStampIndex = -1;

        updateSelectedStamp();
    });

    createP('Border Line Colour:').parent(drawingControlsContainer);
    gui.strokePicker = createColorPicker('#000000').parent(drawingControlsContainer);

    createP('Shape Fill Colour:').parent(drawingControlsContainer);
    gui.fillPicker = createColorPicker('#ffffff').parent(drawingControlsContainer);

    createP('Border Weight:').parent(drawingControlsContainer);
    gui.thicknessSelect = createSelect().parent(drawingControlsContainer);
    gui.thicknessSelect.option('None (No Outline)', 'none');
    gui.thicknessSelect.option('2px Thin', '2');
    gui.thicknessSelect.option('5px Medium', '5');
    gui.thicknessSelect.option('10px Thick', '10');
    gui.thicknessSelect.selected('2');

    // --- Drawing Stamps --- \\
    createP('<b>Stamps</b>').parent(drawingControlsContainer);
    let stampLabels = ['Dinosaur Magician', 'Baby Squid', 'Cool Dog', 'Spooked Fox'];

    gui.stampBtns = [];

    for (let i = 0; i < stampLabels.length; i++) {
        let btn = createButton(stampLabels[i]).parent(drawingControlsContainer);
        btn.style('margin-bottom', '5px');
        btn.style('display', 'block');
        btn.style('width', '100%');
        btn.mousePressed(() => {
            currentTool = 'stamp';
            gui.toolSelect.selected('none');
            selectedStampIndex = i;

            updateSelectedStamp();
        });

        // Stamp img on btn
        let stampImg = createImg(stampPaths[i], '');
        stampImg.parent(btn);
        stampImg.size(40, 40);
        stampImg.style('vertical-align', 'middle');
        stampImg.style('margin-left', '10px');

        gui.stampBtns.push(btn);
    }
    gui.deselectButton = createButton('Clear / Deselect Active Tool').parent(drawingControlsContainer);
    gui.deselectButton.style('background-color', '#6c757d');
    gui.deselectButton.style('color', 'white');
    gui.deselectButton.style('width', '100%');
    gui.deselectButton.style('margin-bottom', '15px');
    gui.deselectButton.mousePressed(() => {
        currentTool = 'none';
        selectedStampIndex = -1;
        gui.toolSelect.selected('none');

        updateSelectedStamp();
    });

    // Image capture
    createP('<b>Capture Image</b>').parent(drawingControlsContainer);
    createSpan('Press Spacebar to capture image').parent(drawingControlsContainer);

    // Reset button
    gui.resetButton = createButton('Reset Canvas').parent(drawingControlsContainer);
    gui.resetButton.style('background-color', '#d9534f');
    gui.resetButton.mousePressed(resetCapture);
}

// Function to update the highlighted stamp btn
function updateSelectedStamp() {
    for (let i = 0; i < gui.stampBtns.length; i++) {
        if (i === selectedStampIndex) {
            gui.stampBtns[i].addClass('selected-stamp');
        }
        else {
            gui.stampBtns[i].removeClass('selected-stamp');
        }
    }
}

// Function to reset the video filter and clear any drawings
function resetCapture() {

    // Reset video filter
    gui.filterSelect.selected('none');

    drawingHistory = [];
    currentTool = 'none';
    selectedStampIndex = -1;
    gui.toolSelect.selected('none');

    updateSelectedStamp();
}