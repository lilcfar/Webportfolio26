const storageKey = 'lily-game-portfolio-projects';

const starterProjects = [
  {
    title: 'BCI For Accessibility',
    category: 'Prototype',
    description: 'Capstone Project for Champlain College\'s Computer Science program. A proof-of-concept for a brain-computer interface that allows users to control smart home devices with their thoughts. This proof of concept was built to contribute to the open source BCI community and to explore the potential of secure and accessible BCI technology.',
    link: '#'
  },
  {
    title: 'ClubCRM',
    category: 'Databases & Networking',
    description: 'A web application Utilizing kubernetes and longhorn that allows users to manage their club memberships, events, and communications. Built with a focus on user experience and data security.',
    link: '#'
  },
  {
    title: 'Image Processing App',
    category: 'Application Development',
    description: 'This is an interactive react application that allows users to upload an image and apply a variety of different basic filters to their images using Canvas and pixel manipulation. Each filter updates instantly and produces a downloadable photo, making the tool useful for someone getting into personal editing, as it also explains what each filter does and they can play around with different intesitity and settting options.',
    link: '#'
  },
  {
    title: 'Galaxy Skybox',
    category: 'Graphics Programming',
    description: 'A blah blah blah blah blah blah blah blah blah blah blah blah blah blah blah blah blah blah blah blah blah blah blah blah blah blah.',
    link: '#'
  },
  {
    title: 'Butterfly',
    category: 'Game Programming',
    description: 'AI Pathfinding Game..............',
    link: '#'
  }
];

const projectGrid = document.getElementById('project-grid');

function getProjects() {
  const saved = localStorage.getItem(storageKey);

  // If there's no saved data, initialize with the starter projects
  if (!saved) {
    localStorage.setItem(storageKey, JSON.stringify(starterProjects));
    return starterProjects;
  }

  try {
    const parsed = JSON.parse(saved);

    // If the saved list is empty or clearly older (fewer items), prefer the
    // updated in-file starterProjects and replace storage so edits in this
    // script appear immediately during development.
    if (!Array.isArray(parsed) || parsed.length === 0 || parsed.length < starterProjects.length) {
      localStorage.setItem(storageKey, JSON.stringify(starterProjects));
      return starterProjects;
    }

    return parsed;
  } catch (error) {
    console.warn('Unable to parse saved projects:', error);
    localStorage.setItem(storageKey, JSON.stringify(starterProjects));
    return starterProjects;
  }
}

function saveProjects(projects) {
  localStorage.setItem(storageKey, JSON.stringify(projects));
}

function renderProjects() {
  const projects = getProjects();

  if (!projects.length) {
    projectGrid.innerHTML = '<div class="card"><p>No projects yet. Add your first build above.</p></div>';
    return;
  }

  projectGrid.innerHTML = projects
    .map(
      (project) => `
        <article class="card project-card">
          <p class="project-meta">${project.category}</p>
          <h3>${project.title}</h3>
          <p>${project.description}</p>
          ${project.link ? `<a href="${project.link}" target="_blank" rel="noreferrer">Open project →</a>` : ''}
        </article>
      `
    )
    .join('');
}

renderProjects();
