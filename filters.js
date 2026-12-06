// Function to apply filter to the video feed
function applyFilter(frame, filterType) {

    // Apply the selected filter to the frame
    switch (filterType) {
        case 'invert':
            frame.filter(INVERT);
            break;
        case 'posterize':
            frame.filter(POSTERIZE, 3);
            break;  
        case 'grayscale':
            frame.filter(GRAY);
            break;
        case 'blur':
            frame.filter(BLUR, 3);
            break;
        case 'none':
        default:
            // No filter applied
            break;
    }
}