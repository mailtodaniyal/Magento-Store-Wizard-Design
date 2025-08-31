        document.addEventListener('DOMContentLoaded', function() {
            // DOM Elements
            const wizardSteps = document.querySelectorAll('.wizard-step');
            const progressSteps = document.querySelectorAll('.progress-step');
            const nextButtons = document.querySelectorAll('.next-step');
            const prevButtons = document.querySelectorAll('.prev-step');
            const progressFill = document.querySelector('.progress-fill');
            const moduleCards = document.querySelectorAll('.module-card');
            const colorOptions = document.querySelectorAll('.color-option');
            
            let currentStep = 1;
            const totalSteps = 5;
            
            // Initialize
            updateProgressBar();
            
            // Event Listeners
            nextButtons.forEach(button => {
                button.addEventListener('click', goToNextStep);
            });
            
            prevButtons.forEach(button => {
                button.addEventListener('click', goToPrevStep);
            });
            
            moduleCards.forEach(card => {
                card.addEventListener('click', function() {
                    this.classList.toggle('selected');
                });
            });
            
            colorOptions.forEach(option => {
                option.addEventListener('click', function() {
                    colorOptions.forEach(opt => opt.classList.remove('selected'));
                    this.classList.add('selected');
                });
            });
            
            // Functions
            function goToNextStep() {
                if (currentStep < totalSteps) {
                    // Validate current step before proceeding
                    if (validateStep(currentStep)) {
                        // Hide current step
                        document.querySelector(`.wizard-step[data-step="${currentStep}"]`).classList.remove('active');
                        document.querySelector(`.progress-step[data-step="${currentStep}"]`).classList.remove('active');
                        
                        // Update to next step
                        currentStep++;
                        
                        // Show next step
                        document.querySelector(`.wizard-step[data-step="${currentStep}"]`).classList.add('active');
                        document.querySelector(`.progress-step[data-step="${currentStep}"]`).classList.add('active');
                        
                        // Update progress bar
                        updateProgressBar();
                        
                        // Add animation class
                        const currentStepElement = document.querySelector(`.wizard-step[data-step="${currentStep}"]`);
                        currentStepElement.style.animation = 'slideInRight 0.5s ease';
                        setTimeout(() => {
                            currentStepElement.style.animation = '';
                        }, 500);
                    }
                }
            }
            
            function goToPrevStep() {
                if (currentStep > 1) {
                    // Hide current step
                    document.querySelector(`.wizard-step[data-step="${currentStep}"]`).classList.remove('active');
                    
                    // Update to previous step
                    currentStep--;
                    
                    // Show previous step
                    document.querySelector(`.wizard-step[data-step="${currentStep}"]`).classList.add('active');
                    
                    // Update progress bar
                    updateProgressBar();
                    
                    // Add animation class
                    const currentStepElement = document.querySelector(`.wizard-step[data-step="${currentStep}"]`);
                    currentStepElement.style.animation = 'fadeIn 0.5s ease';
                    setTimeout(() => {
                        currentStepElement.style.animation = '';
                    }, 500);
                }
            }
            
            function updateProgressBar() {
                // Calculate progress percentage
                const progressPercentage = ((currentStep - 1) / (totalSteps - 1)) * 100;
                progressFill.style.width = `${progressPercentage}%`;
                
                // Update progress steps
                progressSteps.forEach((step, index) => {
                    if (index + 1 < currentStep) {
                        step.classList.add('completed');
                        step.classList.remove('active');
                    } else if (index + 1 === currentStep) {
                        step.classList.add('active');
                        step.classList.remove('completed');
                    } else {
                        step.classList.remove('active', 'completed');
                    }
                });
            }
            
            function validateStep(step) {
                // Add validation logic for each step if needed
                // Return true if validation passes, false otherwise
                return true;
            }
            
            // Add pulse animation to next button on first step
            document.querySelector('.wizard-step[data-step="1"] .next-step').classList.add('animate-pulse');
        });
