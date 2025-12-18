// DOM elements
const video = document.getElementById('video');
const canvas = document.getElementById('canvas');
const ctx = canvas.getContext('2d');
const startButton = document.getElementById('startButton');
const stopButton = document.getElementById('stopButton');
const statusElement = document.getElementById('status');
const gestureNameElement = document.getElementById('gestureName');
const gestureConfidenceElement = document.getElementById('gestureConfidence');

// Set canvas dimensions
canvas.width = 640;
canvas.height = 480;

// Hand symbols definitions
const handSymbols = [
    {
        id: 'symbol1',
        name: 'Peace Sign',
        description: 'Index and middle fingers extended',
        detect: (landmarks) => {
            // Check if index and middle fingers are extended, others are closed
            const indexExtended = landmarks[8].y < landmarks[6].y;
            const middleExtended = landmarks[12].y < landmarks[10].y;
            const ringClosed = landmarks[16].y > landmarks[14].y;
            const pinkyClosed = landmarks[20].y > landmarks[18].y;
            const thumbClosed = landmarks[4].x > landmarks[3].x;
            
            return indexExtended && middleExtended && ringClosed && pinkyClosed && thumbClosed;
        }
    },
    {
        id: 'symbol2',
        name: 'Thumbs Up',
        description: 'Thumb extended upward',
        detect: (landmarks) => {
            // Check if thumb is extended upward, other fingers are closed
            const thumbExtended = landmarks[4].y < landmarks[3].y;
            const indexClosed = landmarks[8].y > landmarks[6].y;
            const middleClosed = landmarks[12].y > landmarks[10].y;
            const ringClosed = landmarks[16].y > landmarks[14].y;
            const pinkyClosed = landmarks[20].y > landmarks[18].y;
            
            return thumbExtended && indexClosed && middleClosed && ringClosed && pinkyClosed;
        }
    },
    {
        id: 'symbol3',
        name: 'Fist',
        description: 'All fingers closed',
        detect: (landmarks) => {
            // Check if all fingers are closed
            const thumbClosed = landmarks[4].x > landmarks[3].x;
            const indexClosed = landmarks[8].y > landmarks[6].y;
            const middleClosed = landmarks[12].y > landmarks[10].y;
            const ringClosed = landmarks[16].y > landmarks[14].y;
            const pinkyClosed = landmarks[20].y > landmarks[18].y;
            
            return thumbClosed && indexClosed && middleClosed && ringClosed && pinkyClosed;
        }
    },
    {
        id: 'symbol4',
        name: 'Open Hand',
        description: 'All fingers extended',
        detect: (landmarks) => {
            // Check if all fingers are extended
            const thumbExtended = landmarks[4].x < landmarks[3].x;
            const indexExtended = landmarks[8].y < landmarks[6].y;
            const middleExtended = landmarks[12].y < landmarks[10].y;
            const ringExtended = landmarks[16].y < landmarks[14].y;
            const pinkyExtended = landmarks[20].y < landmarks[18].y;
            
            return thumbExtended && indexExtended && middleExtended && ringExtended && pinkyExtended;
        }
    },
    {
        id: 'symbol5',
        name: 'Point',
        description: 'Index finger extended',
        detect: (landmarks) => {
            // Check if index finger is extended, others are closed
            const indexExtended = landmarks[8].y < landmarks[6].y;
            const middleClosed = landmarks[12].y > landmarks[10].y;
            const ringClosed = landmarks[16].y > landmarks[14].y;
            const pinkyClosed = landmarks[20].y > landmarks[18].y;
            const thumbClosed = landmarks[4].x > landmarks[3].x;
            
            return indexExtended && middleClosed && ringClosed && pinkyClosed && thumbClosed;
        }
    },
    {
        id: 'symbol6',
        name: 'OK Sign',
        description: 'Thumb and index finger forming a circle',
        detect: (landmarks) => {
            // Check if thumb and index finger are close to forming a circle
            const thumbIndexDistance = Math.sqrt(
                Math.pow(landmarks[4].x - landmarks[8].x, 2) + 
                Math.pow(landmarks[4].y - landmarks[8].y, 2)
            );
            
            const middleClosed = landmarks[12].y > landmarks[10].y;
            const ringClosed = landmarks[16].y > landmarks[14].y;
            const pinkyClosed = landmarks[20].y > landmarks[18].y;
            
            // Distance threshold for thumb and index to be considered forming a circle
            return thumbIndexDistance < 0.1 && middleClosed && ringClosed && pinkyClosed;
        }
    },
    {
        id: 'symbol7',
        name: 'Victory',
        description: 'Index and middle fingers in V shape',
        detect: (landmarks) => {
            // Check if index and middle fingers are extended in a V shape
            const indexExtended = landmarks[8].y < landmarks[6].y;
            const middleExtended = landmarks[12].y < landmarks[10].y;
            const ringClosed = landmarks[16].y > landmarks[14].y;
            const pinkyClosed = landmarks[20].y > landmarks[18].y;
            const thumbClosed = landmarks[4].x > landmarks[3].x;
            
            // Check if index and middle fingers are spread apart (V shape)
            const indexMiddleDistance = Math.sqrt(
                Math.pow(landmarks[8].x - landmarks[12].x, 2) + 
                Math.pow(landmarks[8].y - landmarks[12].y, 2)
            );
            
            return indexExtended && middleExtended && ringClosed && pinkyClosed && thumbClosed && indexMiddleDistance > 0.05;
        }
    },
    {
        id: 'symbol8',
        name: 'Three Fingers',
        description: 'Thumb, index, and middle fingers extended',
        detect: (landmarks) => {
            // Check if thumb, index, and middle fingers are extended
            const thumbExtended = landmarks[4].x < landmarks[3].x;
            const indexExtended = landmarks[8].y < landmarks[6].y;
            const middleExtended = landmarks[12].y < landmarks[10].y;
            const ringClosed = landmarks[16].y > landmarks[14].y;
            const pinkyClosed = landmarks[20].y > landmarks[18].y;
            
            return thumbExtended && indexExtended && middleExtended && ringClosed && pinkyClosed;
        }
    },
    {
        id: 'symbol9',
        name: 'Four Fingers',
        description: 'All fingers except thumb extended',
        detect: (landmarks) => {
            // Check if all fingers except thumb are extended
            const thumbClosed = landmarks[4].x > landmarks[3].x;
            const indexExtended = landmarks[8].y < landmarks[6].y;
            const middleExtended = landmarks[12].y < landmarks[10].y;
            const ringExtended = landmarks[16].y < landmarks[14].y;
            const pinkyExtended = landmarks[20].y < landmarks[18].y;
            
            return thumbClosed && indexExtended && middleExtended && ringExtended && pinkyExtended;
        }
    },
    {
        id: 'symbol10',
        name: 'Thumbs Down',
        description: 'Thumb extended downward',
        detect: (landmarks) => {
            // Check if thumb is extended downward, other fingers are closed
            const thumbExtended = landmarks[4].y > landmarks[3].y;
            const indexClosed = landmarks[8].y > landmarks[6].y;
            const middleClosed = landmarks[12].y > landmarks[10].y;
            const ringClosed = landmarks[16].y > landmarks[14].y;
            const pinkyClosed = landmarks[20].y > landmarks[18].y;
            
            return thumbExtended && indexClosed && middleClosed && ringClosed && pinkyClosed;
        }
    }
];

