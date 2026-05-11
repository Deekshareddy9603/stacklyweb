const aboutContent = document.querySelector(".about-right");

const observer = new IntersectionObserver((entries, obs) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("active");
      obs.unobserve(entry.target);
    }
  });
}, {
  threshold: 0.3
});

if (aboutContent) {
  observer.observe(aboutContent);
}

// ================= STATS COUNTER =================

const statsSection = document.querySelector(".stats");
const counters = document.querySelectorAll(".counter");

if (statsSection && counters.length > 0) {

  let started = false;

  const statsObserver = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {

      if (entry.isIntersecting && !started) {

        counters.forEach(counter => {
          const target = +counter.getAttribute("data-target");
          let count = 0;

          const duration = 1200; // total animation time
          const step = target / (duration / 16);

          const update = () => {
            count += step;

            if (count < target) {
              counter.innerText = Math.floor(count);
              requestAnimationFrame(update);
            } else {
              counter.innerText = target;
            }
          };

          update();
        });

        statsSection.classList.add("active");

        started = true;
        obs.unobserve(entry.target);
      }

    });
  }, { threshold: 0.3 });

  statsObserver.observe(statsSection);
}


const processLine = document.querySelector(".process-line");
const processSteps = document.querySelectorAll(".process-step");

const processObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {

      // Animate line
      processLine.classList.add("active");

      // Animate steps one by one
      processSteps.forEach((step, index) => {
        setTimeout(() => {
          step.classList.add("show");
        }, index * 250);
      });

    }
  });
}, { threshold: 0.3 });

if (processLine) {
  processObserver.observe(processLine);
}

window.addEventListener("load", () => {
  const loader = document.getElementById("pageLoader");

  if (!loader) return;

  setTimeout(() => {
    loader.classList.add("hide");
  }, 1800);
});

const menuBtn = document.querySelector(".menu-btn");
const navLinks = document.querySelector(".nav-links");

menuBtn.addEventListener("click", () => {
  navLinks.classList.toggle("active");
});

document.addEventListener("click", (e) => {
  const isClickInside =
    navLinks.contains(e.target) || menuBtn.contains(e.target);

  if (!isClickInside) {
    navLinks.classList.remove("active");
  }
});

const navItems = document.querySelectorAll(".nav-item");

navItems.forEach(item => {

  item.addEventListener("mouseenter", () => {

    const targetId = item.getAttribute("data-section");

    const targetSection = document.getElementById(targetId);

    if (!targetSection) return;

    slowScroll(targetSection.offsetTop - 80, 1200);

  });

});


function slowScroll(target, duration) {

  const start = window.pageYOffset;

  const distance = target - start;

  let startTime = null;

  function animation(currentTime) {

    if (!startTime) startTime = currentTime;

    const timeElapsed = currentTime - startTime;

    const progress = Math.min(timeElapsed / duration, 1);

    window.scrollTo(0, start + distance * easeInOutQuad(progress));

    if (timeElapsed < duration) {
      requestAnimationFrame(animation);
    }
  }

  function easeInOutQuad(t) {
    return t < 0.5
      ? 2 * t * t
      : 1 - Math.pow(-2 * t + 2, 2) / 2;
  }

  requestAnimationFrame(animation);
}


