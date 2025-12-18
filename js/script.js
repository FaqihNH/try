

// toggle class active untuk hamburger menu
const navbarMenu = document.querySelector(".nav__items");
const hamburgerMenu = document.querySelector("#menu");

// Debug: Cek apakah elemen ditemukan
console.log("Navbar menu:", navbarMenu);
console.log("Hamburger menu:", hamburgerMenu);

// ketika menu di klik
if (hamburgerMenu) {
  hamburgerMenu.addEventListener("click", function (e) {
    e.preventDefault(); // Mencegah link default behavior
    navbarMenu.classList.toggle("active");
  });
}

// klik di luar sidebar untuk menutup menu
document.addEventListener("click", function (e) {
  if (hamburgerMenu && navbarMenu) {
    if (!hamburgerMenu.contains(e.target) && !navbarMenu.contains(e.target)) {
      navbarMenu.classList.remove("active");
    }
  }
});

// Tutup menu saat link di dalam menu diklik
const navLinks = document.querySelectorAll(".nav__items a");
navLinks.forEach((link) => {
  link.addEventListener("click", function () {
    navbarMenu.classList.remove("active");
  });
});

// ===== EFEK TYPING TEXT =====
const typingText = document.querySelector('.typing-text');
if (typingText) {
  const words = ['asli bang', 'ril no fek fek', 'Accounting ', 'Management ', 'Marketing ', 'Finance '];
  let wordIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  let typingSpeed = 100;

  function typeEffect() {
    const currentWord = words[wordIndex];
    
    if (!isDeleting && charIndex < currentWord.length) {
      // Mengetik
      typingText.textContent = currentWord.substring(0, charIndex + 1);
      charIndex++;
      typingSpeed = 100;
    } else if (isDeleting && charIndex > 0) {
      // Menghapus
      typingText.textContent = currentWord.substring(0, charIndex - 1);
      charIndex--;
      typingSpeed = 50;
    }
    
    // Jika selesai mengetik satu kata
    if (!isDeleting && charIndex === currentWord.length) {
      isDeleting = true;
      typingSpeed = 1500; // Jeda sebelum menghapus
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      wordIndex = (wordIndex + 1) % words.length;
      typingSpeed = 500; // Jeda sebelum kata baru
    }
    
    setTimeout(typeEffect, typingSpeed);
  }

  // Mulai efek typing
  typeEffect();
}

// Feather icons refresh
document.addEventListener('DOMContentLoaded', function() {
  feather.replace();
});

const aboutSection = document.querySelector(".about-editorial");

window.addEventListener("scroll", () => {
  const top = aboutSection.getBoundingClientRect().top;
  const screen = window.innerHeight;

  if (top < screen - 150) {
    aboutSection.classList.add("show");
  }
});

// ===== SERVICES GAME EFFECTS =====

// Skill bar animation on scroll
const skillBars = document.querySelectorAll('.skill-level');

const animateSkillBars = () => {
  skillBars.forEach(bar => {
    const width = bar.style.width;
    bar.style.width = '0%';
    
    setTimeout(() => {
      bar.style.width = width;
    }, 300);
  });
};

// Service items hover effect
const serviceItems = document.querySelectorAll('.service-item');
serviceItems.forEach(item => {
  item.addEventListener('mouseenter', () => {
    const icon = item.querySelector('.service-icon');
    icon.style.transform = 'rotate(10deg) scale(1.1)';
  });
  
  item.addEventListener('mouseleave', () => {
    const icon = item.querySelector('.service-icon');
    icon.style.transform = 'rotate(0) scale(1)';
  });
});

// Stats counter animation
const statNumbers = document.querySelectorAll('.stat-number');

const animateStats = () => {
  statNumbers.forEach(stat => {
    const target = parseInt(stat.textContent);
    const suffix = stat.textContent.replace(/[0-9]/g, '');
    let current = 0;
    const increment = target / 50;
    const timer = setInterval(() => {
      current += increment;
      if (current >= target) {
        stat.textContent = target + suffix;
        clearInterval(timer);
      } else {
        stat.textContent = Math.floor(current) + suffix;
      }
    }, 20);
  });
};

// Scroll trigger for services section
const servicesSection = document.querySelector('.services-game');
const observerOptions = {
  threshold: 0.3
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      animateSkillBars();
      animateStats();
      observer.unobserve(entry.target);
    }
  });
}, observerOptions);

if (servicesSection) {
  observer.observe(servicesSection);
}