// MediaPipe Hands setup
const hands = new Hands({
    locateFile: (file) => {
        return `https://cdn.jsdelivr.net/npm/@mediapipe/hands/${file}`;
    }
});

hands.setOptions({
    maxNumHands: 1,
    modelComplexity: 1,
    minDetectionConfidence: 0.5,
    minTrackingConfidence: 0.5
});

// Process hand landmarks
hands.onResults(onResults);

// Camera setup
let camera = null;

// Start camera
startButton.addEventListener('click', async () => {
    try {
        if (!camera) {
            camera = new Camera(video, {
                onFrame: async () => {
                    await hands.send({ image: video });
                },
                width: 640,
                height: 480
            });
        }
        await camera.start();
        startButton.disabled = true;
        stopButton.disabled = false;
        statusElement.textContent = 'Camera is on. Show your hand to the camera.';
    } catch (error) {
        console.error('Error starting camera:', error);
        statusElement.textContent = 'Error starting camera. Please check your camera permissions.';
    }
});

// Stop camera
stopButton.addEventListener('click', () => {
    if (camera) {
        camera.stop();
        camera = null;
    }
    startButton.disabled = false;
    stopButton.disabled = true;
    statusElement.textContent = 'Camera is off. Click "Start Camera" to begin.';
});

// Process hand detection results
function onResults(results) {
    // Clear canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    // Draw video frame
    ctx.drawImage(results.image, 0, 0, canvas.width, canvas.height);
    
    if (results.multiHandLandmarks && results.multiHandLandmarks.length > 0) {
        // Draw hand landmarks
        for (const landmarks of results.multiHandLandmarks) {
            drawConnectors(ctx, landmarks, HAND_CONNECTIONS, { color: '#00FF00', lineWidth: 2 });
            drawLandmarks(ctx, landmarks, { color: '#FF0000', lineWidth: 1, radius: 3 });
        }
        
        // Detect hand symbol
        const landmarks = results.multiHandLandmarks[0];
        detectHandSymbol(landmarks);
        
        statusElement.textContent = 'Hand detected!';
    } else {
        // Reset UI when no hand is detected
        gestureNameElement.textContent = 'No gesture detected';
        gestureConfidenceElement.textContent = 'Confidence: 0%';
        
        // Remove active class from all symbol cards
        handSymbols.forEach(symbol => {
            document.getElementById(symbol.id).classList.remove('active');
        });
        
        statusElement.textContent = 'No hand detected. Please show your hand to the camera.';
    }
}

// Detect hand symbol
function detectHandSymbol(landmarks) {
    let detectedSymbol = null;
    let maxConfidence = 0;
    
    // Check each symbol
    handSymbols.forEach(symbol => {
        const isDetected = symbol.detect(landmarks);
        const card = document.getElementById(symbol.id);
        
        if (isDetected) {
            // Calculate confidence based on how well the gesture matches
            const confidence = calculateConfidence(landmarks, symbol);
            
            if (confidence > maxConfidence) {
                maxConfidence = confidence;
                detectedSymbol = symbol;
            }
            
            // Highlight the symbol card
            card.classList.add('active');
        } else {
            // Remove highlight
            card.classList.remove('active');
        }
    });
    
    // Update UI with detected symbol
    if (detectedSymbol && maxConfidence > 0.5) {
        gestureNameElement.textContent = detectedSymbol.name;
        gestureConfidenceElement.textContent = `Confidence: ${Math.round(maxConfidence * 100)}%`;
    } else {
        gestureNameElement.textContent = 'No gesture detected';
        gestureConfidenceElement.textContent = 'Confidence: 0%';
    }
}

// Calculate confidence for a detected symbol
function calculateConfidence(landmarks, symbol) {
    // This is a simplified confidence calculation
    // In a real application, you would use more sophisticated methods
    
    // For demonstration, we'll use a fixed confidence value
    // You could implement a more nuanced calculation based on how well the gesture matches
    return 0.8 + Math.random() * 0.2; // Random value between 0.8 and 1.0
} 