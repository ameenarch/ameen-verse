/* =========================================
   AMEEN VERSE — CINEMATIC 3D EXPERIENCE
   Three.js + Interactive Effects
========================================= */

document.documentElement.classList.add("js-enabled");

/* =========================================
   1. THREE.JS 3D UNIVERSE
========================================= */

const canvas = document.querySelector("#space");

if (canvas && typeof THREE !== "undefined") {

    // Scene
    const scene = new THREE.Scene();

    scene.fog = new THREE.FogExp2(0x03040c, 0.012);

    // Camera
    const camera = new THREE.PerspectiveCamera(
        65,
        window.innerWidth / window.innerHeight,
        0.1,
        1000
    );

    camera.position.z = 28;

    // Renderer
    const renderer = new THREE.WebGLRenderer({
        canvas: canvas,
        alpha: true,
        antialias: true,
        powerPreference: "high-performance"
    });

    renderer.setSize(
        window.innerWidth,
        window.innerHeight
    );

    renderer.setPixelRatio(
        Math.min(window.devicePixelRatio, 1.5)
    );

    /* =====================================
       LIGHTING
    ===================================== */

    const ambientLight = new THREE.AmbientLight(
        0xffffff,
        1.2
    );

    scene.add(ambientLight);

    const blueLight = new THREE.PointLight(
        0x536dfe,
        3,
        100
    );

    blueLight.position.set(10, 10, 15);
    scene.add(blueLight);

    const cyanLight = new THREE.PointLight(
        0x70eaff,
        2,
        100
    );

    cyanLight.position.set(-12, -8, 10);
    scene.add(cyanLight);

    /* =====================================
       2. PARTICLE UNIVERSE
    ===================================== */

    const particleCount = 1800;

    const particleGeometry = new THREE.BufferGeometry();

    const particlePositions = new Float32Array(
        particleCount * 3
    );

    const particleColors = new Float32Array(
        particleCount * 3
    );

    const colorPalette = [
        new THREE.Color(0x70eaff),
        new THREE.Color(0x536dfe),
        new THREE.Color(0xa56bff),
        new THREE.Color(0xffffff)
    ];

    for (let i = 0; i < particleCount; i++) {

        const i3 = i * 3;

        particlePositions[i3] =
            (Math.random() - 0.5) * 100;

        particlePositions[i3 + 1] =
            (Math.random() - 0.5) * 100;

        particlePositions[i3 + 2] =
            (Math.random() - 0.5) * 80;

        const color = colorPalette[
            Math.floor(Math.random() * colorPalette.length)
        ];

        particleColors[i3] = color.r;
        particleColors[i3 + 1] = color.g;
        particleColors[i3 + 2] = color.b;
    }

    particleGeometry.setAttribute(
        "position",
        new THREE.BufferAttribute(particlePositions, 3)
    );

    particleGeometry.setAttribute(
        "color",
        new THREE.BufferAttribute(particleColors, 3)
    );

    const particleMaterial = new THREE.PointsMaterial({

        size: 0.11,

        vertexColors: true,

        transparent: true,

        opacity: 0.85,

        sizeAttenuation: true,

        depthWrite: false

    });

    const particles = new THREE.Points(
        particleGeometry,
        particleMaterial
    );

    scene.add(particles);

    /* =====================================
       3. FLOATING 3D OBJECTS
    ===================================== */

    const floatingObjects = [];

    function createFloatingObject(
        geometry,
        color,
        position,
        scale
    ) {

        const material = new THREE.MeshPhysicalMaterial({

            color: color,

            metalness: 0.65,

            roughness: 0.2,

            transparent: true,

            opacity: 0.8,

            wireframe: false

        });

        const object = new THREE.Mesh(
            geometry,
            material
        );

        object.position.set(
            position.x,
            position.y,
            position.z
        );

        object.scale.setScalar(scale);

        object.userData = {

            originalY: position.y,

            rotationSpeed:
                Math.random() * 0.004 + 0.001,

            floatSpeed:
                Math.random() * 0.8 + 0.4,

            phase:
                Math.random() * Math.PI * 2

        };

        scene.add(object);

        floatingObjects.push(object);

    }

    // Large floating structures

    createFloatingObject(
        new THREE.IcosahedronGeometry(3, 1),
        0x536dfe,
        { x: -16, y: 8, z: -12 },
        1
    );

    createFloatingObject(
        new THREE.OctahedronGeometry(2.5, 1),
        0x70eaff,
        { x: 17, y: -7, z: -15 },
        1
    );

    createFloatingObject(
        new THREE.TorusGeometry(3, 0.08, 16, 100),
        0xa56bff,
        { x: 13, y: 12, z: -20 },
        1
    );

    createFloatingObject(
        new THREE.IcosahedronGeometry(1.8, 1),
        0x70eaff,
        { x: -19, y: -12, z: -10 },
        1
    );

    /* =====================================
       4. ANIMATED GRID SPHERE
    ===================================== */

    const sphereGeometry = new THREE.SphereGeometry(
        4,
        32,
        32
    );

    const sphereMaterial = new THREE.MeshBasicMaterial({

        color: 0x536dfe,

        wireframe: true,

        transparent: true,

        opacity: 0.12

    });

    const hologramSphere = new THREE.Mesh(
        sphereGeometry,
        sphereMaterial
    );

    hologramSphere.position.set(
        0,
        0,
        -25
    );

    scene.add(hologramSphere);

    /* =====================================
       5. MOUSE MOVEMENT
    ===================================== */

    let mouseX = 0;
    let mouseY = 0;

    let targetX = 0;
    let targetY = 0;

    window.addEventListener("pointermove", (event) => {

        mouseX =
            (event.clientX / window.innerWidth) * 2 - 1;

        mouseY =
            (event.clientY / window.innerHeight) * 2 - 1;

    }, { passive: true });

    /* =====================================
       6. ANIMATION LOOP
    ===================================== */

    const clock = new THREE.Clock();

    function animateUniverse() {

        requestAnimationFrame(animateUniverse);

        const elapsed = clock.getElapsedTime();

        // Smooth camera movement
        targetX += (mouseX * 2 - targetX) * 0.025;

        targetY += (-mouseY * 2 - targetY) * 0.025;

        camera.position.x = targetX;
        camera.position.y = targetY;

        camera.lookAt(0, 0, 0);

        // Particle movement
        particles.rotation.y = elapsed * 0.012;

        particles.rotation.x =
            Math.sin(elapsed * 0.1) * 0.025;

        // Floating object movement
        floatingObjects.forEach((object) => {

            const data = object.userData;

            object.rotation.x += data.rotationSpeed;

            object.rotation.y += data.rotationSpeed * 1.4;

            object.position.y =
                data.originalY +
                Math.sin(
                    elapsed * data.floatSpeed + data.phase
                ) * 0.7;

        });

        // Holographic sphere
        hologramSphere.rotation.y = elapsed * 0.08;

        hologramSphere.rotation.x = elapsed * 0.035;

        // Moving light
        blueLight.position.x =
            Math.sin(elapsed * 0.4) * 15;

        blueLight.position.y =
            Math.cos(elapsed * 0.3) * 10;

        cyanLight.position.x =
            Math.cos(elapsed * 0.35) * 12;

        renderer.render(scene, camera);

    }

    animateUniverse();

    /* =====================================
       7. RESPONSIVE CANVAS
    ===================================== */

    window.addEventListener("resize", () => {

        camera.aspect =
            window.innerWidth / window.innerHeight;

        camera.updateProjectionMatrix();

        renderer.setSize(
            window.innerWidth,
            window.innerHeight
        );

        renderer.setPixelRatio(
            Math.min(window.devicePixelRatio, 1.5)
        );

    });

}

