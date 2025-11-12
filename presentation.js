// Slide content data
const slides = [
    {
        title: "CMOS Power Amplifier for LoRa",
        subtitle: "919 MHz–923 MHz with Bias Modulation Linearization",
        content: [
            "Authors: Arvind Singh Rawat, et al.",
            "Achieving PAE of 29% for LoRa Application",
            "Universiti Sains Malaysia & Partners",
            "Published: July 2022"
        ],
        color: "#667eea"
    },
    {
        title: "Introduction to LoRa",
        subtitle: "Sub-GHz Applications",
        content: [
            "• Sub-GHz bands for IoT & M2M",
            "• License-exempt status",
            "• Longer range (10-15 km LOS)",
            "• Low power (10-year battery life)",
            "• Better penetration in obstacles"
        ],
        color: "#764ba2"
    },
    {
        title: "LoRa Technology",
        subtitle: "Physical Layer Specifications",
        content: [
            "• Chirp Spread Spectrum (CSS)",
            "• 915 MHz (US), 868 MHz (EU)",
            "• 919-923 MHz (Asia)",
            "• Trade-off: Efficiency vs Linearity",
            "• Challenge: CMOS PA design"
        ],
        color: "#f093fb"
    },
    {
        title: "CMOS PA Challenges",
        subtitle: "Design Constraints",
        content: [
            "• Low current-driving capability",
            "• No substrate vias",
            "• Low quality factor",
            "• Low breakdown voltage",
            "• Key FoM: PAE, OIP3, ACLR, EVM"
        ],
        color: "#4facfe"
    },
    {
        title: "Linearization Techniques",
        subtitle: "Existing Approaches",
        content: [
            "• Capacitive compensation",
            "• Feedback networks",
            "• Pre-distortion (analog/digital)",
            "• Dynamic biasing (ET, EER, DB)",
            "• Proposed: Bias modulation in SBPA"
        ],
        color: "#43e97b"
    },
    {
        title: "Bias Modulation",
        subtitle: "Core Innovation",
        content: [
            "• Modulates gate bias voltages",
            "• Suppresses g_m3 via phase cancellation",
            "• Current mirror network design",
            "• Wide dynamic range (0.5V-2.5V)",
            "• No pre-distortion required"
        ],
        color: "#fa709a"
    },
    {
        title: "Split-Bias Approach",
        subtitle: "Architecture Details",
        content: [
            "• Single transistor split into M1, M2",
            "• Different bias voltages",
            "• Opposite g_m3 polarity",
            "• IMD3 cancellation at 2ω1 - ω2",
            "• Phase-based distortion suppression"
        ],
        color: "#fee140"
    },
    {
        title: "SBPA Implementation",
        subtitle: "Circuit Design",
        content: [
            "• Two-stage: Driver M4, Split M5/M6",
            "• 180nm CMOS, 6-metal layers",
            "• Chip: 1.82mm × 1.77mm",
            "• Supply: 3.3V (V_BIAS, V_DD1, V_DD2)",
            "• Optimal: V_B1=0.9V, V_B2=1.0V"
        ],
        color: "#30cfd0"
    },
    {
        title: "Measurement Results",
        subtitle: "S-Parameters & Stability",
        content: [
            "• S11, S22 < -15 dB",
            "• Small-signal gain: 29.3 dB",
            "• Frequency: 919-923 MHz",
            "• K-factor > 1 (stable)",
            "• CW & 20MHz/16-QAM tested"
        ],
        color: "#a8edea"
    },
    {
        title: "Power & Efficiency",
        subtitle: "Performance Metrics",
        content: [
            "• Saturated P_out: 27 dBm",
            "• Peak PAE: 44.4% @ 921 MHz",
            "• Linear P_out: 21 dBm",
            "• Linear PAE: 29%",
            "• DC Power: 681 mW @ 27 dBm"
        ],
        color: "#fed6e3"
    },
    {
        title: "Linearity Performance",
        subtitle: "Key Achievements",
        content: [
            "• OIP3: 39 dBm peak @ 12 dBm",
            "• ACLR: < -30 dBc up to 21 dBm",
            "• EVM: < 4%",
            "• AM-AM: ±0.5 dB flatness",
            "• AM-PM: < 3° deviation"
        ],
        color: "#c471f5"
    },
    {
        title: "Conclusion",
        subtitle: "Summary & Future Work",
        content: [
            "• 21 dBm linear with 29% PAE",
            "• Superior linearity for LoRa",
            "• On-chip bias modulation",
            "• No pre-distortion needed",
            "• Future: Multi-band integration"
        ],
        color: "#667eea"
    }
];

