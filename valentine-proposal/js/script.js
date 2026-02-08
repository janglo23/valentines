/**
 * Valentine's Proposal Website - Interactive Features
 * Handles the evasive "No" button, smooth reveals, and other animations
 */

class ValentineProposal {
  constructor() {
    this.yesBtn = document.getElementById('yesBtn');
    this.noBtn = document.getElementById('noBtn');
    this.buttonContainer = document.getElementById('buttonContainer');
    this.heroSection = document.getElementById('heroSection');
    this.yesSection = document.getElementById('yesSection');
    this.continueBtn = document.getElementById('continueBtn');
    this.storyContent = document.getElementById('storyContent');
    this.musicToggle = document.getElementById('musicToggle');
    this.saveDateBtn = document.getElementById('saveDate');
    this.photoAlbumBtn = document.getElementById('photoAlbum');
    this.letterBody = document.getElementById('letterBody');
    
    this.noButtonClickCount = 0;
    this.isYesRevealed = false;
    this.isStoryRevealed = false;
    this.audio = null;
    
    this.init();
  }
  
  init() {
    this.setupEventListeners();
    this.createFloatingHearts();
    this.setupImageFallbacks();
    this.setupAccessibility();
    this.loadLetterContent();
    
    // Initialize audio (muted by default)
    this.setupAudio();
  }
  
  setupEventListeners() {
    // Yes button click
    this.yesBtn.addEventListener('click', () => this.handleYesClick());
    
    // No button evasion
    this.noBtn.addEventListener('mouseenter', () => this.evadeNoButton());
    this.noBtn.addEventListener('focusin', () => this.evadeNoButton());
    this.noBtn.addEventListener('click', (e) => {
      e.preventDefault();
      this.evadeNoButton();
      this.showNoButtonMessage();
    });
    
    // Touch support for mobile
    this.noBtn.addEventListener('touchstart', (e) => {
      e.preventDefault();
      this.evadeNoButton();
    });
    
    // Music toggle
    this.musicToggle.addEventListener('click', () => this.toggleMusic());
    
    // Continue button to show story
    this.continueBtn.addEventListener('click', () => this.showStoryContent());
    
    // Back button to return to letter (will be initialized when story content is shown)
    
    // Save the date functionality
    this.saveDateBtn.addEventListener('click', () => this.saveTheDate());
    
    // Photo album functionality
    this.photoAlbumBtn.addEventListener('click', (e) => {
      e.preventDefault();
      this.scrollToPhotoGallery();
    });
    
    // Smooth scroll for any anchor links
    this.setupSmoothScroll();
    
    // Keyboard navigation
    document.addEventListener('keydown', (e) => this.handleKeyboard(e));
  }
  
  handleYesClick() {
    if (this.isYesRevealed) return;
    
    this.isYesRevealed = true;
    
    // Add celebration effect to yes button
    this.yesBtn.style.transform = 'scale(1.2)';
    this.yesBtn.innerHTML = '<span>Yes! 💕</span>';
    
    // Hide the no button
    this.noBtn.style.display = 'none';
    
    // Delete the "Our Story" section
    this.deleteOurStorySection();
    
    // Create celebration particles
    this.createCelebrationParticles();
    
    // Reveal the yes section after a short delay
    setTimeout(() => {
      this.revealYesSection();
    }, 800);
    
    // Reset yes button after animation
    setTimeout(() => {
      this.yesBtn.style.transform = '';
    }, 600);
    
  }
  
