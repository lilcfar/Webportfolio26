const storageKey = 'lily-game-portfolio-projects';
const storageVersion = 1;

const starterProjects = [
  {
    title: 'BCI For Accessibility',
    category: 'Prototype',
    description: 'This was my Capstone Project for Champlain College\'s Computer Science program. A proof-of-concept for a brain-computer interface that allows users to control smart home devices with their thoughts. The project also focused on accessibility and security aspects of BCI technology, as well as the need to decentralize neurotechnology as it becomes more prevalent to make it more accessible to a wider range of users.',
    github: 'https://github.com/xjessxx/wave_flight_app.git',
    demo: 'https://sites.google.com/champlain.edu/capstone2025-26/section-4-dr-canovatchel/bci-for-accessibility',
    image: 'images/bci.JPG',
  },
  {
    title: 'Assembly Security System',
    category: 'Prototype',
    description: 'This was a final project for the computer architecture course at Champlain College. The project was a security system built using assembly language that could detect motion and proceed to take images to send to the users device to monitor the area. The system was designed to be efficient and secure, utilizing low-level programming techniques to ensure optimal performance.',
    github: 'https://docs.google.com/document/d/1npGJgRxJFrfwclRnDrlNnIMGW5nQse9tHI8mwOBPD5M/edit?usp=sharing',
    demo: 'https://docs.google.com/document/d/1npGJgRxJFrfwclRnDrlNnIMGW5nQse9tHI8mwOBPD5M/edit?usp=sharing',
    image: 'images/asmproj.png',
  },
  {
    title: 'ClubCRM',
    category: 'Databases & Networking',
    description: 'ClubCRM is a devcontainer-first monorepo for a club management platform. The ClubCRM stack runs on three physical servers in a private data center. Those servers form a single Kubernetes cluster. Traffic can reach the cluster two ways: from the internet via a Cloudflare Tunnel, or from a developer machine via Tailscale VPN. Nothing except the Cloudflare tunnel has a public IP.',
    github: 'https://github.com/MichaelOlave/ClubCRM.git',
    demo: 'https://clubcrm.org/',
    image: 'images/crm.png',
  },
  {
    title: 'Image Processing App',
    category: 'Application Development',
    description: 'Interactive React app that lets users upload an image, apply filters in real time using Canvas, and download edited results.',
    github: 'https://github.com/xjessxx/image-process-app.git',
    demo: 'https://boisterous-cuchufli-d05088.netlify.app/',
    image: 'images/imageprocess.png',
  },
  {
    title: 'Galaxy Skybox',
    category: 'Graphics Programming',
    description: 'A graphics programming project built around custom procedural skybox rendering and volumetric space effects. The project explores topics such as parralax layering, billboarding, instancing, and noise-based procedural generation. The project was built in C++ and OpenGL, and was designed to be a visually stunning and immersive experience for users.',
    github: 'https://docs.google.com/presentation/d/1yiO1zYXI4KdQdV0SqJY9xr7UkiRHyq_l0l38BCNQH-E/edit?usp=sharing',
    demo: 'https://docs.google.com/presentation/d/1yiO1zYXI4KdQdV0SqJY9xr7UkiRHyq_l0l38BCNQH-E/edit?usp=sharing',
    image: 'images/skybox.png',
  },
  {
    title: 'The Elusive Butterfly',
    category: 'Game Programming',
    description: 'This was a project for an AI for Games class, GPR-340. This is a game about catching butterflies that run away from you, focusing on developing skills in Game AI algorithms, specifically path finding and state machines.',
    github: 'https://github.com/cocoatehcat/gpr-340-butterfly.git',
    demo: 'https://cocoatehcat.itch.io/the-butterfly-game',
    image: 'images/butterflygame.png',
  },
  {
    title: 'Champlain API',
    category: 'Open Source Software',
    description: 'Open source software for Champlain college. An API for Champlain college that: Provide Accessible College Data Support Third-Party Developers Improve Efficiency and Automation Ensure Security and Privacy Compliance Offer a Scalable and Extensible Solution',
    github: 'https://github.com/lilcfar/OPSRC-CHAMP.git',
    demo: 'https://github.com/hayden36/champlain-api-ios-demo.git',
    image: 'images/champapi.png',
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
      (project) => {
        const imageStyle = project.image
          ? `style="background-image: url('${project.image}');"`
          : '';

        return `
        <article class="card project-card">
          <div class="project-image" ${imageStyle}></div>
          <div class="project-card-content">
            <p class="project-meta">${project.category}</p>
            <h3>${project.title}</h3>
            <p>${project.description}</p>
            <div class="project-links">
              ${project.github ? `<a class="project-link github-link" href="${project.github}" target="_blank" rel="noreferrer" aria-label="GitHub"><img src="https://cdn.jsdelivr.net/npm/simple-icons@v9/icons/github.svg" alt="GitHub" /></a>` : ''}
              ${project.demo ? `<a class="project-link" href="${project.demo}" target="_blank" rel="noreferrer">Live Demo</a>` : ''}
            </div>
          </div>
        </article>
      `;
      }
    )
    .join('');
}

renderProjects();

const imageModal = document.getElementById('image-modal');
const modalImage = document.querySelector('.modal-image');
const imageCards = document.querySelectorAll('.timeline-image');

function openImageModal(src) {
  modalImage.src = src;
  imageModal.classList.add('open');
  imageModal.setAttribute('aria-hidden', 'false');
}

function closeImageModal() {
  imageModal.classList.remove('open');
  imageModal.setAttribute('aria-hidden', 'true');
  modalImage.src = '';
}

imageCards.forEach((card) => {
  card.addEventListener('click', () => {
    const imageSrc = card.getAttribute('data-image');
    if (imageSrc) {
      openImageModal(imageSrc);
    }
  });

  card.addEventListener('keydown', (event) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      const imageSrc = card.getAttribute('data-image');
      if (imageSrc) {
        openImageModal(imageSrc);
      }
    }
  });
});

imageModal.querySelectorAll('[data-close]').forEach((element) => {
  element.addEventListener('click', closeImageModal);
});

imageModal.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') {
    closeImageModal();
  }
});
