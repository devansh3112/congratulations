document.addEventListener('DOMContentLoaded', () => {
    const video1Container = document.getElementById('video1-container');
    const video2Container = document.getElementById('video2-container');
    
    const video1 = document.getElementById('video1');
    const video2 = document.getElementById('video2');
    
    const overlay1 = document.getElementById('overlay1');
    
    const continueBtn = document.getElementById('continue-btn');
    const playAgainBtn = document.getElementById('play-again-btn');

    // Function to start or restart the experience
    function startExperience() {
        // Reset view states
        video1Container.classList.remove('hidden');
        video1Container.classList.add('active');
        
        video2Container.classList.remove('active');
        video2Container.classList.add('hidden');
        
        // Hide overlay 1 initially
        overlay1.classList.add('hidden');
        
        // Reset videos
        video2.pause();
        video2.currentTime = 0;
        
        video1.currentTime = 0;
        
        // Attempt autoplay
        const playPromise = video1.play();
        if (playPromise !== undefined) {
            playPromise.catch(error => {
                console.log("Autoplay was prevented:", error);
                // Many browsers block autoplay unless muted. Muted is applied in HTML. 
                // However, just in case user interacted already, it should work fine.
            });
        }
    }

    // When Video 1 finishes playing, show the first message
    video1.addEventListener('ended', () => {
        overlay1.classList.remove('hidden');
    });

    // When the user clicks "Continue"
    continueBtn.addEventListener('click', () => {
        // Transition to scene 2
        video1Container.classList.remove('active');
        video1Container.classList.add('hidden');
        
        video2Container.classList.remove('hidden');
        video2Container.classList.add('active');
        
        // Ensure video 2 loops continuously in the background
        video2.play().catch(error => {
            console.log("Error playing video 2:", error);
        });
    });

    // When the user clicks "Play Again"
    playAgainBtn.addEventListener('click', () => {
        // Restart the entire flow
        startExperience();
    });

    // Initialize the flow immediately
    startExperience();
});