  evadeNoButton() {
    if (this.isYesRevealed) return;
    
    this.noButtonClickCount++;
    
    // Make the button absolutely positioned for evasion
    if (!this.noBtn.style.position || this.noBtn.style.position !== 'absolute') {
      this.noBtn.style.position = 'absolute';
      // Get current position relative to container
      const containerRect = this.buttonContainer.getBoundingClientRect();
      const btnRect = this.noBtn.getBoundingClientRect();
      this.noBtn.style.left = `${btnRect.left - containerRect.left}px`;
      this.noBtn.style.top = `${btnRect.top - containerRect.top}px`;
    }
    
    // Get container dimensions
    const containerRect = this.buttonContainer.getBoundingClientRect();
    const btnRect = this.noBtn.getBoundingClientRect();
    
    // Calculate safe boundaries (keeping button within container)
    const margin = 20;
    const maxX = containerRect.width - btnRect.width - margin;
    const maxY = containerRect.height - btnRect.height - margin;
    
    // Generate random position
    let newX, newY;
    
    // Make it increasingly harder to catch
    const evasionMultiplier = Math.min(this.noButtonClickCount * 0.3, 2);
    
    do {
      newX = Math.random() * maxX * evasionMultiplier;
      newY = Math.random() * maxY * evasionMultiplier;
    } while (
      // Ensure it's not too close to its current position
      Math.abs(newX - (this.noBtn.offsetLeft || 0)) < 50 &&
      Math.abs(newY - (this.noBtn.offsetTop || 0)) < 50
    );
    
    // Apply evasion animation
    this.noBtn.classList.add('evading');
    this.noBtn.style.left = `${newX}px`;
    this.noBtn.style.top = `${newY}px`;
    
    // Remove evasion class after animation
    setTimeout(() => {
      this.noBtn.classList.remove('evading');
    }, 300);
    
    // Add shake effect to button container
    this.buttonContainer.style.animation = 'shake 0.5s ease-in-out';
    setTimeout(() => {
      this.buttonContainer.style.animation = '';
    }, 500);
  }
  
  showNoButtonMessage() {
    const messages = [
      "Are you sure? 🥺",
      "Think about it... 💕",
      "Really? 😢",
      "One more chance? 🙏",
      "Please? 💖"
    ];
    
    const message = messages[Math.min(this.noButtonClickCount - 1, messages.length - 1)];
    
    // Create temporary message
    const messageEl = document.createElement('div');
    messageEl.textContent = message;
    messageEl.style.cssText = `
      position: absolute;
      top: -40px;
      left: 50%;
      transform: translateX(-50%);
      background: var(--rose);
      color: white;
      padding: 8px 16px;
      border-radius: 20px;
      font-size: 14px;
      white-space: nowrap;
      z-index: 1000;
      animation: fadeInOut 2s ease-in-out;
    `;
    
    this.buttonContainer.appendChild(messageEl);
    
    setTimeout(() => {
      if (messageEl.parentNode) {
        messageEl.parentNode.removeChild(messageEl);
      }
    }, 2000);
  }
  
  deleteOurStorySection() {
    // Find and remove the "Our Story" section
    const storySection = document.querySelector('.story-section');
    if (storySection) {
      // Add fade out animation before removing
      storySection.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
      storySection.style.opacity = '0';
      storySection.style.transform = 'scale(0.95)';
      
      // Remove the element after animation completes
      setTimeout(() => {
        storySection.remove();
        console.log('Our Story section has been deleted');
      }, 300);
    }
  }
  
  revealYesSection() {
    // Update ARIA attributes
    this.yesSection.setAttribute('aria-hidden', 'false');
    this.heroSection.setAttribute('aria-hidden', 'true');
    
    // Show the yes section as a new page
    this.yesSection.classList.add('revealed');
    
    // Scroll to top of the new page
    this.yesSection.scrollTop = 0;
    
    // Focus on the new page for accessibility
    this.yesSection.focus();
  }
  
  showStoryContent() {
    console.log('showStoryContent called');
    console.log('this.storyContent:', this.storyContent);
    console.log('isStoryRevealed:', this.isStoryRevealed);
    
    if (this.isStoryRevealed) return;
    
    this.isStoryRevealed = true;
    
    // Hide the letter and show the story content
    const letter = document.querySelector('.love-letter');
    console.log('letter element:', letter);
    
    if (letter) {
      letter.style.transform = 'translateY(-20px)';
      letter.style.opacity = '0';
      letter.style.transition = 'all 0.5s ease';
    }
    
    setTimeout(() => {
      if (letter) {
        letter.style.display = 'none';
      }
      
      if (this.storyContent) {
        // Make sure it's visible and properly styled
        this.storyContent.style.display = 'block';
        this.storyContent.style.opacity = '1';
        this.storyContent.style.transform = 'translateY(0)';
        this.storyContent.style.transition = 'all 0.5s ease';
        console.log('Story content should now be visible');
        
        // Ensure all child elements are visible
        const storyElements = this.storyContent.querySelectorAll('*');
        storyElements.forEach(el => {
          if (el.style.display === 'none') {
            el.style.display = 'block';
          }
        });
      } else {
        console.error('storyContent element not found!');
        // Create fallback content if storyContent is missing
        this.createFallbackStoryContent();
      }
      
      // Add back button event listener now that it exists
      const backBtn = document.getElementById('backBtn');
      console.log('backBtn element:', backBtn);
      
      if (backBtn && !backBtn.hasEventListener) {
        backBtn.addEventListener('click', () => this.showLetter());
        backBtn.hasEventListener = true;
      }
      
      // Scroll to top of story content
      if (this.yesSection) {
        this.yesSection.scrollTop = 0;
      }
      
      // Animate story content elements
      this.animateYesSectionElements();
    }, 500);
  }
  