/* =========================================
   8. SCROLL REVEAL ANIMATIONS
========================================= */

const revealElements = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {

    const revealObserver = new IntersectionObserver(
        (entries, observer) => {

            entries.forEach((entry) => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("active");

                    observer.unobserve(entry.target);

                }

            });

        },
        {
            threshold: 0.12
        }
    );

    revealElements.forEach((element) => {

        revealObserver.observe(element);

    });

} else {

    revealElements.forEach((element) => {

        element.classList.add("active");

    });

}

/* =========================================
   9. 3D INTERACTIVE CARD TILT
========================================= */

const tiltCards = document.querySelectorAll(".tilt-card");

const supportsHover = window.matchMedia(
    "(hover: hover) and (pointer: fine)"
).matches;

if (supportsHover) {

    tiltCards.forEach((card) => {

        // Tilt the profile wrapper instead of the animated card.
        const target = card.classList.contains("profile-card")
            ? card.parentElement
            : card;

        target.addEventListener("pointermove", (event) => {

            const rect = target.getBoundingClientRect();

            const x =
                event.clientX - rect.left;

            const y =
                event.clientY - rect.top;

            const centerX = rect.width / 2;
            const centerY = rect.height / 2;

            const rotateX =
                ((y - centerY) / centerY) * -7;

            const rotateY =
                ((x - centerX) / centerX) * 7;

            target.style.transform =
                `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;

        });

        target.addEventListener("pointerleave", () => {

            target.style.transform = "";

        });

    });

}

/* =========================================
   10. CURSOR LIGHT EFFECT
========================================= */

const cursorGlow = document.createElement("div");

cursorGlow.className = "cursor-glow";

Object.assign(cursorGlow.style, {

    position: "fixed",

    width: "300px",

    height: "300px",

    borderRadius: "50%",

    pointerEvents: "none",

    zIndex: "1",

    background:
        "radial-gradient(circle, rgba(83,109,254,0.12), transparent 70%)",

    transform: "translate(-50%, -50%)",

    left: "-500px",

    top: "-500px",

    transition: "opacity 0.3s ease",

    opacity: "0"

});

document.body.appendChild(cursorGlow);

if (supportsHover) {

    window.addEventListener("pointermove", (event) => {

        cursorGlow.style.left = event.clientX + "px";

        cursorGlow.style.top = event.clientY + "px";

        cursorGlow.style.opacity = "1";

    }, { passive: true });

    document.addEventListener("pointerleave", () => {

        cursorGlow.style.opacity = "0";

    });

}

/* =========================================
   11. ACTIVE NAVIGATION
========================================= */

const sections = document.querySelectorAll(
    "main section[id]"
);

const navigationLinks = document.querySelectorAll(
    ".nav-links a"
);

if ("IntersectionObserver" in window) {

    const sectionObserver = new IntersectionObserver(
        (entries) => {

            entries.forEach((entry) => {

                if (entry.isIntersecting) {

                    const currentId = entry.target.id;

                    navigationLinks.forEach((link) => {

                        link.classList.toggle(
                            "active-link",
                            link.getAttribute("href") === `#${currentId}`
                        );

                    });

                }

            });

        },
        {
            rootMargin: "-35% 0px -55% 0px"
        }
    );

    sections.forEach((section) => {

        sectionObserver.observe(section);

    });

}

