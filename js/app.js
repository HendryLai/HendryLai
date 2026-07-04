    const themeBtn = document.getElementById('theme-btn');
    const themeSun = document.getElementById('theme-sun');
    const themeMoon = document.getElementById('theme-moon');
    const themeText = document.getElementById('theme-text');
    const body = document.body;

    // Load saved theme or default to dark
    const savedTheme = localStorage.getItem('theme') || 'dark';
    setTheme(savedTheme);

    themeBtn.addEventListener('click', () => {
      const currentTheme = body.getAttribute('data-theme');
      const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
      setTheme(newTheme);
    });

    function setTheme(theme) {
      body.setAttribute('data-theme', theme);
      localStorage.setItem('theme', theme);

      if (theme === 'dark') {
        themeSun.style.display = 'block';
        themeMoon.style.display = 'none';
        themeText.textContent = '切換淺色';
      } else {
        themeSun.style.display = 'none';
        themeMoon.style.display = 'block';
        themeText.textContent = '切換深色';
      }
    }

    // --- Interactive Accordions for Projects ---
    const projectHeaders = document.querySelectorAll('.project-header');
    const toggleAllBtn = document.getElementById('toggle-all-projects-btn');
    let allExpanded = false;

    // Toggle single accordion item
    projectHeaders.forEach(header => {
      header.addEventListener('click', () => {
        const item = header.parentElement;
        item.classList.toggle('active');
      });
    });

    // Expand / Collapse all accordion items
    toggleAllBtn.addEventListener('click', () => {
      const items = document.querySelectorAll('.project-accordion-item');
      allExpanded = !allExpanded;

      items.forEach(item => {
        if (allExpanded) {
          item.classList.add('active');
        } else {
          item.classList.remove('active');
        }
      });

      toggleAllBtn.textContent = allExpanded ? '全部收合' : '全部展開';
    });

    // Default: expand the first project to invite interaction
    document.querySelector('.project-accordion-item').classList.add('active');