  createFallbackStoryContent() {
    // Create story content if it's missing
    const yesSection = document.getElementById('yesSection');
    if (yesSection) {
      const fallbackContent = document.createElement('div');
      fallbackContent.id = 'storyContent';
      fallbackContent.className = 'story-content';
      fallbackContent.innerHTML = `
        <div class="back-button-container">
          <button class="btn btn-outline back-btn" id="backBtn" type="button">
            <span>← Back to Letter</span>
          </button>
        </div>
        
        <div class="photo-gallery">
          <h3 class="section-title">Our Beautiful Moments</h3>
          <div class="gallery-grid">
            <div class="gallery-item">
              <div style="width: 100%; height: 200px; background: linear-gradient(135deg, #ff9a9e, #fecfef); display: flex; align-items: center; justify-content: center; font-size: 3rem; border-radius: 8px;">📷</div>
              <div class="gallery-overlay">Our Memories</div>
            </div>
            <div class="gallery-item">
              <div style="width: 100%; height: 200px; background: linear-gradient(135deg, #a8edea, #fed6e3); display: flex; align-items: center; justify-content: center; font-size: 3rem; border-radius: 8px;">💕</div>
              <div class="gallery-overlay">Beautiful Moments</div>
            </div>
          </div>
        </div>
        
        <div class="proposal-details">
          <h3 class="section-title">What's Next? 💫</h3>
          <div class="proposal-card">
            <div class="proposal-content">
              <h4>Our Special Valentine's Day</h4>
              <div class="proposal-info">
                <div class="info-item">
                  <span class="info-icon">📅</span>
                  <div>
                    <strong>Date | Time:</strong>
                    <p>February 14, 2026 | 12:00 PM</p>
                  </div>
                </div>
                <div class="info-item">
                  <span class="info-icon">📍</span>
                  <div>
                    <strong>Where:</strong>
                    <p>Deli de San Honore</p>
                  </div>
                </div>
                <div class="info-item">
                  <span class="info-icon">✨</span>
                  <div>
                    <strong>The Plan:</strong>
                    <p>A romantic evening filled with surprises, just for us. I've planned something special that celebrates our love and the beautiful future we're building together.</p>
                  </div>
                </div>
              </div>
              <p class="closing-line">
                "Every love story is beautiful, but ours is my favorite." 💕
              </p>
            </div>
          </div>
        </div>
      `;
      
      yesSection.appendChild(fallbackContent);
      this.storyContent = fallbackContent;
    }
  }
  
  showLetter() {
    // Hide the story content and show the letter
    this.storyContent.style.transform = 'translateY(-20px)';
    this.storyContent.style.opacity = '0';
    this.storyContent.style.transition = 'all 0.5s ease';
    
    setTimeout(() => {
      this.storyContent.style.display = 'none';
      const letter = document.querySelector('.love-letter');
      letter.style.display = 'block';
      
      // Scroll to top
      this.yesSection.scrollTop = 0;
      
      // Animate letter back in
      requestAnimationFrame(() => {
        letter.style.transform = 'translateY(0)';
        letter.style.opacity = '1';
        letter.style.transition = 'all 0.5s ease';
      });
      
      // Reset story revealed state
      this.isStoryRevealed = false;
    }, 500);
  }
  