// Three.js setup
let scene, camera, renderer, controls;
let slideObjects = [];
let currentSlide = 0;
let isAnimating = false;

// Initialize
function init() {
    // Scene
    scene = new THREE.Scene();
    scene.fog = new THREE.Fog(0x000000, 10, 50);

    // Camera
    camera = new THREE.PerspectiveCamera(
        75,
        window.innerWidth / window.innerHeight,
        0.1,
        1000
    );
    camera.position.set(0, 0, 8);

    // Renderer
    renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setClearColor(0x000000, 0);
    document.getElementById('canvas-container').appendChild(renderer.domElement);

    // Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
    scene.add(ambientLight);

    const pointLight1 = new THREE.PointLight(0xffffff, 0.8);
    pointLight1.position.set(10, 10, 10);
    scene.add(pointLight1);

    const pointLight2 = new THREE.PointLight(0x667eea, 0.5);
    pointLight2.position.set(-10, -10, 5);
    scene.add(pointLight2);

    // Create slides
    createSlides();

    // Mouse controls
    setupMouseControls();

    // Event listeners
    document.getElementById('prev').addEventListener('click', () => navigateSlide(-1));
    document.getElementById('next').addEventListener('click', () => navigateSlide(1));
    document.getElementById('reset').addEventListener('click', resetView);
    
    document.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowLeft') navigateSlide(-1);
        if (e.key === 'ArrowRight') navigateSlide(1);
    });

    window.addEventListener('resize', onWindowResize);

    // Hide loading
    document.getElementById('loading').style.display = 'none';

    // Start animation
    animate();
}

function createSlides() {
    const radius = 15;
    const angleStep = (Math.PI * 2) / slides.length;

    slides.forEach((slideData, index) => {
        // Create canvas for slide content
        const canvas = document.createElement('canvas');
        canvas.width = 1024;
        canvas.height = 768;
        const ctx = canvas.getContext('2d');

        // Background gradient
        const gradient = ctx.createLinearGradient(0, 0, 0, canvas.height);
        gradient.addColorStop(0, slideData.color);
        gradient.addColorStop(1, adjustColor(slideData.color, -30));
        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        // Border
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.3)';
        ctx.lineWidth = 4;
        ctx.strokeRect(20, 20, canvas.width - 40, canvas.height - 40);

        // Title
        ctx.fillStyle = '#ffffff';
        ctx.font = 'bold 64px Arial';
        ctx.textAlign = 'center';
        ctx.fillText(slideData.title, canvas.width / 2, 120);

        // Subtitle
        ctx.font = 'italic 36px Arial';
        ctx.fillStyle = 'rgba(255, 255, 255, 0.9)';
        ctx.fillText(slideData.subtitle, canvas.width / 2, 180);

        // Content
        ctx.font = '32px Arial';
        ctx.textAlign = 'left';
        ctx.fillStyle = '#ffffff';
        slideData.content.forEach((line, i) => {
            ctx.fillText(line, 100, 280 + i * 60);
        });

        // Slide number
        ctx.font = 'bold 28px Arial';
        ctx.textAlign = 'right';
        ctx.fillStyle = 'rgba(255, 255, 255, 0.6)';
        ctx.fillText(`${index + 1} / ${slides.length}`, canvas.width - 60, canvas.height - 60);

        // Create texture and material
        const texture = new THREE.CanvasTexture(canvas);
        texture.needsUpdate = true;

        const material = new THREE.MeshPhongMaterial({
            map: texture,
            side: THREE.DoubleSide,
            transparent: true,
            opacity: 0.95
        });

        // Create plane geometry
        const geometry = new THREE.PlaneGeometry(8, 6);
        const mesh = new THREE.Mesh(geometry, material);

        // Position in circle
        const angle = index * angleStep;
        mesh.position.x = Math.cos(angle) * radius;
        mesh.position.z = Math.sin(angle) * radius;
        mesh.lookAt(0, 0, 0);

        // Add glow effect
        const glowGeometry = new THREE.PlaneGeometry(8.2, 6.2);
        const glowMaterial = new THREE.MeshBasicMaterial({
            color: slideData.color,
            transparent: true,
            opacity: 0.3,
            side: THREE.DoubleSide
        });
        const glow = new THREE.Mesh(glowGeometry, glowMaterial);
        glow.position.copy(mesh.position);
        glow.rotation.copy(mesh.rotation);
        glow.position.z -= 0.1;

        scene.add(glow);
        scene.add(mesh);

        slideObjects.push({ mesh, glow, angle, index });
    });

    updateSlidePositions();
}

