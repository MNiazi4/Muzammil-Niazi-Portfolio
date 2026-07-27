/**
 * Muzammil Niazi - Minimal Editorial Portfolio Logic
 * Includes Three.js 3D background, live PKT clock, and GitHub API integration.
 */

document.addEventListener('DOMContentLoaded', () => {
  init3DBackground();
  initPktClock();
  initGitHubRepos();
  initFooterYear();
});

/**
 * 3D WebGL Background using Three.js
 * Creates a subtle, slowly rotating abstract wireframe sphere/torus
 * that reacts smoothly to cursor position and scroll.
 */
function init3DBackground() {
  const canvas = document.getElementById('webgl-canvas');
  if (!canvas || typeof THREE === 'undefined') return;

  // Scene, Camera, Renderer
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 1000);
  camera.position.z = 4.5;

  const renderer = new THREE.WebGLRenderer({
    canvas: canvas,
    alpha: true,
    antialias: true
  });
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

  // Abstract Mesh Geometry: Distorted Torus Knot
  const geometry = new THREE.TorusKnotGeometry(1.4, 0.45, 120, 16);
  
  // Material: Terracotta / Cream Wireframe with subtle opacity
  const material = new THREE.MeshBasicMaterial({
    color: 0xcf6a4c, // Terracotta accent color
    wireframe: true,
    transparent: true,
    opacity: 0.35
  });

  const mesh = new THREE.Mesh(geometry, material);
  scene.add(mesh);

  // Mouse Parallax variables
  let mouseX = 0;
  let mouseY = 0;
  let targetX = 0;
  let targetY = 0;

  const windowHalfX = window.innerWidth / 2;
  const windowHalfY = window.innerHeight / 2;

  // Check prefers-reduced-motion
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  window.addEventListener('mousemove', (e) => {
    if (prefersReducedMotion) return;
    mouseX = (e.clientX - windowHalfX) * 0.0005;
    mouseY = (e.clientY - windowHalfY) * 0.0005;
  });

  // Handle Resize
  window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  });

  // Animation Loop
  let scrollY = 0;
  window.addEventListener('scroll', () => {
    scrollY = window.scrollY;
  });

  function animate() {
    requestAnimationFrame(animate);

    if (!prefersReducedMotion) {
      // Smooth interpolation for mouse parallax
      targetX += (mouseX - targetX) * 0.05;
      targetY += (mouseY - targetY) * 0.05;

      // Base slow continuous rotation
      mesh.rotation.x += 0.0015;
      mesh.rotation.y += 0.0025;

      // Add mouse & scroll influence
      mesh.rotation.x = mesh.rotation.x + targetY * 0.05;
      mesh.rotation.y = mesh.rotation.y + targetX * 0.05;

      mesh.position.y = -scrollY * 0.0008;
    }

    renderer.render(scene, camera);
  }

  animate();
}

/**
 * Live PKT (Pakistan Time UTC+5) Clock
 */
function initPktClock() {
  const clockEl = document.getElementById('pkt-time');
  if (!clockEl) return;

  function updateClock() {
    // Current time in PKT (Asia/Karachi timezone)
    const now = new Date();
    const options = {
      timeZone: 'Asia/Karachi',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false
    };
    try {
      const timeStr = new Intl.DateTimeFormat('en-US', options).format(now);
      clockEl.textContent = `TIME: PKT ${timeStr}`;
    } catch (e) {
      clockEl.textContent = `TIME: PKT UTC+5`;
    }
  }

  updateClock();
  setInterval(updateClock, 1000);
}

/**
 * Fetch GitHub Public Repositories (Minimal Editorial Rows)
 */
async function initGitHubRepos() {
  const container = document.getElementById('github-container');
  if (!container) return;

  const username = 'MNiazi4';
  const apiUrl = `https://api.github.com/users/${username}/repos?sort=updated&per_page=6`;

  try {
    const response = await fetch(apiUrl, {
      headers: {
        'Accept': 'application/vnd.github.v3+json'
      }
    });

    if (!response.ok) throw new Error(`HTTP ${response.status}`);

    const repos = await response.json();

    if (!Array.isArray(repos) || repos.length === 0) {
      renderFallback(container);
      return;
    }

    const activeRepos = repos.filter(r => !r.fork).slice(0, 5);

    if (activeRepos.length === 0) {
      renderFallback(container);
      return;
    }

    container.innerHTML = activeRepos.map(repo => {
      const name = escapeHtml(repo.name);
      const desc = escapeHtml(repo.description || 'Public repository');
      const lang = escapeHtml(repo.language || 'Code');
      const url = repo.html_url;

      return `
        <a href="${url}" target="_blank" rel="noopener noreferrer" class="gh-repo-row">
          <div>
            <div class="gh-repo-name">${name} ↗</div>
            <div class="gh-repo-desc">${desc}</div>
          </div>
          <div class="gh-repo-lang">${lang}</div>
        </a>
      `;
    }).join('');

  } catch (err) {
    console.warn('GitHub API fetch notice:', err);
    renderFallback(container);
  }
}

function renderFallback(container) {
  const fallbackProjects = [
    {
      name: "Wanderjackets Core Storefront",
      desc: "Headless WooCommerce frontend built with Next.js and custom API integration.",
      lang: "TypeScript",
      url: "https://github.com/MNiazi4"
    },
    {
      name: "HungryBoys Delivery Platform",
      desc: "Campus food ordering web app built for student ordering & restaurant menu management.",
      lang: "JavaScript",
      url: "https://github.com/MNiazi4"
    },
    {
      name: "n8n Business Automation Workflows",
      desc: "Automated event pipelines connecting web orders to Google Sheets, email alerts & inventory.",
      lang: "n8n / Node.js",
      url: "https://github.com/MNiazi4"
    },
    {
      name: "Bag End Lodge Booking System",
      desc: "Hospitality reservation system with interactive gallery and booking inquiry flows.",
      lang: "React",
      url: "https://github.com/MNiazi4"
    }
  ];

  container.innerHTML = fallbackProjects.map(proj => `
    <a href="${proj.url}" target="_blank" rel="noopener noreferrer" class="gh-repo-row">
      <div>
        <div class="gh-repo-name">${proj.name} ↗</div>
        <div class="gh-repo-desc">${proj.desc}</div>
      </div>
      <div class="gh-repo-lang">${proj.lang}</div>
    </a>
  `).join('');
}

function initFooterYear() {
  const yearEl = document.getElementById('current-year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();
}

function escapeHtml(str) {
  return str.replace(/[&<>"']/g, (m) => {
    const map = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#039;' };
    return map[m];
  });
}