  animateYesSectionElements() {
    const elements = this.storyContent.querySelectorAll('.photo-gallery, .story-section, .proposal-details, .cta-section');
    
    elements.forEach((el, index) => {
      setTimeout(() => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'all 0.6s ease';
        
        // Trigger animation
        requestAnimationFrame(() => {
          el.style.opacity = '1';
          el.style.transform = 'translateY(0)';
        });
      }, index * 200);
    });
  }
  
  createCelebrationParticles() {
    const particles = ['💕', '💖', '🌹'];
    
    for (let i = 0; i < 15; i++) {
      setTimeout(() => {
        const particle = document.createElement('div');
        particle.textContent = particles[Math.floor(Math.random() * particles.length)];
        particle.style.cssText = `
          position: fixed;
          font-size: 2rem;
          pointer-events: none;
          z-index: 1000;
          left: ${this.yesBtn.offsetLeft + this.yesBtn.offsetWidth / 2}px;
          top: ${this.yesBtn.offsetTop + this.yesBtn.offsetHeight / 2}px;
          animation: celebrationParticle 2s ease-out forwards;
        `;
        
        document.body.appendChild(particle);
        
        setTimeout(() => {
          if (particle.parentNode) {
            particle.parentNode.removeChild(particle);
          }
        }, 2000);
      }, i * 100);
    }
  }
  
  createFloatingHearts() {
    const hearts = ['💕', '💖', '💗', '💘', '💝'];
    
    setInterval(() => {
      if (Math.random() < 0.3) { // 30% chance every interval
        const heart = document.createElement('div');
        heart.textContent = hearts[Math.floor(Math.random() * hearts.length)];
        heart.style.cssText = `
          position: fixed;
          font-size: ${1 + Math.random() * 2}rem;
          left: ${Math.random() * 100}vw;
          top: 100vh;
          pointer-events: none;
          z-index: 1;
          animation: floatUp ${8 + Math.random() * 4}s linear forwards;
          opacity: ${0.3 + Math.random() * 0.4};
        `;
        
        document.body.appendChild(heart);
        
        setTimeout(() => {
          if (heart.parentNode) {
            heart.parentNode.removeChild(heart);
          }
        }, 12000);
      }
    }, 2000);
  }
  
  /**
   * Load letter content - embedded content for reliability
   * Display as a simple, typical love letter format
   */
  async loadLetterContent() {
    // Embedded letter content - no fetch required
    const letterContent = `Thank you so much for saying yes to being my Valentine. Syempre wala ka ng choice eh. HAHAHAH But Thank you so much pa choosing me...

From the moment we first met, I knew there was something special about you. Your smile could light up the darkest room, and your laughter became my favorite sound in the world.

"Mahal kita" - these words feel so small for the ocean of love I have for you. Pero alam mo ba? Every day with you feels like a beautiful dream I never want to wake up from.

I've planned something magical for us on our special day. It's going to be a celebration of our love, our dreams, and the beautiful future we're going to build together.

Thank you for saying yes. Thank you for choosing us. Thank you for being the love of my life.`;

    try {
      // Split content into paragraphs and create simple HTML
      const paragraphs = letterContent.split('\n\n').filter(p => p.trim() !== '');
      
      let htmlContent = '';
      paragraphs.forEach(paragraph => {
        const trimmed = paragraph.trim();
        if (trimmed) {
          htmlContent += `<p>${trimmed}</p>`;
        }
      });
      
      // Update the letter body with the loaded content
      this.letterBody.innerHTML = htmlContent;
      
    } catch (error) {
      console.error('Error processing letter content:', error);
      
      // Ultimate fallback
      this.letterBody.innerHTML = `
        <p>Thank you so much for saying yes to being my Valentine. Syempre wala ka ng choice eh. HAHAHAH But Thank you so much pa choosing me...</p>
        <p>From the moment we first met, I knew there was something special about you. Your smile could light up the darkest room, and your laughter became my favorite sound in the world.</p>
        <p>"Mahal kita" - these words feel so small for the ocean of love I have for you. Pero alam mo ba? Every day with you feels like a beautiful dream I never want to wake up from.</p>
        <p>I've planned something magical for us on our special day. It's going to be a celebration of our love, our dreams, and the beautiful future we're going to build together.</p>
        <p>Thank you for saying yes. Thank you for choosing us. Thank you for being the love of my life.</p>
      `;
    }
  }
  
  setupAudio() {
    // Create audio element for background music
    this.audio = document.createElement('audio');
    this.audio.loop = true;
    this.audio.volume = 0.3;
    this.audio.muted = true; // Start muted
    
    // Add multiple source formats for better browser support
    const sources = [
      { src: 'https://www.soundjay.com/misc/sounds/romantic-music.mp3', type: 'audio/mpeg' },
      // Add more sources as needed
    ];
    
    sources.forEach(source => {
      const sourceEl = document.createElement('source');
      sourceEl.src = source.src;
      sourceEl.type = source.type;
      this.audio.appendChild(sourceEl);
    });
    
    // Update music toggle based on state
    this.updateMusicToggle();
  }
  
  toggleMusic() {
    if (!this.audio) return;
    
    if (this.audio.muted || this.audio.paused) {
      this.playMusic();
    } else {
      this.pauseMusic();
    }
  }
  
  playMusic() {
    if (!this.audio) return;
    
    this.audio.muted = false;
    this.audio.play().catch(() => {
      // Autoplay failed, user interaction required
      console.log('Autoplay prevented - user interaction required');
    });
    
    this.updateMusicToggle();
  }
  
  pauseMusic() {
    if (!this.audio) return;
    
    this.audio.pause();
    this.audio.muted = true;
    this.updateMusicToggle();
  }
  
  updateMusicToggle() {
    if (!this.audio) return;
    
    if (this.audio.muted || this.audio.paused) {
      this.musicToggle.classList.add('muted');
      this.musicToggle.setAttribute('aria-label', 'Play background music');
    } else {
      this.musicToggle.classList.remove('muted');
      this.musicToggle.setAttribute('aria-label', 'Mute background music');
    }
  }
  
  saveTheDate() {
    // Create calendar event data
    const eventData = {
      title: "Our Special Valentine's Day 💕",
      start: new Date('{{MM DD, YYYY}}').toISOString().replace(/[:-]/g, '').split('.')[0] + 'Z',
      end: new Date('{{MM DD, YYYY}}').toISOString().replace(/[:-]/g, '').split('.')[0] + 'Z',
      description: "A romantic Valentine's celebration with {{Partner's Name}}",
      location: "{{Location}}"
    };
    
    // Generate .ics file content
    const icsContent = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//Valentine Proposal//EN',
      'BEGIN:VEVENT',
      `DTSTART:${eventData.start}`,
      `DTEND:${eventData.end}`,
      `SUMMARY:${eventData.title}`,
      `DESCRIPTION:${eventData.description}`,
      `LOCATION:${eventData.location}`,
      'END:VEVENT',
      'END:VCALENDAR'
    ].join('\r\n');
    
    // Create and download the file
    const blob = new Blob([icsContent], { type: 'text/calendar' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'valentine-date.ics';
    
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    
    // Show confirmation
    this.showNotification('📅 Date saved to your calendar!');
  }
  
  scrollToPhotoGallery() {
    // Find the photo gallery section
    const photoGallery = document.querySelector('.photo-gallery');
    
    if (photoGallery) {
      // Smooth scroll to the photo gallery
      photoGallery.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
        inline: 'nearest'
      });
      
      // Add a subtle highlight effect
      photoGallery.style.transition = 'transform 0.3s ease, box-shadow 0.3s ease';
      photoGallery.style.transform = 'scale(1.02)';
      photoGallery.style.boxShadow = '0 10px 30px var(--shadow-hover)';
      
      // Remove highlight after animation
      setTimeout(() => {
        photoGallery.style.transform = 'scale(1)';
        photoGallery.style.boxShadow = 'none';
      }, 1000);
      
      // Show notification
      this.showNotification('📸 Scrolled to our beautiful memories!');
    } else {
      // Fallback: show a message if gallery not found
      this.showNotification('💕 Our photo album is in our hearts!');
    }
  }
  
  setupImageFallbacks() {
    const images = document.querySelectorAll('img[src*="images/"]');
    
    images.forEach(img => {
      img.addEventListener('error', () => {
        // Create placeholder
        const placeholder = document.createElement('div');
        placeholder.style.cssText = `
          width: 100%;
          height: 100%;
          background: linear-gradient(135deg, var(--blush), var(--rose-light));
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 3rem;
          border-radius: var(--border-radius);
        `;
        placeholder.textContent = '📷';
        placeholder.setAttribute('aria-label', 'Photo placeholder');
        
        img.parentNode.replaceChild(placeholder, img);
      });
    });
  }
  
  setupSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
          target.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
          });
        }
      });
    });
  }
  
  setupAccessibility() {
    // Add skip link
    const skipLink = document.createElement('a');
    skipLink.href = '#yesSection';
    skipLink.textContent = 'Skip to main content';
    skipLink.style.cssText = `
      position: absolute;
      top: -40px;
      left: 6px;
      background: var(--rose);
      color: white;
      padding: 8px;
      text-decoration: none;
      border-radius: 4px;
      z-index: 2000;
      transition: top 0.3s;
    `;
    
    skipLink.addEventListener('focus', () => {
      skipLink.style.top = '6px';
    });
    
    skipLink.addEventListener('blur', () => {
      skipLink.style.top = '-40px';
    });
    
    document.body.insertBefore(skipLink, document.body.firstChild);
    
    // Announce when yes section is revealed
    const ariaLive = document.createElement('div');
    ariaLive.setAttribute('aria-live', 'polite');
    ariaLive.setAttribute('aria-atomic', 'true');
    ariaLive.style.cssText = 'position: absolute; left: -10000px; width: 1px; height: 1px; overflow: hidden;';
    document.body.appendChild(ariaLive);
    
    // Store for later use
    this.ariaLive = ariaLive;
  }
  
  handleKeyboard(e) {
    // Enter or Space on buttons
    if ((e.key === 'Enter' || e.key === ' ') && e.target === this.noBtn) {
      e.preventDefault();
      this.evadeNoButton();
      this.showNoButtonMessage();
    }
    
    // Escape key functionality
    if (e.key === 'Escape' && this.isYesRevealed) {
      this.heroSection.scrollIntoView({ behavior: 'smooth' });
    }
  }
  
  showNotification(message) {
    const notification = document.createElement('div');
    notification.textContent = message;
    notification.style.cssText = `
      position: fixed;
      top: 100px;
      right: 20px;
      background: var(--rose);
      color: white;
      padding: 16px 24px;
      border-radius: var(--border-radius);
      box-shadow: 0 8px 32px var(--shadow-hover);
      z-index: 2000;
      animation: slideInNotification 0.3s ease-out;
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
      notification.style.animation = 'slideOutNotification 0.3s ease-in forwards';
      setTimeout(() => {
        if (notification.parentNode) {
          notification.parentNode.removeChild(notification);
        }
      }, 300);
    }, 3000);
  }
}

// Add required CSS animations
const animationStyles = document.createElement('style');
animationStyles.textContent = `
  @keyframes shake {
    0%, 100% { transform: translateX(0); }
    25% { transform: translateX(-5px); }
    75% { transform: translateX(5px); }
  }
  
  @keyframes fadeInOut {
    0%, 100% { opacity: 0; transform: translateX(-50%) translateY(-10px); }
    20%, 80% { opacity: 1; transform: translateX(-50%) translateY(-40px); }
  }
  
  @keyframes celebrationParticle {
    0% {
      transform: translate(-50%, -50%) scale(1) rotate(0deg);
      opacity: 1;
    }
    100% {
      transform: translate(-50%, -50%) translate(${Math.random() * 200 - 100}px, -150px) scale(0.5) rotate(360deg);
      opacity: 0;
    }
  }
  
  @keyframes floatUp {
    0% {
      transform: translateY(0) rotate(0deg);
      opacity: 0;
    }
    10% {
      opacity: 1;
    }
    90% {
      opacity: 1;
    }
    100% {
      transform: translateY(-100vh) rotate(360deg);
      opacity: 0;
    }
  }
  
  @keyframes slideInNotification {
    from {
      transform: translateX(100%);
      opacity: 0;
    }
    to {
      transform: translateX(0);
      opacity: 1;
    }
  }
  
  @keyframes slideOutNotification {
    from {
      transform: translateX(0);
      opacity: 1;
    }
    to {
      transform: translateX(100%);
      opacity: 0;
    }
  }
`;
document.head.appendChild(animationStyles);

// Initialize the application when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
  console.log('DOM loaded, initializing Valentine Proposal...');
  
  // Debug: Check if required elements exist
  console.log('heroSection:', document.getElementById('heroSection'));
  console.log('yesBtn:', document.getElementById('yesBtn'));
  console.log('noBtn:', document.getElementById('noBtn'));
  console.log('yesSection:', document.getElementById('yesSection'));
  
  try {
    new ValentineProposal();
    console.log('ValentineProposal initialized successfully');
  } catch (error) {
    console.error('Error initializing ValentineProposal:', error);
  }
});

// Service Worker registration for PWA functionality (optional)
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js')
      .then(registration => {
        console.log('SW registered: ', registration);
      })
      .catch(registrationError => {
        console.log('SW registration failed: ', registrationError);
      });
  });
}