// Upgrade button effect
const upgradeBtn = document.querySelector('.btn-upgrade');
if (upgradeBtn) {
  upgradeBtn.addEventListener('click', () => {
    const pointsDisplay = document.querySelector('.points-text strong');
    let points = parseInt(pointsDisplay.textContent);
    
    if (points > 0) {
      points--;
      pointsDisplay.textContent = points;
      
      // Add animation effect
      upgradeBtn.style.transform = 'scale(0.95)';
      setTimeout(() => {
        upgradeBtn.style.transform = 'scale(1)';
      }, 150);
      
      // Show notification
      const notification = document.createElement('div');
      notification.className = 'upgrade-notification';
      notification.textContent = 'Skill upgraded! +1 to random skill';
      notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: linear-gradient(45deg, #ff2a2a, #ff6b6b);
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 8px;
        z-index: 10000;
        animation: slideIn 0.3s ease;
      `;
      
      document.body.appendChild(notification);
      
      setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => {
          document.body.removeChild(notification);
        }, 300);
      }, 2000);
    }
  });
}

// Add keyframe animations for notification
const style = document.createElement('style');
style.textContent = `
  @keyframes slideIn {
    from {
      transform: translateX(100%);
      opacity: 0;
    }
    to {
      transform: translateX(0);
      opacity: 1;
    }
  }
  
  @keyframes slideOut {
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
document.head.appendChild(style);

// ===== EXPERIENCE SYSTEM INTERACTIVITY =====

// Animated stats counter
const statNumbers = document.querySelectorAll('.system-stats .stat-number');

const animateExperienceStats = () => {
  statNumbers.forEach(stat => {
    const target = parseInt(stat.dataset.count);
    let current = 0;
    const increment = target / 50;
    const timer = setInterval(() => {
      current += increment;
      if (current >= target) {
        stat.textContent = target;
        clearInterval(timer);
      } else {
        stat.textContent = Math.floor(current);
      }
    }, 30);
  });
};

// XP Progress Bar Animation
const xpFill = document.querySelector('.xp-fill');
if (xpFill) {
  setTimeout(() => {
    xpFill.style.width = '87.5%';
  }, 500);
}

// Skill Nodes Interaction
const skillNodes = document.querySelectorAll('.skill-node');

skillNodes.forEach(node => {
  node.addEventListener('mouseenter', () => {
    const level = node.querySelector('.node-level').textContent;
    const name = node.querySelector('.node-name').textContent;
    
    // Add glow effect
    node.style.boxShadow = '0 0 30px rgba(255, 42, 42, 0.5)';
    
    // Show tooltip
    const tooltip = document.createElement('div');
    tooltip.className = 'skill-tooltip';
    tooltip.innerHTML = `
      <strong>${name}</strong><br>
      ${level} | Click for details
    `;
    tooltip.style.cssText = `
      position: absolute;
      background: rgba(26, 0, 0, 0.95);
      color: white;
      padding: 0.8rem;
      border-radius: 10px;
      border: 2px solid rgba(255, 42, 42, 0.5);
      z-index: 1000;
      font-size: 0.9rem;
      white-space: nowrap;
      pointer-events: none;
      transform: translateY(-100px) translateX(-50%);
      left: 50%;
      opacity: 0;
      transition: opacity 0.3s ease;
    `;
    
    node.appendChild(tooltip);
    setTimeout(() => {
      tooltip.style.opacity = '1';
      tooltip.style.transform = 'translateY(-120px) translateX(-50%)';
    }, 10);
  });
  
  node.addEventListener('mouseleave', () => {
    node.style.boxShadow = '';
    const tooltip = node.querySelector('.skill-tooltip');
    if (tooltip) {
      tooltip.remove();
    }
  });
  
  node.addEventListener('click', () => {
    const skillName = node.querySelector('.node-name').textContent;
    const skillLevel = node.querySelector('.node-level').textContent;
    
    // Show skill details
    showSkillDetails(skillName, skillLevel, node.dataset.skill);
  });
});

// Skill details modal
function showSkillDetails(name, level, skillId) {
  const skillData = {
    'web-dev': {
      description: 'Full-stack web development with modern frameworks',
      details: 'Expertise in building responsive web applications using React, Vue.js, and modern JavaScript.',
      projects: 12,
      experience: '5 years'
    },
    'react': {
      description: 'React.js development with hooks and context',
      details: 'Advanced React patterns, state management, and component architecture.',
      projects: 8,
      experience: '3 years'
    },
    'nodejs': {
      description: 'Backend development with Node.js',
      details: 'Building REST APIs, microservices, and server-side applications.',
      projects: 6,
      experience: '2 years'
    },
    'management': {
      description: 'Project and team management',
      details: 'Agile methodologies, team leadership, and project planning.',
      projects: 15,
      experience: '4 years'
    },
    'analytics': {
      description: 'Data analysis and business intelligence',
      details: 'Data visualization, statistical analysis, and business insights.',
      projects: 10,
      experience: '3 years'
    },
    'strategy': {
      description: 'Business strategy and planning',
      details: 'Strategic planning, market analysis, and business development.',
      projects: 7,
      experience: '2 years'
    }
  };
  
  const data = skillData[skillId] || {
    description: 'Skill details',
    details: 'More information about this skill.',
    projects: 5,
    experience: '1 year'
  };
  
  // Create modal
  const modal = document.createElement('div');
  modal.className = 'skill-modal';
  modal.innerHTML = `
    <div class="modal-overlay"></div>
    <div class="modal-content">
      <button class="modal-close">
        <i data-feather="x"></i>
      </button>
      <div class="modal-body">
        <div class="skill-modal-header">
          <h3>${name} - ${level}</h3>
          <div class="skill-level-display">
            <div class="level-bar">
              <div class="level-fill" style="width: ${parseInt(level.split('.')[1]) * 10}%"></div>
            </div>
            <span>Progress: ${parseInt(level.split('.')[1]) * 10}%</span>
          </div>
        </div>
        
        <div class="skill-info">
          <p><strong>Description:</strong> ${data.description}</p>
          <p>${data.details}</p>
        </div>
        
        <div class="skill-stats">
          <div class="stat">
            <i data-feather="briefcase"></i>
            <div>
              <span class="stat-value">${data.projects}</span>
              <span class="stat-label">Projects</span>
            </div>
          </div>
          <div class="stat">
            <i data-feather="clock"></i>
            <div>
              <span class="stat-value">${data.experience}</span>
              <span class="stat-label">Experience</span>
            </div>
          </div>
        </div>
        
        <div class="skill-projects">
          <h4>Related Projects:</h4>
          <div class="projects-list">
            <!-- Projects would be populated dynamically -->
            <div class="project-item">E-Commerce Platform</div>
            <div class="project-item">Business Dashboard</div>
            <div class="project-item">Portfolio Website</div>
          </div>
        </div>
        
        <button class="btn-upgrade-skill">
          <i data-feather="arrow-up"></i>
          Upgrade Skill (Cost: 2 points)
        </button>
      </div>
    </div>
  `;
  
  document.body.appendChild(modal);
  feather.replace();
  
  // Add CSS for modal
  const style = document.createElement('style');
  style.textContent = `
    .skill-modal {
      position: fixed;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      z-index: 10000;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 2rem;
    }
    
    .skill-modal .modal-overlay {
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      background: rgba(0, 0, 0, 0.8);
      backdrop-filter: blur(10px);
    }
    
    .skill-modal .modal-content {
      position: relative;
      background: rgba(26, 0, 0, 0.95);
      border: 2px solid rgba(255, 42, 42, 0.3);
      border-radius: 20px;
      width: 100%;
      max-width: 500px;
      max-height: 90vh;
      overflow-y: auto;
      z-index: 2;
      animation: modalAppear 0.3s ease;
    }
    
    .skill-modal .modal-close {
      position: absolute;
      top: 1rem;
      right: 1rem;
      width: 40px;
      height: 40px;
      background: linear-gradient(45deg, #ff2a2a, #ff6b6b);
      border: none;
      border-radius: 50%;
      color: white;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      z-index: 3;
    }
    
    .skill-modal .modal-body {
      padding: 2rem;
    }
    
    .skill-modal-header h3 {
      font-size: 1.5rem;
      margin-bottom: 1rem;
      background: linear-gradient(45deg, #ff2a2a, #ff6b6b);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
    }
    
    .level-bar {
      height: 8px;
      background: rgba(255, 42, 42, 0.1);
      border-radius: 4px;
      margin: 0.5rem 0;
    }
    
    .level-fill {
      height: 100%;
      background: linear-gradient(90deg, #ff2a2a, #ff6b6b);
      border-radius: 4px;
    }
    
    .skill-stats {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 1rem;
      margin: 1.5rem 0;
    }
    
    .skill-stats .stat {
      background: rgba(255, 42, 42, 0.1);
      border: 1px solid rgba(255, 42, 42, 0.2);
      border-radius: 10px;
      padding: 1rem;
      display: flex;
      align-items: center;
      gap: 1rem;
    }
    
    .stat-value {
      font-size: 1.5rem;
      font-weight: 800;
      background: linear-gradient(45deg, #ff2a2a, #ff6b6b);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      display: block;
    }
    
    .btn-upgrade-skill {
      width: 100%;
      padding: 1rem;
      background: linear-gradient(45deg, #ff2a2a, #ff6b6b);
      color: white;
      border: none;
      border-radius: 10px;
      font-weight: 600;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 0.5rem;
      margin-top: 1.5rem;
    }
  `;
  document.head.appendChild(style);
  
  // Close modal functionality
  const closeBtn = modal.querySelector('.modal-close');
  const overlay = modal.querySelector('.modal-overlay');
  
  const closeModal = () => {
    modal.style.animation = 'modalDisappear 0.3s ease forwards';
    setTimeout(() => {
      document.body.removeChild(modal);
      document.head.removeChild(style);
    }, 300);
  };
  
  closeBtn.addEventListener('click', closeModal);
  overlay.addEventListener('click', closeModal);
  
  // Add animation for modal disappearance
  const disappearStyle = document.createElement('style');
  disappearStyle.textContent = `
    @keyframes modalDisappear {
      from {
        opacity: 1;
        transform: scale(1);
      }
      to {
        opacity: 0;
        transform: scale(0.9);
      }
    }
  `;
  document.head.appendChild(disappearStyle);
  
  // Upgrade button functionality
  const upgradeBtn = modal.querySelector('.btn-upgrade-skill');
  upgradeBtn.addEventListener('click', () => {
    upgradeBtn.innerHTML = '<i data-feather="loader"></i> Upgrading...';
    feather.replace();
    
    setTimeout(() => {
      upgradeBtn.innerHTML = '<i data-feather="check"></i> Skill Upgraded!';
      upgradeBtn.style.background = 'linear-gradient(45deg, #00ff00, #00cc00)';
      feather.replace();
      
      // Update skill level visually
      const skillNode = document.querySelector(`[data-skill="${skillId}"]`);
      if (skillNode) {
        const levelSpan = skillNode.querySelector('.node-level');
        const currentLevel = parseInt(levelSpan.textContent.split('.')[1]);
        const newLevel = currentLevel + 1;
        levelSpan.textContent = `Lv. ${newLevel}`;
        
        // Update progress bar
        const progressBar = modal.querySelector('.level-fill');
        const progressText = modal.querySelector('.skill-level-display span');
        const newProgress = newLevel * 10;
        progressBar.style.width = `${newProgress}%`;
        progressText.textContent = `Progress: ${newProgress}%`;
      }
    }, 1500);
  });
}

// Quest filter functionality
const questFilters = document.querySelectorAll('.log-filter');
const questItems = document.querySelectorAll('.quest-item');

questFilters.forEach(filter => {
  filter.addEventListener('click', () => {
    questFilters.forEach(f => f.classList.remove('active'));
    filter.classList.add('active');
    
    const filterValue = filter.dataset.filter;
    
    questItems.forEach(item => {
      const isMain = item.classList.contains('main-quest');
      const isSide = item.classList.contains('side-quest');
      
      if (filterValue === 'all' || 
          (filterValue === 'main' && isMain) || 
          (filterValue === 'side' && isSide)) {
        item.style.display = 'flex';
        setTimeout(() => {
          item.style.opacity = '1';
          item.style.transform = 'translateX(0)';
        }, 10);
      } else {
        item.style.opacity = '0';
        item.style.transform = 'translateX(-20px)';
        setTimeout(() => {
          item.style.display = 'none';
        }, 300);
      }
    });
  });
});

// Quest item interaction
questItems.forEach(item => {
  const card = item.querySelector('.quest-card');
  const marker = item.querySelector('.marker-icon');
  
  card.addEventListener('mouseenter', () => {
    marker.style.transform = 'scale(1.2)';
    marker.style.boxShadow = '0 0 25px rgba(255, 42, 42, 0.8)';
  });
  
  card.addEventListener('mouseleave', () => {
    marker.style.transform = 'scale(1)';
    marker.style.boxShadow = '0 0 15px rgba(255, 42, 42, 0.5)';
  });
});

// Level up button functionality
const levelUpBtn = document.querySelector('.level-up-btn');
const skillPointsSpan = document.querySelector('.skill-points');
let skillPoints = 5;

levelUpBtn.addEventListener('click', () => {
  if (skillPoints > 0) {
    // Create particle effect
    createLevelUpParticles();
    
    // Deduct skill point
    skillPoints--;
    skillPointsSpan.textContent = `Available: ${skillPoints} points`;
    
    // Show notification
    showNotification('Skill point spent! You gained +100 XP');
    
    // Animate XP bar
    const xpCurrent = document.querySelector('.xp-current');
    const [current, total] = xpCurrent.textContent.split(' / ').map(x => parseInt(x.replace(/,/g, '')));
    const newXP = Math.min(current + 100, 10000);
    xpCurrent.textContent = `${newXP.toLocaleString()} / 10,000`;
    
    // Update XP bar
    const newWidth = (newXP / 10000) * 100;
    xpFill.style.width = `${newWidth}%`;
    
    // Check for level up
    if (newXP >= 10000) {
      setTimeout(() => {
        showLevelUpAnimation();
      }, 1000);
    }
    
    // Disable button if no points left
    if (skillPoints === 0) {
      levelUpBtn.disabled = true;
      levelUpBtn.style.opacity = '0.6';
      levelUpBtn.style.cursor = 'not-allowed';
    }
  }
});

function createLevelUpParticles() {
  const particleCount = 20;
  
  for (let i = 0; i < particleCount; i++) {
    const particle = document.createElement('div');
    particle.className = 'level-particle';
    particle.style.cssText = `
      position: absolute;
      width: ${Math.random() * 8 + 4}px;
      height: ${Math.random() * 8 + 4}px;
      background: linear-gradient(45deg, #ff2a2a, #ff6b6b);
      border-radius: 50%;
      pointer-events: none;
      z-index: 1000;
      top: 50%;
      left: 50%;
      opacity: 0;
    `;
    
    document.body.appendChild(particle);
    
    // Animate particle
    const angle = Math.random() * Math.PI * 2;
    const speed = Math.random() * 200 + 100;
    const duration = Math.random() * 1 + 0.5;
    
    particle.animate([
      { 
        opacity: 1,
        transform: 'translate(-50%, -50%) scale(1)'
      },
      {
        opacity: 0,
        transform: `translate(${Math.cos(angle) * speed}px, ${Math.sin(angle) * speed}px) scale(0)`
      }
    ], {
      duration: duration * 1000,
      easing: 'ease-out'
    }).onfinish = () => {
      particle.remove();
    };
  }
}

function showNotification(message) {
  const notification = document.createElement('div');
  notification.className = 'system-notification';
  notification.textContent = message;
  notification.style.cssText = `
    position: fixed;
    top: 100px;
    right: 20px;
    background: linear-gradient(45deg, #ff2a2a, #ff6b6b);
    color: white;
    padding: 1rem 1.5rem;
    border-radius: 10px;
    font-weight: 600;
    z-index: 10000;
    animation: slideInRight 0.3s ease, slideOutRight 0.3s ease 2s forwards;
  `;
  
  document.body.appendChild(notification);
  
  setTimeout(() => {
    notification.remove();
  }, 2300);
}

function showLevelUpAnimation() {
  const levelUp = document.createElement('div');
  levelUp.className = 'level-up-animation';
  levelUp.innerHTML = `
    <div class="level-up-content">
      <i data-feather="award"></i>
      <h2>LEVEL UP!</h2>
      <p>You've reached Level 16!</p>
      <div class="level-rewards">
        <span>+5 Skill Points</span>
        <span>New Abilities Unlocked</span>
      </div>
    </div>
  `;
  
  document.body.appendChild(levelUp);
  feather.replace();
  
  // Add CSS for level up animation
  const style = document.createElement('style');
  style.textContent = `
    .level-up-animation {
      position: fixed;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      background: rgba(0, 0, 0, 0.9);
      display: flex;
      align-items: center;
      justify-content: center;
      z-index: 10001;
      animation: fadeIn 0.5s ease;
    }
    
    .level-up-content {
      text-align: center;
      background: rgba(26, 0, 0, 0.95);
      border: 3px solid rgba(255, 42, 42, 0.5);
      border-radius: 20px;
      padding: 3rem;
      animation: pulseGlow 1s infinite;
    }
    
    .level-up-content i {
      width: 80px;
      height: 80px;
      color: #ffd700;
      margin-bottom: 1rem;
    }
    
    .level-up-content h2 {
      font-size: 3rem;
      background: linear-gradient(45deg, #ffd700, #ffaa00);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      margin-bottom: 1rem;
    }
    
    .level-rewards {
      margin-top: 1.5rem;
      display: flex;
      flex-direction: column;
      gap: 0.5rem;
    }
    
    @keyframes pulseGlow {
      0%, 100% {
        box-shadow: 0 0 50px rgba(255, 42, 42, 0.3);
      }
      50% {
        box-shadow: 0 0 100px rgba(255, 42, 42, 0.6);
      }
    }
    
    @keyframes slideInRight {
      from {
        transform: translateX(100%);
        opacity: 0;
      }
      to {
        transform: translateX(0);
        opacity: 1;
      }
    }
    
    @keyframes slideOutRight {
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
  document.head.appendChild(style);
  
  // Auto close after 3 seconds
  setTimeout(() => {
    levelUp.style.animation = 'fadeOut 0.5s ease forwards';
    setTimeout(() => {
      document.body.removeChild(levelUp);
      document.head.removeChild(style);
      
      // Reset XP bar
      xpFill.style.width = '0%';
      setTimeout(() => {
        xpFill.style.width = '0%';
        xpCurrent.textContent = '0 / 10,000';
        
        // Reset skill points
        skillPoints = 5;
        skillPointsSpan.textContent = `Available: ${skillPoints} points`;
        
        // Re-enable button
        levelUpBtn.disabled = false;
        levelUpBtn.style.opacity = '1';
        levelUpBtn.style.cursor = 'pointer';
      }, 500);
    }, 500);
  }, 3000);
}

// Scroll trigger for experience section
const experienceSection = document.querySelector('.experience-system');
const experienceObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      // Start animations
      animateExperienceStats();
      
      // Animate XP bar
      setTimeout(() => {
        if (xpFill) {
          xpFill.style.width = '87.5%';
        }
      }, 500);
      
      // Animate quest items sequentially
      questItems.forEach((item, index) => {
        setTimeout(() => {
          item.style.animationDelay = `${index * 0.2}s`;
          item.style.animation = 'fadeInUp 0.5s ease forwards';
        }, 200);
      });
      
      experienceObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.2 });

if (experienceSection) {
  experienceObserver.observe(experienceSection);
}
// ===== PROJECTS INTERACTIVE EFFECTS =====

// Project card flip functionality
const projectCards = document.querySelectorAll('.project-card');

projectCards.forEach(card => {
  // Mouse enter delay for smoother effect
  let flipTimeout;
  
  card.addEventListener('mouseenter', () => {
    flipTimeout = setTimeout(() => {
      if (!card.classList.contains('flipped')) {
        card.querySelector('.card-wrapper').style.transform = 'rotateY(180deg)';
      }
    }, 300);
  });
  
  card.addEventListener('mouseleave', () => {
    clearTimeout(flipTimeout);
    setTimeout(() => {
      if (!card.classList.contains('flipped')) {
        card.querySelector('.card-wrapper').style.transform = 'rotateY(0deg)';
      }
    }, 200);
  });
  
  // Click to keep flipped
  card.addEventListener('click', (e) => {
    if (!e.target.closest('.action-btn')) {
      card.classList.toggle('flipped');
      const wrapper = card.querySelector('.card-wrapper');
      if (card.classList.contains('flipped')) {
        wrapper.style.transform = 'rotateY(180deg)';
      } else {
        wrapper.style.transform = 'rotateY(0deg)';
      }
    }
  });
});

// Filter functionality
const filterButtons = document.querySelectorAll('.filter-btn');

filterButtons.forEach(button => {
  button.addEventListener('click', () => {
    // Remove active class from all buttons
    filterButtons.forEach(btn => btn.classList.remove('active'));
    // Add active class to clicked button
    button.classList.add('active');
    
    const filterValue = button.dataset.filter;
    
    // Filter project cards
    projectCards.forEach(card => {
      const categories = card.dataset.category;
      
      if (filterValue === 'all' || categories.includes(filterValue)) {
        card.style.display = 'block';
        setTimeout(() => {
          card.style.opacity = '1';
          card.style.transform = 'scale(1)';
        }, 10);
      } else {
        card.style.opacity = '0';
        card.style.transform = 'scale(0.8)';
        setTimeout(() => {
          card.style.display = 'none';
        }, 300);
      }
    });
  });
});

// Sort functionality
const sortSelect = document.querySelector('.sort-select');

sortSelect.addEventListener('change', () => {
  const sortValue = sortSelect.value;
  const grid = document.querySelector('.projects-grid');
  const cards = Array.from(projectCards);
  
  // Sort cards based on selected value
  cards.sort((a, b) => {
    if (sortValue === 'date') {
      return parseInt(b.dataset.date) - parseInt(a.dataset.date);
    } else if (sortValue === 'complexity') {
      return parseInt(b.dataset.complexity) - parseInt(a.dataset.complexity);
    } else if (sortValue === 'popular') {
      // For demo purposes, use complexity as popularity
      return parseInt(b.dataset.complexity) - parseInt(a.dataset.complexity);
    }
    return 0;
  });
  
  // Reorder cards in grid
  cards.forEach(card => {
    grid.appendChild(card);
  });
  
  // Add animation effect
  cards.forEach((card, index) => {
    card.style.animationDelay = `${index * 0.1}s`;
    card.style.animation = 'cardAppear 0.5s ease forwards';
  });
});

// Project modal
const projectModal = document.getElementById('projectModal');
const modalClose = document.querySelector('.modal-close');
const viewDetailsButtons = document.querySelectorAll('.view-details');

// Project data for modal
const projectsData = {
  "E-Commerce Platform": {
    title: "E-Commerce Platform",
    category: ["Web Development", "Business"],
    year: "2024",
    duration: "3 Months",
    description: "A complete e-commerce solution built with modern technologies featuring user authentication, product management, shopping cart, payment processing, and admin dashboard.",
    fullDescription: "This comprehensive e-commerce platform was developed to provide a seamless online shopping experience. The platform includes advanced features like real-time inventory management, secure payment processing with Stripe, user reviews and ratings, wishlist functionality, and a powerful admin dashboard for managing products, orders, and customers.",
    technologies: ["React", "Node.js", "Express", "MongoDB", "Redux", "Stripe API", "JWT"],
    features: [
      "User authentication & authorization",
      "Product catalog with advanced filtering",
      "Shopping cart & checkout process",
      "Secure payment processing",
      "Order tracking system",
      "Admin dashboard",
      "Email notifications"
    ],
    results: [
      "Increased client sales by 45%",
      "Improved conversion rate by 30%",
      "Reduced cart abandonment by 25%",
      "Enhanced user engagement by 40%"
    ],
    challenges: [
      "Implementing real-time inventory updates",
      "Ensuring payment security",
      "Optimizing performance for large product catalogs"
    ],
    links: {
      demo: "https://demo-ecommerce.example.com",
      github: "https://github.com/username/ecommerce-platform",
      caseStudy: "#"
    }
  },
  "Business Analytics Dashboard": {
    title: "Business Analytics Dashboard",
    category: ["Business Intelligence", "Data Visualization"],
    year: "2023",
    duration: "4 Months",
    description: "Real-time business analytics platform providing actionable insights through data visualization and predictive analytics.",
    fullDescription: "This analytics dashboard was designed to help businesses make data-driven decisions. The platform aggregates data from multiple sources, provides real-time visualizations, and uses machine learning algorithms to generate predictive insights and recommendations.",
    technologies: ["React", "D3.js", "Python", "Flask", "PostgreSQL", "TensorFlow", "Docker"],
    features: [
      "Real-time data visualization",
      "Custom reporting and dashboards",
      "Predictive analytics",
      "Data export functionality",
      "Team collaboration features",
      "Mobile-responsive design"
    ],
    results: [
      "Improved decision-making efficiency by 60%",
      "Reduced reporting time by 70%",
      "Increased data accuracy by 40%",
      "Enhanced team collaboration by 50%"
    ],
    challenges: [
      "Handling large datasets efficiently",
      "Implementing real-time data updates",
      "Creating intuitive data visualizations"
    ],
    links: {
      demo: "https://analytics-demo.example.com",
      github: "https://github.com/username/analytics-dashboard",
      caseStudy: "#"
    }
  }
};

// Open modal with project details
viewDetailsButtons.forEach(button => {
  button.addEventListener('click', (e) => {
    e.stopPropagation();
    const card = button.closest('.project-card');
    const title = card.querySelector('.project-title').textContent;
    
    openProjectModal(title);
  });
});

function openProjectModal(projectTitle) {
  const project = projectsData[projectTitle];
  
  if (!project) {
    project = {
      title: projectTitle,
      category: ["Web Development"],
      year: "2024",
      duration: "3 Months",
      description: "Project details coming soon...",
      fullDescription: "Detailed information about this project is being prepared.",
      technologies: ["React", "Node.js", "JavaScript"],
      features: ["Feature 1", "Feature 2", "Feature 3"],
      results: ["Result 1", "Result 2"],
      challenges: ["Challenge 1", "Challenge 2"],
      links: {
        demo: "#",
        github: "#",
        caseStudy: "#"
      }
    };
  }
  
  const modalBody = document.querySelector('.modal-body');
  modalBody.innerHTML = `
    <div class="modal-project-details">
      <div class="modal-header">
        <h2 class="modal-project-title">${project.title}</h2>
        <div class="modal-project-meta">
          <span class="meta-badge">${project.year}</span>
          <span class="meta-badge">${project.duration}</span>
          ${project.category.map(cat => `<span class="meta-badge">${cat}</span>`).join('')}
        </div>
      </div>
      
      <div class="modal-section">
        <h3 class="section-title">Overview</h3>
        <p class="section-content">${project.fullDescription}</p>
      </div>
      
      <div class="modal-grid">
        <div class="modal-section">
          <h3 class="section-title">Technologies</h3>
          <div class="tech-stack">
            ${project.technologies.map(tech => `<span class="tech-item">${tech}</span>`).join('')}
          </div>
        </div>
        
        <div class="modal-section">
          <h3 class="section-title">Key Results</h3>
          <div class="results-list">
            ${project.results.map(result => `
              <div class="result-item">
                <i data-feather="check-circle"></i>
                <span>${result}</span>
              </div>
            `).join('')}
          </div>
        </div>
      </div>
      
      <div class="modal-section">
        <h3 class="section-title">Features</h3>
        <div class="features-grid">
          ${project.features.map(feature => `
            <div class="feature-item">
              <i data-feather="check"></i>
              <span>${feature}</span>
            </div>
          `).join('')}
        </div>
      </div>
      
      ${project.challenges ? `
      <div class="modal-section">
        <h3 class="section-title">Challenges & Solutions</h3>
        <div class="challenges-list">
          ${project.challenges.map(challenge => `
            <div class="challenge-item">
              <i data-feather="alert-triangle"></i>
              <span>${challenge}</span>
            </div>
          `).join('')}
        </div>
      </div>
      ` : ''}
      
      <div class="modal-section">
        <h3 class="section-title">Project Links</h3>
        <div class="project-links">
          <a href="${project.links.demo}" class="project-link demo-link" target="_blank">
            <i data-feather="eye"></i>
            <span>Live Demo</span>
          </a>
          <a href="${project.links.github}" class="project-link github-link" target="_blank">
            <i data-feather="github"></i>
            <span>View Code</span>
          </a>
          <a href="${project.links.caseStudy}" class="project-link case-link">
            <i data-feather="file-text"></i>
            <span>Case Study</span>
          </a>
        </div>
      </div>
    </div>
  `;
  
  projectModal.classList.add('active');
  document.body.style.overflow = 'hidden';
  feather.replace();
}

// Close modal
modalClose.addEventListener('click', () => {
  projectModal.classList.remove('active');
  document.body.style.overflow = '';
});

projectModal.addEventListener('click', (e) => {
  if (e.target === projectModal || e.target.classList.contains('modal-overlay')) {
    projectModal.classList.remove('active');
    document.body.style.overflow = '';
  }
});

// Load more functionality
const loadMoreBtn = document.querySelector('.load-more-btn');
let loadedProjects = 6;

loadMoreBtn.addEventListener('click', () => {
  // Simulate loading more projects
  loadMoreBtn.innerHTML = `
    <i data-feather="loader" class="loading"></i>
    Loading...
  `;
  feather.replace();
  
  setTimeout(() => {
    loadedProjects += 3;
    const remaining = 12 - loadedProjects;
    
    loadMoreBtn.innerHTML = `
      <i data-feather="plus-circle"></i>
      Load Additional Projects
      <span class="load-count">(${remaining} more available)</span>
    `;
    
    if (remaining <= 0) {
      loadMoreBtn.style.display = 'none';
    }
    
    feather.replace();
    
    // Add animation to newly loaded projects
    projectCards.forEach((card, index) => {
      if (index >= loadedProjects - 3 && index < loadedProjects) {
        card.style.animation = 'cardAppear 0.5s ease forwards';
      }
    });
  }, 1500);
});

// Animated stats counter
const statNumbers = document.querySelectorAll('.header-stats .stat-number');

const animateProjectStats = () => {
  statNumbers.forEach(stat => {
    const target = parseInt(stat.dataset.count);
    let current = 0;
    const increment = target / 50;
    const timer = setInterval(() => {
      current += increment;
      if (current >= target) {
        stat.textContent = target;
        clearInterval(timer);
      } else {
        stat.textContent = Math.floor(current);
      }
    }, 30);
  });
};

// Scroll trigger for projects
const projectsSection = document.querySelector('.projects-showcase');
const projectsObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      animateProjectStats();
      
      // Animate project cards sequentially
      projectCards.forEach((card, index) => {
        setTimeout(() => {
          card.style.animationDelay = `${index * 0.1}s`;
          card.style.animation = 'fadeInUp 0.5s ease forwards';
        }, 100);
      });
      
      projectsObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.2 });

if (projectsSection) {
  projectsObserver.observe(projectsSection);
}

// Keyboard navigation for modal
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && projectModal.classList.contains('active')) {
    projectModal.classList.remove('active');
    document.body.style.overflow = '';
  }
});

// ===== CONTACT SECTION INTERACTIVITY =====

// Copy to clipboard functionality
const copyButtons = document.querySelectorAll('.copy-button');

copyButtons.forEach(button => {
  button.addEventListener('click', async () => {
    const text = button.getAttribute('data-text');
    
    try {
      await navigator.clipboard.writeText(text);
      
      // Visual feedback
      const originalHTML = button.innerHTML;
      button.innerHTML = '<i data-feather="check"></i>';
      button.style.background = 'rgba(0, 255, 0, 0.2)';
      button.style.borderColor = 'rgba(0, 255, 0, 0.3)';
      button.style.color = '#00ff00';
      
      // Show notification
      showNotification('Copied to clipboard!', 'success');
      
      setTimeout(() => {
        button.innerHTML = originalHTML;
        button.style.background = '';
        button.style.borderColor = '';
        button.style.color = '';
        feather.replace();
      }, 2000);
      
    } catch (err) {
      showNotification('Failed to copy!', 'error');
      console.error('Failed to copy:', err);
    }
  });
});

// Quick message functionality
const quickMessage = document.querySelector('.quick-message');
const quickSend = document.querySelector('.quick-send');

if (quickSend && quickMessage) {
  quickSend.addEventListener('click', () => {
    const message = quickMessage.value.trim();
    
    if (!message) {
      showNotification('Please enter a message first!', 'warning');
      quickMessage.focus();
      return;
    }
    
    // Disable button and show loading
    quickSend.disabled = true;
    const originalHTML = quickSend.innerHTML;
    quickSend.innerHTML = '<i data-feather="loader"></i>';
    
    // Simulate sending
    setTimeout(() => {
      // Show success
      quickSend.innerHTML = '<i data-feather="check"></i>';
      quickSend.style.background = 'linear-gradient(135deg, #00ff00, #00cc00)';
      
      // Show notification
      showNotification('Quick message sent! I\'ll respond soon.', 'success');
      
      // Reset after delay
      setTimeout(() => {
        quickMessage.value = '';
        quickSend.innerHTML = originalHTML;
        quickSend.style.background = '';
        quickSend.disabled = false;
        feather.replace();
      }, 2000);
      
    }, 1500);
  });
  
  // Enter key support
  quickMessage.addEventListener('keypress', (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      quickSend.click();
    }
  });
}

// Character counter for message textarea
const messageTextarea = document.getElementById('message');
const charCounter = document.querySelector('.char-counter .current-chars');

if (messageTextarea && charCounter) {
  messageTextarea.addEventListener('input', () => {
    const length = messageTextarea.value.length;
    charCounter.textContent = length;
    
    if (length > 500) {
      messageTextarea.value = messageTextarea.value.substring(0, 500);
      charCounter.textContent = 500;
      showNotification('Maximum 500 characters allowed', 'warning');
    }
    
    // Change color based on length
    if (length > 400) {
      charCounter.style.color = '#ff2a2a';
    } else if (length > 300) {
      charCounter.style.color = '#ffd700';
    } else {
      charCounter.style.color = '#ff2a2a';
    }
  });
}

// Contact form submission
const contactForm = document.getElementById('contactForm');
const submitButton = contactForm?.querySelector('.submit-button');
const submitLoader = contactForm?.querySelector('.submit-loader');

if (contactForm && submitButton) {
  contactForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    // Get form data
    const formData = new FormData(contactForm);
    const data = Object.fromEntries(formData);
    
    // Validate
    if (!data.name || !data.email || !data.subject || !data.message) {
      showNotification('Please fill in all required fields!', 'warning');
      return;
    }
    
    // Show loading state
    submitButton.disabled = true;
    const originalText = submitButton.innerHTML;
    submitButton.innerHTML = 'Sending...';
    submitLoader.style.display = 'block';
    
    try {
      // Simulate API call (replace with real API call)
      setTimeout(() => {
        // Success
        submitButton.innerHTML = '<i data-feather="check"></i> Message Sent!';
        submitButton.style.background = 'linear-gradient(135deg, #00ff00, #00cc00)';
        
        // Show success notification
        showNotification('Message sent successfully! I\'ll get back to you soon.', 'success');
        
        // Reset form after delay
        setTimeout(() => {
          contactForm.reset();
          charCounter.textContent = '0';
          charCounter.style.color = '#ff2a2a';
          submitButton.innerHTML = originalText;
          submitButton.style.background = '';
          submitButton.disabled = false;
          submitLoader.style.display = 'none';
          feather.replace();
        }, 3000);
        
      }, 2000);
      
    } catch (error) {
      // Error handling
      submitButton.innerHTML = '<i data-feather="x"></i> Error!';
      submitButton.style.background = 'linear-gradient(135deg, #ff2a2a, #cc0000)';
      submitLoader.style.display = 'none';
      
      showNotification('Failed to send message. Please try again.', 'error');
      
      setTimeout(() => {
        submitButton.innerHTML = originalText;
        submitButton.style.background = '';
        submitButton.disabled = false;
        feather.replace();
      }, 3000);
    }
  });
}

// Email and Telegram buttons
const emailButton = document.querySelector('.email-button');
const telegramButton = document.querySelector('.telegram-button');

if (emailButton) {
  emailButton.addEventListener('click', () => {
    const email = emailButton.getAttribute('data-email');
    window.location.href = `mailto:${email}`;
    showNotification('Opening email client...', 'info');
  });
}

if (telegramButton) {
  telegramButton.addEventListener('click', () => {
    const username = telegramButton.getAttribute('data-username');
    window.open(`https://t.me/${username.replace('@', '')}`, '_blank');
    showNotification('Opening Telegram...', 'info');
  });
}

// Notification system
function showNotification(message, type = 'info') {
  // Remove existing notifications
  const existingNotifications = document.querySelectorAll('.notification');
  existingNotifications.forEach(notification => {
    notification.remove();
  });
  
  // Create notification
  const notification = document.createElement('div');
  notification.className = `notification ${type}`;
  notification.innerHTML = `
    <div class="notification-content">
      <i data-feather="${type === 'success' ? 'check-circle' : 
                        type === 'error' ? 'x-circle' : 
                        type === 'warning' ? 'alert-circle' : 'info'}"></i>
      <span>${message}</span>
    </div>
  `;
  
  // Add styles
  const style = document.createElement('style');
  style.textContent = `
    .notification {
      position: fixed;
      top: 100px;
      right: 20px;
      background: ${type === 'success' ? 'linear-gradient(135deg, #00ff00, #00cc00)' : 
                  type === 'error' ? 'linear-gradient(135deg, #ff2a2a, #cc0000)' :
                  type === 'warning' ? 'linear-gradient(135deg, #ffd700, #ffaa00)' :
                  'linear-gradient(135deg, #00bfff, #0088cc)'};
      color: white;
      padding: 1rem 1.5rem;
      border-radius: 10px;
      box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
      z-index: 10000;
      animation: slideInRight 0.3s ease, slideOutRight 0.3s ease 3s forwards;
      max-width: 350px;
    }
    
    .notification-content {
      display: flex;
      align-items: center;
      gap: 0.8rem;
      font-weight: 600;
    }
    
    .notification i {
      width: 20px;
      height: 20px;
    }
    
    @keyframes slideInRight {
      from {
        transform: translateX(100%);
        opacity: 0;
      }
      to {
        transform: translateX(0);
        opacity: 1;
      }
    }
    
    @keyframes slideOutRight {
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
  
  document.head.appendChild(style);
  document.body.appendChild(notification);
  
  // Replace feather icons
  feather.replace();
  
  // Auto remove after animation
  setTimeout(() => {
    notification.remove();
    document.head.removeChild(style);
  }, 3300);
}

// Form input focus effects
const formInputs = document.querySelectorAll('.contact-form input, .contact-form select, .contact-form textarea');

formInputs.forEach(input => {
  const container = input.closest('.input-with-icon');
  
  input.addEventListener('focus', () => {
    container.style.transform = 'translateY(-2px)';
    container.querySelector('i').style.color = '#ff6b6b';
  });
  
  input.addEventListener('blur', () => {
    container.style.transform = '';
    container.querySelector('i').style.color = '#ff2a2a';
  });
});

// Social card hover effects
const socialCards = document.querySelectorAll('.social-card');

socialCards.forEach(card => {
  card.addEventListener('mouseenter', () => {
    const icon = card.querySelector('.social-icon');
    icon.style.transform = 'scale(1.1) rotate(5deg)';
  });
  
  card.addEventListener('mouseleave', () => {
    const icon = card.querySelector('.social-icon');
    icon.style.transform = '';
  });
});

// Scroll animation for contact section
const contactSection = document.querySelector('.contact-section');
const contactObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      // Animate contact info items
      const infoItems = document.querySelectorAll('.info-item');
      infoItems.forEach((item, index) => {
        setTimeout(() => {
          item.style.animation = `fadeInUp 0.5s ease ${index * 0.2}s forwards`;
        }, 100);
      });
      
      // Animate social cards
      const socialCards = document.querySelectorAll('.social-card');
      socialCards.forEach((card, index) => {
        setTimeout(() => {
          card.style.animation = `fadeInUp 0.5s ease ${index * 0.3}s forwards`;
        }, 500);
      });
      
      contactObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.2 });

if (contactSection) {
  contactObserver.observe(contactSection);
}