document.querySelectorAll('.nav-item').forEach(link => {
  link.addEventListener('click', function(e) {
    // Check if the hamburger menu is currently visible (Mobile mode)
    const isMobile = window.innerWidth <= 768; 
    const sectionId = this.getAttribute('data-section');

    if (isMobile && sectionId === 'about') {
      // 1. Prevent it from going to 404.html
      e.preventDefault();

      // 2. Find the #about section and scroll to it
      const targetSection = document.getElementById('about');
      if (targetSection) {
        targetSection.scrollIntoView({ behavior: 'smooth' });
      }

      // 3. Optional: Close the hamburger menu after clicking
      document.querySelector('.nav-links').classList.remove('active');
    }
    // If it's Desktop (isMobile = false), it ignores this and goes to 404.html as usual
  });

  // Target all nav links and the action buttons
const mobileTriggers = document.querySelectorAll('.nav-item, .nav-links .btn');

mobileTriggers.forEach(trigger => {
  trigger.addEventListener('click', function(e) {
    // Check if we are in mobile view
    const isMobile = window.innerWidth <= 768; 

    if (isMobile) {
      // Get the section name from the data-section attribute
      const sectionId = this.getAttribute('data-section');

      // If a section exists for this link/button, scroll to it
      if (sectionId) {
        const targetSection = document.getElementById(sectionId);
        
        if (targetSection) {
          e.preventDefault(); // Stop the 404 redirect
          targetSection.scrollIntoView({ behavior: 'smooth' });

          // Close the hamburger menu (assuming you use 'active' class)
          document.querySelector('.nav-links').classList.remove('active');
        }
      }
    }
  });
});

// Target nav items and buttons
const actions = document.querySelectorAll('.nav-item, .nav-links .btn');

actions.forEach(item => {
  item.addEventListener('click', function(e) {
    const isMobile = window.innerWidth <= 768;
    const targetId = this.getAttribute('data-section');

    if (isMobile && targetId) {
      const targetElement = document.getElementById(targetId);

      if (targetElement) {
        // This stops both the href and any remaining onclick events
        e.preventDefault();
        e.stopPropagation();

        targetElement.scrollIntoView({ behavior: 'smooth' });

        // Close the mobile menu
        const navContainer = document.querySelector('.nav-links');
        if (navContainer) {
          navContainer.classList.remove('active');
        }
      }
    }
  });
});

// Target all nav items AND any button with a data-section attribute anywhere on the page
const allClickableItems = document.querySelectorAll('.nav-item, [data-section]');

allClickableItems.forEach(item => {
  item.addEventListener('click', function(e) {
    const isMobile = window.innerWidth <= 768;
    const targetId = this.getAttribute('data-section');

    // Only run this logic if we are on mobile AND a target ID exists
    if (isMobile && targetId) {
      const targetElement = document.getElementById(targetId);

      if (targetElement) {
        e.preventDefault(); // Stop the 404 redirect
        e.stopPropagation(); // Stop other events from firing

        // Smooth scroll to the section
        targetElement.scrollIntoView({ 
          behavior: 'smooth',
          block: 'start' 
        });

        // Target any button that has a 'data-section' attribute
document.querySelectorAll('button[data-section]').forEach(button => {
  button.addEventListener('click', function(e) {
    // 1. Stop any other actions
    e.preventDefault();

    // 2. Get the target section ID (e.g., 'footer' or 'about')
    const targetId = this.getAttribute('data-section');
    const targetElement = document.getElementById(targetId);

    // 3. Scroll to it
    if (targetElement) {
      targetElement.scrollIntoView({ behavior: 'smooth' });
    }

    // 4. Close mobile menu if it's open
    const navLinks = document.querySelector('.nav-links');
    if (navLinks) {
      navLinks.classList.remove('active');
    }
  });
});

        // Close the mobile menu if it was open
        const navLinks = document.querySelector('.nav-links');
        if (navLinks) {
          navLinks.classList.remove('active');
        }
      }
    }
  });
});

document.addEventListener('click', function (e) {
  // 1. Check if the clicked element (or its parent) has a 'data-section'
  const target = e.target.closest('[data-section]');
  
  if (target) {
    const sectionId = target.getAttribute('data-section');
    const sectionElement = document.getElementById(sectionId);

    if (sectionElement) {
      // STOP EVERYTHING ELSE (The 404 redirect)
      e.preventDefault();
      e.stopImmediatePropagation();

      // Perform the scroll
      sectionElement.scrollIntoView({ behavior: 'smooth' });

      // Close mobile menu
      const navLinks = document.querySelector('.nav-links');
      if (navLinks) {
        navLinks.classList.remove('active');
      }
      
      console.log("Redirect blocked. Scrolling to:", sectionId);
    }
  }
}, true); // The 'true' here is key—it catches the click before anything else

const modal = document.getElementById('authModal');
const modalTitle = document.getElementById('modalTitle');
const modalSubmitBtn = document.getElementById('modalSubmitBtn');
const modalDesc = document.getElementById('modalDesc');

  });






