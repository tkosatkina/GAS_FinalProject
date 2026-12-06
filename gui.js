// Create GUI object
let gui = {};

/**
 * This function creates GUI for the photobooth
 */
function createGui() {
    
    // Filters controls
    createSpan('Select filter: ').parent('filters-controls');
    gui.filterSelect = createSelect().parent('filters-controls');
    gui.filterSelect.option('No filter', 'none');
    gui.filterSelect.option('Invert', 'invert');
    gui.filterSelect.option('Posterize', 'posterize');
    gui.filterSelect.option('Grayscale', 'grayscale');
    gui.filterSelect.option('Blur', 'blur');

    // Default filter selection
    gui.filterSelect.selected('none');
}