/* =========================================
   12. BUTTON RIPPLE EFFECT
========================================= */

const buttons = document.querySelectorAll(
    ".btn, .secondary-btn, .nav-button"
);

buttons.forEach((button) => {

    button.addEventListener("click", (event) => {

        const rect = button.getBoundingClientRect();

        const ripple = document.createElement("span");

        const size = Math.max(
            rect.width,
            rect.height
        );

        ripple.style.width = size + "px";
        ripple.style.height = size + "px";

        ripple.style.left =
            (event.clientX - rect.left - size / 2) + "px";

        ripple.style.top =
            (event.clientY - rect.top - size / 2) + "px";

        ripple.className = "button-ripple";

        const previousPosition = button.style.position;

        if (getComputedStyle(button).position === "static") {
            button.style.position = "relative";
        }

        button.appendChild(ripple);

        setTimeout(() => {

            ripple.remove();

            button.style.position = previousPosition;

        }, 650);

    });

});

/* =========================================
   13. INJECT EFFECT STYLES
========================================= */

const effectStyles = document.createElement("style");

effectStyles.textContent = `

    .button-ripple {
        position: absolute;
        border-radius: 50%;
        background: rgba(255,255,255,0.35);
        transform: scale(0);
        animation: buttonRipple 0.65s ease-out;
        pointer-events: none;
    }

    @keyframes buttonRipple {
        to {
            transform: scale(2.5);
            opacity: 0;
        }
    }

    .nav-links a.active-link {
        color: #70eaff;
    }

    .nav-links a.active-link::after {
        width: 100%;
    }

    .js-enabled .reveal {
        opacity: 0;
        transform: translateY(40px);
    }

    .js-enabled .reveal.active {
        opacity: 1;
        transform: translateY(0);
    }

    @media (prefers-reduced-motion: reduce) {
        .js-enabled .reveal {
            opacity: 1;
            transform: none;
        }
    }

`;

document.head.appendChild(effectStyles);

/* =========================================
   AMEEN VERSE — INITIALIZED
========================================= */

console.log(
    "%c AMEEN VERSE ",
    "background:#536dfe;color:white;padding:10px;font-size:18px;font-weight:bold;"
);

console.log(
    "Welcome to Ameen's Digital Universe."
);