function adjustColor(color, amount) {
    const num = parseInt(color.replace('#', ''), 16);
    const r = Math.max(0, Math.min(255, (num >> 16) + amount));
    const g = Math.max(0, Math.min(255, ((num >> 8) & 0x00FF) + amount));
    const b = Math.max(0, Math.min(255, (num & 0x0000FF) + amount));
    return '#' + ((r << 16) | (g << 8) | b).toString(16).padStart(6, '0');
}

function navigateSlide(direction) {
    if (isAnimating) return;
    
    currentSlide = (currentSlide + direction + slides.length) % slides.length;
    updateSlidePositions();
    updateCounter();
}

function updateSlidePositions() {
    isAnimating = true;
    const duration = 1000;
    const startTime = Date.now();

    const initialRotations = slideObjects.map(obj => ({
        x: obj.mesh.position.x,
        z: obj.mesh.position.z,
        rx: obj.mesh.rotation.y
    }));

    function animateRotation() {
        const elapsed = Date.now() - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const eased = easeInOutCubic(progress);

        slideObjects.forEach((obj, index) => {
            const targetAngle = obj.angle - (currentSlide * (Math.PI * 2) / slides.length);
            const radius = 15;
            
            const targetX = Math.cos(targetAngle) * radius;
            const targetZ = Math.sin(targetAngle) * radius;

            obj.mesh.position.x = initialRotations[index].x + (targetX - initialRotations[index].x) * eased;
            obj.mesh.position.z = initialRotations[index].z + (targetZ - initialRotations[index].z) * eased;
            
            obj.glow.position.copy(obj.mesh.position);
            obj.glow.position.z -= 0.1;

            // Scale based on distance from front
            const distanceFromFront = Math.abs(targetAngle % (Math.PI * 2));
            const scale = 1 - Math.min(distanceFromFront / Math.PI, 0.5) * 0.3;
            obj.mesh.scale.set(scale, scale, 1);
            obj.glow.scale.set(scale, scale, 1);

            // Opacity based on position
            const opacity = distanceFromFront < Math.PI / 2 ? 0.95 : 0.4;
            obj.mesh.material.opacity = opacity;
            obj.glow.material.opacity = opacity * 0.3;
        });

        if (progress < 1) {
            requestAnimationFrame(animateRotation);
        } else {
            isAnimating = false;
        }
    }

    animateRotation();
}

function easeInOutCubic(t) {
    return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

function updateCounter() {
    document.getElementById('current').textContent = currentSlide + 1;
}

let mouseDown = false;
let mouseX = 0;
let mouseY = 0;
let targetRotationY = 0;
let targetRotationX = 0;
let currentRotationY = 0;
let currentRotationX = 0;

function setupMouseControls() {
    renderer.domElement.addEventListener('mousedown', (e) => {
        mouseDown = true;
        mouseX = e.clientX;
        mouseY = e.clientY;
    });

    renderer.domElement.addEventListener('mousemove', (e) => {
        if (mouseDown) {
            const deltaX = e.clientX - mouseX;
            const deltaY = e.clientY - mouseY;
            
            targetRotationY += deltaX * 0.005;
            targetRotationX += deltaY * 0.005;
            targetRotationX = Math.max(-Math.PI / 4, Math.min(Math.PI / 4, targetRotationX));
            
            mouseX = e.clientX;
            mouseY = e.clientY;
        }
    });

    renderer.domElement.addEventListener('mouseup', () => {
        mouseDown = false;
    });

    renderer.domElement.addEventListener('wheel', (e) => {
        e.preventDefault();
        camera.position.z += e.deltaY * 0.01;
        camera.position.z = Math.max(5, Math.min(15, camera.position.z));
    });
}

function resetView() {
    targetRotationY = 0;
    targetRotationX = 0;
    camera.position.set(0, 0, 8);
}

function animate() {
    requestAnimationFrame(animate);

    // Smooth rotation
    currentRotationY += (targetRotationY - currentRotationY) * 0.1;
    currentRotationX += (targetRotationX - currentRotationX) * 0.1;

    // Apply rotation to scene
    slideObjects.forEach(obj => {
        const baseRotation = Math.atan2(obj.mesh.position.x, obj.mesh.position.z);
        obj.mesh.rotation.y = baseRotation + Math.PI + currentRotationY;
        obj.glow.rotation.y = obj.mesh.rotation.y;
        
        obj.mesh.rotation.x = currentRotationX;
        obj.glow.rotation.x = currentRotationX;
    });

    // Gentle floating animation
    const time = Date.now() * 0.001;
    slideObjects.forEach((obj, index) => {
        obj.mesh.position.y = Math.sin(time + index * 0.5) * 0.2;
        obj.glow.position.y = obj.mesh.position.y;
    });

    renderer.render(scene, camera);
}

function onWindowResize() {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
}

// Start
init();
