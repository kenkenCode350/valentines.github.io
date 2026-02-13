$(document).ready(function() {
    // Heart counter state
    let heartCount = 0;
    let isEnvelopeOpen = false;
    let isFlowerGameActive = false;
    let hasCorrectFlowerBeenPicked = false;
    const heartSymbols = ['❤️', '💕', '💝', '🪻', '🌹', '🌺', '💖', '💗', '💓', '💞', '🥰', '😍'];

    // Audio control
const audio = document.getElementById('bgMusic');
let isAudioPlaying = false;

// Try to autoplay (may be blocked by browsers)
audio.volume = 0.5; // Set volume to 50%

// Speaker button click handler
$("#speakerBtn").on("click", function() {
    if (isAudioPlaying) {
        audio.pause();
        $(this).find('.speaker-icon').text('🔇');
    } else {
        audio.play().catch(error => {
            console.log("Autoplay prevented. User interaction needed.");
            // Show a message or handle the error
        });
        $(this).find('.speaker-icon').text('🔊');
    }
    isAudioPlaying = !isAudioPlaying;
    $(this).addClass('button-pop');
    setTimeout(() => {
        $(this).removeClass('button-pop');
    }, 300);
});

// Try to play on first user interaction with the page
$(document).one('click touchstart', function() {
    if (!isAudioPlaying) {
        audio.play().then(() => {
            isAudioPlaying = true;
            $("#speakerBtn").find('.speaker-icon').text('🔊');
        }).catch(error => {
            console.log("Autoplay still prevented");
        });
    }
});
    
    // Create continue button on page load
    function createContinueButton() {
        if ($(".continue-btn-container .continue-btn").length === 0) {
            const continueBtn = $('<div class="continue-btn"><span class="continue-text">Continue 💌</span></div>');
            $(".continue-btn-container").append(continueBtn);
            
            continueBtn.on("click", function() {
                if (isEnvelopeOpen) {
                    createContinueMessage();
                } else {
                    showWarningMessage("Please open the love letter first 💌");
                }
            });
        }
    }
    
    // Handle envelope click
    $(".valentines").on("click", function() {
        const card = $(".card");
        if (card.css("top") === "-120px") {
            card.css("top", "10px");
            isEnvelopeOpen = false;
        } else {
            card.css("top", "-120px");
            isEnvelopeOpen = true;
        }
    });
    
    createContinueButton();
    
    // Show warning message
    function showWarningMessage(text) {
        $(".warning-message").remove();
        
        const warning = $("<div>")
            .addClass("warning-message")
            .text(text)
            .css({
                position: "fixed",
                top: "50%",
                left: "50%",
                transform: "translate(-50%, -50%) scale(0.9)",
                background: "rgba(255, 255, 255, 0.95)",
                padding: "15px 25px",
                borderRadius: "50px",
                boxShadow: "0 10px 30px rgba(0, 0, 0, 0.2)",
                zIndex: "2000",
                fontSize: "18px",
                fontWeight: "bold",
                color: "#ff4081",
                border: "3px solid #ff6b8b",
                animation: "warningPop 0.5s cubic-bezier(0.34, 1.56, 0.64, 1)",
                textAlign: "center",
                minWidth: "250px"
            });
        
        $("body").append(warning);
        
        setTimeout(() => {
            warning.fadeOut(300, function() {
                $(this).remove();
            });
        }, 2000);
    }
    
    // Create message with typing animation (15-18 seconds)
    function createContinueMessage() {
        $(".overlay, .continue-message").remove();
        
        const overlay = $('<div class="overlay"></div>');
        $("body").append(overlay);
        
        // Create message container without button initially
        const message = $(`
            <div class="continue-message">
                <h2>💝HI BABY DANDAN!💝</h2>
                <div class="typing-container">
                    <p class="typing-text"></p>
                </div>
                <div class="next-button-container" style="display: none;">
                    <button class="next-message-btn">Next ➡️</button>
                </div>
            </div>
        `);
        
        $("body").append(message);
        
        setTimeout(() => {
            overlay.addClass("show");
            message.addClass("show");
        }, 10);
        
        // The full message text with line breaks
        const fullText = `I just want you to know that I am grateful I met you,
Love the way you make me happy, you make my life livelier and happier. We
Often fight but resolve it afterwards. You make everyday special baby.
Very very very so much love you from the bottom of my heart that I promise
Even when we don't understand each other I will love you always. Cause
YOU are my baby!🥀`;
        
        // Split into lines for typing effect
        const lines = fullText.split('\n');
        let currentLine = 0;
        let currentChar = 0;
        let typingInterval;
        
        function typeNextChar() {
            if (currentLine < lines.length) {
                const line = lines[currentLine];
                const $typingText = $(".typing-text");
                
                if (currentChar < line.length) {
                    // Add next character
                    const currentHtml = $typingText.html();
                    const newChar = line.charAt(currentChar);
                    
                    // Check if we need to add colored spans for ILOVEYOU
                    if (line.substring(currentChar).startsWith('I') && currentLine === 0 && currentChar === 0) {
                        $typingText.html(currentHtml + '<span style="color:pink"><b>I</b></span>');
                        currentChar += 1;
                    } else if (line.substring(currentChar-1).startsWith('Love') && currentLine === 1 && currentChar === 0) {
                        $typingText.html(currentHtml + '<span style="color:pink"><b>L</b></span>ove');
                        currentChar += 4;
                    } else if (line.substring(currentChar-2).startsWith('Often') && currentLine === 2 && currentChar === 0) {
                        $typingText.html(currentHtml + '<span style="color:pink"><b>O</b></span>ften');
                        currentChar += 5;
                    } else if (line.substring(currentChar-3).startsWith('Very') && currentLine === 3 && currentChar === 0) {
                        $typingText.html(currentHtml + '<span style="color:pink"><b>V</b></span>ery');
                        currentChar += 4;
                    } else if (line.substring(currentChar-4).startsWith('Even') && currentLine === 4 && currentChar === 0) {
                        $typingText.html(currentHtml + '<span style="color:pink"><b>E</b></span>ven');
                        currentChar += 4;
                    } else if (line.substring(currentChar-5).startsWith('YOU') && currentLine === 5 && currentChar === 0) {
                        $typingText.html(currentHtml + '<span style="color:pink"><b>YOU</b></span>');
                        currentChar += 3;
                    } else {
                        $typingText.html(currentHtml + newChar);
                        currentChar++;
                    }
                } else {
                    // Move to next line
                    $typingText.html($typingText.html() + '<br>');
                    currentLine++;
                    currentChar = 0;
                }
            } else {
                // Typing complete - show Next button
                clearInterval(typingInterval);
                $(".next-button-container").fadeIn(500);
            }
        }
        
        // Calculate typing speed for 15-18 seconds (using 16.5s average)
        const totalChars = fullText.replace(/\n/g, '').length;
        const typingDuration = 16500; // 16.5 seconds in milliseconds
        const typingSpeed = Math.floor(typingDuration / totalChars);
        
        // Start typing animation
        typingInterval = setInterval(typeNextChar, typingSpeed);
        
        // Handle Next button click (delegated event)
        $(document).on("click", ".next-message-btn", function() {
            $(".overlay").removeClass("show");
            $(".continue-message").removeClass("show");
            
            // Make continue button disappear
            $(".continue-btn").fadeOut(300);
            
            setTimeout(() => {
                $(".overlay, .continue-message").remove();
                
                // Make panel wider
                $(".panel").addClass("expanded");
                
                hasCorrectFlowerBeenPicked = false;
                
                setTimeout(() => {
                    startFlowerGame();
                }, 500);
            }, 300);
            
            // Remove the event listener to prevent multiple triggers
            $(document).off("click", ".next-message-btn");
        });
    }
    
    // Start flower picking game with PNG images
    function startFlowerGame() {
        if (isFlowerGameActive) return;
        
        isFlowerGameActive = true;
        
        // Hide envelope
        $(".valentines").fadeOut(400);
        
        // Remove existing flower container
        $(".flower-container").remove();
        $(".guess-label").remove();
        
        // Add guess label at top center of panel
        $(".panel").prepend('<div class="guess-label">🌸 Guess my gift for you 🌸</div>');
        
        setTimeout(() => {
            const flowerContainer = $('<div class="flower-container"></div>');
            
            // Create flowers with PNG images - pixiflower3 is correct
            const flowers = [
                { image: 'pixiflower1.png', name: 'Soap Flower Eternal<br>Roses Flower Bouquet', isCorrect: false },
                { image: 'pixiflower2.png', name: 'Mirror Lamp Magic Cube', isCorrect: false },
                { image: 'pixiflower3.png', name: 'Mini Led Light Rose<br>Artificial in Glass<br> Dome Galaxy Rose', isCorrect: true }
            ];
            
            flowers.forEach((flower, index) => {
                const flowerEl = $(`<div class="flower" data-flower="${flower.name}" data-correct="${flower.isCorrect}">
                    <img src="${flower.image}" class="flower-image" alt="${flower.name}">
                    <div class="flower-name">${flower.name}</div>
                </div>`).css({
                    opacity: '0',
                    transform: 'scale(0.5)'
                });
                
                flowerContainer.append(flowerEl);
            });
            
            $(".panel").append(flowerContainer);
            
            // Animate flowers appearing
            $(".flower").each(function(index) {
                $(this).delay(index * 150).animate({ 
                    opacity: 1,
                    scale: 1
                }, 500);
            });
            
            // Hover effect
            $(".flower").hover(
                function() {
                    $(this).find('.flower-image').css({
                        transform: 'scale(1.2) rotate(5deg)',
                        filter: 'drop-shadow(0 20px 25px rgba(0,0,0,0.3))'
                    });
                },
                function() {
                    $(this).find('.flower-image').css({
                        transform: 'scale(1) rotate(0deg)',
                        filter: 'drop-shadow(0 10px 15px rgba(0,0,0,0.2))'
                    });
                }
            );
            
            // Click handler for flowers
            $(".flower").on("click", function() {
                if (!isFlowerGameActive || hasCorrectFlowerBeenPicked) return;
                
                const isCorrect = $(this).data("correct") === true;
                const flowerName = $(this).data("flower");
                
                if (isCorrect) {
                    hasCorrectFlowerBeenPicked = true;
                    
                    $(".flower").off("click").css('pointer-events', 'none');
                    
                    $(this).find('.flower-image').css({
                        transform: 'scale(1.5) rotate(360deg)',
                        transition: 'all 0.6s ease'
                    });
                    
                    showFlowerSuccess(flowerName);
                    
                    setTimeout(() => {
                        $(".flower").fadeOut(500, function() {
                            $(".flower-container").remove();
                            $(".guess-label").remove(); // Remove the guess label
                            isFlowerGameActive = false;
                            
                            setTimeout(() => {
                                showFinalMessage();
                            }, 500);
                        });
                    }, 600);
                } else {
                    showWrongFlowerMessage();
                    
                    $(this).addClass('shake');
                    setTimeout(() => {
                        $(this).removeClass('shake');
                    }, 500);
                }
            });
        }, 300);
    }
    
    // Show flower success message
    function showFlowerSuccess(flowerName) {
        $(".flower-success-message").remove();
        
        const message = $("<div>")
            .addClass("flower-success-message")
            .html(`✨ Perfect! You chose ${flowerName}! ✨`);
        
        $("body").append(message);
        
        setTimeout(() => {
            message.fadeOut(300, function() {
                $(this).remove();
            });
        }, 2000);
    }
    
    // Show wrong flower message
    function showWrongFlowerMessage() {
        $(".wrong-flower-message").remove();
        
        const message = $("<div>")
            .addClass("wrong-flower-message")
            .html(`🌸 That's not the right flower... Try again! 🌸`);
        
        $("body").append(message);
        
        setTimeout(() => {
            message.fadeOut(300, function() {
                $(this).remove();
            });
        }, 1500);
    }
    
    // Show final message
    function showFinalMessage() {
        $(".overlay, .continue-message").remove();
        
        const overlay = $('<div class="overlay"></div>');
        $("body").append(overlay);
        
        const finalMessage = $(`
            <div class="continue-message">
                <h2>💖You Found the Perfect Flower!💖</h2>
                <p style="font-size: 22px; line-height: 1.8;">
                    Just like you found the perfect flower,<br>
                    I found the perfect person in you!<br><br>
                    <img src="pixiflower3.png" class="final-flower-image" alt="Perfect Flower"><br>
                    Happy Valentine's Day my baby!<br>
                    <span style="font-size: 20px; color: #ff4081; display: block; margin-top: 15px;">Forever yours ❤️</span>
                </p>
                <button class="close-message">Close 💕</button>
            </div>
        `);
        
        $("body").append(finalMessage);
        
        setTimeout(() => {
            overlay.addClass("show");
            finalMessage.addClass("show");
        }, 10);
        
        $(".close-message").on("click", function() {
            overlay.removeClass("show");
            finalMessage.removeClass("show");
            setTimeout(() => {
                overlay.remove();
                finalMessage.remove();
                $(".panel").removeClass("expanded");
                $(".valentines").fadeIn(400);
                // Show continue button again
                $(".continue-btn").fadeIn(300);
            }, 500);
        });
    }
    
    // Handle heart button click
    $("#giveLoveBtn").on("click", function() {
        $(this).addClass("button-pop");
        setTimeout(() => {
            $(this).removeClass("button-pop");
        }, 300);
        
        createHeartPop();
        updateHeartCounter();
    });
    
    // Create heart pop animation
    function createHeartPop() {
        const button = $("#giveLoveBtn");
        const buttonPos = button.offset();
        const buttonWidth = button.outerWidth();
        const buttonHeight = button.outerHeight();
        
        const heartCount = 3 + Math.floor(Math.random() * 4);
        
        for (let i = 0; i < heartCount; i++) {
            setTimeout(() => {
                const heart = $("<div>")
                    .addClass("heart-pop")
                    .text(getRandomHeartSymbol());
                
                const heartSize = 30 + Math.random() * 20;
                const startX = buttonPos.left + buttonWidth / 2 - heartSize / 2;
                const startY = buttonPos.top + buttonHeight / 2 - heartSize / 2;
                
                const offsetX = (Math.random() - 0.5) * 40;
                const offsetY = (Math.random() - 0.5) * 40;
                
                heart.css({
                    left: startX + offsetX,
                    top: startY + offsetY,
                    fontSize: heartSize + "px",
                    color: getRandomHeartColor()
                });
                
                const duration = 0.8 + Math.random() * 0.4;
                heart.css("animation-duration", duration + "s");
                
                $("body").append(heart);
                
                setTimeout(() => {
                    heart.remove();
                }, duration * 1000);
                
            }, i * 100);
        }
    }
    
    // Update heart counter
    function updateHeartCounter() {
        heartCount++;
        
        const counterNumber = $(".counter-number");
        counterNumber.text(heartCount);
        
        counterNumber.addClass("counter-pop");
        setTimeout(() => {
            counterNumber.removeClass("counter-pop");
        }, 500);
        
        if (heartCount >= 50) {
            counterNumber.css("color", "#ff1744");
        } else if (heartCount >= 20) {
            counterNumber.css("color", "#f50057");
        } else if (heartCount >= 10) {
            counterNumber.css("color", "#e91e63");
        }
        
        if (heartCount === 10) {
            showMessage("10 hearts! You're getting there! 💕");
        } else if (heartCount === 50) {
            showMessage("50 hearts! That's true love! 😍");
        } else if (heartCount === 100) {
            showMessage("100 hearts! You're obsessed! ❤️‍🔥");
        }
    }
    
    // Show milestone message
    function showMessage(text) {
        $(".heart-message").remove();
        
        const message = $("<div>")
            .addClass("heart-message")
            .text(text)
            .css({
                position: "fixed",
                top: "80px",
                left: "50%",
                transform: "translateX(-50%)",
                background: "rgba(255, 255, 255, 0.95)",
                padding: "10px 20px",
                borderRadius: "10px",
                boxShadow: "0 5px 15px rgba(0, 0, 0, 0.2)",
                zIndex: "1000",
                fontSize: "16px",
                fontWeight: "bold",
                color: "#e91e63",
                border: "2px solid #ff6b8b",
                animation: "fadeIn 0.5s ease-out"
            });
        
        $("body").append(message);
        
        setTimeout(() => {
            message.fadeOut(500, function() {
                $(this).remove();
            });
        }, 3000);
    }
    
    // Helper functions
    function getRandomHeartSymbol() {
        return heartSymbols[Math.floor(Math.random() * heartSymbols.length)];
    }
    
    function getRandomHeartColor() {
        const colors = [
            "#ff4081", "#e91e63", "#f50057", "#ff1744", 
            "#ff6b8b", "#ff4081", "#ff79a9", "#ff4081"
        ];
        return colors[Math.floor(Math.random() * colors.length)];
    }
    
    // Initialize falling hearts
    const container = document.getElementById('heart');
    
    for(let i = 0; i < 30; i++) {
        const item = document.createElement('div');
        item.classList.add('falling_heart');
        item.textContent = getRandomHeartSymbol();
        item.style.left = Math.random() * 100 + 'vw';
        item.style.animationDuration = (5 + Math.random() * 5) + 's';
        item.style.animationDelay = Math.random() * 5 + 's';
        item.style.color = getRandomHeartColor();
        container.appendChild(item);
    }
});