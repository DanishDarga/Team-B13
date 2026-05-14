// Feature 1: Hero
fetch('/api/profile')
  .then(r => r.json())
  .then(data => {
    document.getElementById('avatar').src = data.avatar;
    document.getElementById('hero-name').textContent = data.name;
    document.getElementById('hero-title').textContent = data.title;
    document.getElementById('hero-tagline').textContent = data.tagline;
  });

// Feature 2: About
fetch('/api/about')
  .then(r => r.json())
  .then(data => {
    document.getElementById('about-bio').textContent = data.bio;
    document.getElementById('about-location').textContent = '📍 ' + data.location;
    document.getElementById('about-github').href = data.github;
    document.getElementById('about-linkedin').href = data.linkedin;
  });

// Feature 3: Skills
fetch('/api/skills')
  .then(r => r.json())
  .then(skills => {
    const container = document.getElementById('skills-list');
    container.innerHTML = skills.map(s => `
      <div class="skill-item">
        <label><span>${s.name}</span><span>${s.level}%</span></label>
        <div class="skill-bar"><div class="skill-fill" style="width:${s.level}%"></div></div>
      </div>
    `).join('');
  });

// Feature 4: Projects
fetch('/api/projects')
  .then(r => r.json())
  .then(projects => {
    document.getElementById('projects-grid').innerHTML = projects.map(p => `
      <div class="project-card">
        <h3>${p.title}</h3>
        <p>${p.description}</p>
        <div class="tech-tags">${p.tech.map(t => `<span class="tech-tag">${t}</span>`).join('')}</div>
        <div class="project-links">
          <a href="${p.github}" target="_blank">⭐ GitHub</a>
          <a href="${p.live}" target="_blank">🚀 Live Demo</a>
        </div>
      </div>
    `).join('');
  });

// Feature 5: Contact Form
document.getElementById('contact-form').addEventListener('submit', async (e) => {
  e.preventDefault();
  const status = document.getElementById('form-status');
  const body = {
    name: document.getElementById('c-name').value,
    email: document.getElementById('c-email').value,
    message: document.getElementById('c-message').value
  };
  try {
    const res = await fetch('/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body)
    });
    const data = await res.json();
    status.textContent = data.message || data.error;
    if (res.ok) e.target.reset();
  } catch {
    status.textContent = 'Something went wrong. Please try again.';
  }
});
