const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.static(path.join(__dirname, '../public')));
app.use(express.json());

// Feature 1: Hero - Get profile info
app.get('/api/profile', (req, res) => {
  res.json({
    name: 'Alex Johnson',
    title: 'Full Stack Developer',
    tagline: 'Building scalable web solutions with modern technologies',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Alex'
  });
});

// Feature 2: About - Get about info
app.get('/api/about', (req, res) => {
  res.json({
    bio: 'Passionate developer with 5+ years of experience in building web applications.',
    location: 'San Francisco, CA',
    email: 'alex@example.com',
    github: 'https://github.com/alexjohnson',
    linkedin: 'https://linkedin.com/in/alexjohnson'
  });
});

// Feature 3: Skills - Get skills list
app.get('/api/skills', (req, res) => {
  res.json([
    { name: 'JavaScript', level: 90 },
    { name: 'React', level: 85 },
    { name: 'Node.js', level: 80 },
    { name: 'Docker', level: 75 },
    { name: 'AWS', level: 70 },
    { name: 'Python', level: 65 }
  ]);
});

// Feature 4: Projects - Get projects list
app.get('/api/projects', (req, res) => {
  res.json([
    {
      id: 1,
      title: 'E-Commerce Platform',
      description: 'Full-stack shopping app with React & Node.js',
      tech: ['React', 'Node.js', 'MongoDB'],
      github: 'https://github.com/alexjohnson/ecommerce',
      live: 'https://ecommerce-demo.com'
    },
    {
      id: 2,
      title: 'Task Manager API',
      description: 'RESTful API with authentication and real-time updates',
      tech: ['Node.js', 'Express', 'PostgreSQL'],
      github: 'https://github.com/alexjohnson/task-api',
      live: 'https://task-api-demo.com'
    },
    {
      id: 3,
      title: 'Weather Dashboard',
      description: 'Real-time weather app with interactive charts',
      tech: ['React', 'Chart.js', 'OpenWeather API'],
      github: 'https://github.com/alexjohnson/weather',
      live: 'https://weather-demo.com'
    }
  ]);
});

// Feature 5: Contact - Submit contact form
app.post('/api/contact', (req, res) => {
  const { name, email, message } = req.body;
  if (!name || !email || !message) {
    return res.status(400).json({ error: 'All fields are required' });
  }
  // In production, integrate with email service (e.g., AWS SES)
  res.json({ success: true, message: `Thanks ${name}! Your message has been received.` });
});

app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, '../public/index.html'));
});

if (require.main === module) {
  app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
}

module.exports = app;
