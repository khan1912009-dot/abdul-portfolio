/* =========================================
   AMK PORTFOLIO — INTERACTIVE EXPERIENCE
========================================= */


// 1. COPYRIGHT YEAR

const yearElement = document.getElementById("year");

if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
}


// 2. SMOOTH NAVIGATION

document.querySelectorAll('a[href^="#"]').forEach((link) => {

    link.addEventListener("click", (event) => {

        const targetId = link.getAttribute("href");

        if (!targetId || targetId === "#") return;

        const target = document.querySelector(targetId);

        if (target) {

            event.preventDefault();

            target.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });

        }

    });

});


// 3. REDUCED MOTION

const reduceMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
).matches;


// 4. SCROLL REVEALS

const revealElements = document.querySelectorAll(
    ".section-label, .about-content, .section-title, " +
    ".project-info, .contact h2, .contact > p"
);

if (!reduceMotion && "IntersectionObserver" in window) {

    revealElements.forEach((element, index) => {

        element.classList.add("reveal");

        if (index % 3 === 0) {
            element.classList.add("reveal-left");
        }

    });

    const observer = new IntersectionObserver(
        (entries, observer) => {

            entries.forEach((entry) => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("is-visible");

                    observer.unobserve(entry.target);

                }

            });

        },
        {
            threshold: 0.12
        }
    );

    revealElements.forEach((element) => {
        observer.observe(element);
    });

}


// 5. 3D TILT FOR PROJECT AND SKILL CARDS

if (!reduceMotion && window.matchMedia("(hover: hover)").matches) {

    document.querySelectorAll(".project, .skill").forEach((card) => {

        card.addEventListener("mousemove", (event) => {

            const rect = card.getBoundingClientRect();

            const x = (event.clientX - rect.left) / rect.width;
            const y = (event.clientY - rect.top) / rect.height;

            const rotateY = (x - 0.5) * 7;
            const rotateX = (0.5 - y) * 7;

            card.style.transform =
                `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-5px)`;

            card.style.boxShadow =
                "0 25px 55px rgba(198, 161, 91, 0.10)";

        });

        card.addEventListener("mouseleave", () => {

            card.style.transform = "";
            card.style.boxShadow = "";

        });

    });

}


// 6. 3D PROFILE IMAGE

const heroImage = document.querySelector(".hero-image");

if (
    heroImage &&
    !reduceMotion &&
    window.matchMedia("(hover: hover)").matches
) {

    heroImage.addEventListener("mousemove", (event) => {

        const rect = heroImage.getBoundingClientRect();

        const x = (event.clientX - rect.left) / rect.width;
        const y = (event.clientY - rect.top) / rect.height;

        const rotateY = (x - 0.5) * 12;
        const rotateX = (0.5 - y) * 12;

        heroImage.style.transform =
            `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;

    });

    heroImage.addEventListener("mouseleave", () => {

        heroImage.style.transform = "";

    });

}


// 7. LO-FI BACKGROUND MUSIC

(function setupMusicPlayer() {

    const audio = document.getElementById("lofi-audio");
    const toggle = document.getElementById("music-toggle");
    const icon = document.getElementById("music-icon");
    const status = document.getElementById("music-status");
    const mute = document.getElementById("music-mute");

    if (!audio || !toggle || !icon || !status || !mute) return;

    audio.volume = 0.20;


    function updatePlayer() {

        const playing = !audio.paused;

        icon.textContent = playing ? "Ⅱ" : "▶";

        status.textContent = playing
            ? "Now playing"
            : "Click to start music";

        toggle.setAttribute(
            "aria-label",
            playing ? "Pause music" : "Play music"
        );

    }


    async function playMusic() {

        try {

            await audio.play();

            updatePlayer();

        } catch (error) {

            status.textContent = "Click to start music";

            updatePlayer();

        }

    }


    toggle.addEventListener("click", () => {

        if (audio.paused) {

            playMusic();

        } else {

            audio.pause();

            updatePlayer();

        }

    });


    mute.addEventListener("click", () => {

        audio.muted = !audio.muted;

        mute.textContent = audio.muted ? "×" : "♪";

        mute.setAttribute(
            "aria-label",
            audio.muted ? "Unmute music" : "Mute music"
        );

    });


    audio.addEventListener("play", updatePlayer);
    audio.addEventListener("pause", updatePlayer);


    // Attempt autoplay when the portfolio opens.
    // Browsers may require the visitor to click Play first.

    playMusic();

})();


// 8. SMOOTH LIQUID GOLD BACKGROUND

(function createGoldBackground() {

    if (reduceMotion) return;

    const canvas = document.createElement("canvas");

    canvas.id = "liquid-gold-background";

    canvas.setAttribute("aria-hidden", "true");

    document.body.prepend(canvas);


    const gl = canvas.getContext("webgl", {
        alpha: true,
        antialias: true,
        powerPreference: "low-power"
    });


    if (!gl) {

        canvas.remove();

        console.warn("WebGL is not available.");

        return;

    }


    // VERTEX SHADER

    const vertexShaderSource = `

        attribute vec2 position;

        void main() {

            gl_Position = vec4(position, 0.0, 1.0);

        }

    `;


    // FRAGMENT SHADER

    const fragmentShaderSource = `

        precision mediump float;

        uniform vec2 resolution;
        uniform float time;


        float wave(vec2 p, float t) {

            float a = sin(p.x * 2.0 + t);
            float b = sin(p.x * 3.2 - t * 0.7);
            float c = cos(p.x * 1.4 + t * 0.5);

            return a * 0.18 + b * 0.08 + c * 0.12;

        }


        void main() {

            vec2 uv = gl_FragCoord.xy / resolution.xy;

            float aspect = resolution.x / resolution.y;

            vec2 p = uv - 0.5;

            p.x *= aspect;

            float t = time * 0.18;


            float curve1 = wave(p, t);
            float curve2 = wave(p + 0.4, t + 2.0);
            float curve3 = wave(p - 0.3, t + 4.0);


            float band1 = abs(p.y - curve1 - 0.10);
            float band2 = abs(p.y - curve2 + 0.22);
            float band3 = abs(p.y - curve3 - 0.30);


            float metal1 = exp(-band1 * 17.0);
            float metal2 = exp(-band2 * 20.0);
            float metal3 = exp(-band3 * 24.0);


            float shine1 = exp(-band1 * 65.0);
            float shine2 = exp(-band2 * 75.0);


            vec3 darkGold = vec3(0.17, 0.10, 0.035);
            vec3 bronze = vec3(0.43, 0.27, 0.10);
            vec3 gold = vec3(0.78, 0.57, 0.27);
            vec3 brightGold = vec3(1.0, 0.86, 0.60);


            vec3 color = darkGold;

            color += bronze * metal1 * 0.7;
            color += gold * metal2 * 0.6;
            color += bronze * metal3 * 0.4;

            color += brightGold * shine1 * 0.65;
            color += brightGold * shine2 * 0.35;


            float vignette = smoothstep(
                0.95,
                0.15,
                length(p * vec2(0.7, 1.0))
            );


            color *= 0.35 + vignette * 0.65;


            float alpha =
                metal1 * 0.30 +
                metal2 * 0.27 +
                metal3 * 0.18 +
                shine1 * 0.22 +
                shine2 * 0.12;


            alpha *= 0.5 + vignette * 0.5;

            alpha = clamp(alpha, 0.0, 0.65);


            gl_FragColor = vec4(color, alpha);

        }

    `;


    // COMPILE SHADER

    function compileShader(type, source) {

        const shader = gl.createShader(type);

        gl.shaderSource(shader, source);

        gl.compileShader(shader);


        if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {

            console.error(gl.getShaderInfoLog(shader));

            gl.deleteShader(shader);

            return null;

        }

        return shader;

    }


    const vertexShader = compileShader(
        gl.VERTEX_SHADER,
        vertexShaderSource
    );


    const fragmentShader = compileShader(
        gl.FRAGMENT_SHADER,
        fragmentShaderSource
    );


    if (!vertexShader || !fragmentShader) {

        canvas.remove();

        return;

    }


    // CREATE PROGRAM

    const program = gl.createProgram();

    gl.attachShader(program, vertexShader);

    gl.attachShader(program, fragmentShader);

    gl.linkProgram(program);


    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {

        console.error(gl.getProgramInfoLog(program));

        canvas.remove();

        return;

    }


    gl.useProgram(program);


    // CREATE FULL-SCREEN QUAD

    const vertices = new Float32Array([

        -1, -1,
         1, -1,
        -1,  1,
         1,  1

    ]);


    const buffer = gl.createBuffer();

    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);

    gl.bufferData(
        gl.ARRAY_BUFFER,
        vertices,
        gl.STATIC_DRAW
    );


    const positionLocation = gl.getAttribLocation(
        program,
        "position"
    );


    gl.enableVertexAttribArray(positionLocation);

    gl.vertexAttribPointer(
        positionLocation,
        2,
        gl.FLOAT,
        false,
        0,
        0
    );


    const resolutionLocation = gl.getUniformLocation(
        program,
        "resolution"
    );


    const timeLocation = gl.getUniformLocation(
        program,
        "time"
    );


    // ANIMATION CONTROL

    let animationFrame = null;

    let startTime = 0;

    let elapsedBeforePause = 0;


    function resize() {

        const pixelRatio = Math.min(
            window.devicePixelRatio || 1,
            1.5
        );


        canvas.width = Math.floor(
            window.innerWidth * pixelRatio
        );

        canvas.height = Math.floor(
            window.innerHeight * pixelRatio
        );


        gl.viewport(
            0,
            0,
            canvas.width,
            canvas.height
        );


        gl.uniform2f(
            resolutionLocation,
            canvas.width,
            canvas.height
        );

    }


    function animate(now) {

        if (document.hidden) {

            stopAnimation();

            return;

        }


        const elapsed = elapsedBeforePause +
            (now - startTime) / 1000;


        gl.uniform1f(timeLocation, elapsed);

        gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);


        animationFrame = requestAnimationFrame(animate);

    }


    function startAnimation() {

        if (animationFrame !== null || document.hidden) return;

        startTime = performance.now();

        animationFrame = requestAnimationFrame(animate);

    }


    function stopAnimation() {

        if (animationFrame !== null) {

            cancelAnimationFrame(animationFrame);

            animationFrame = null;


            elapsedBeforePause +=
                (performance.now() - startTime) / 1000;

        }

    }


    // EVENTS

    window.addEventListener("resize", resize);


    document.addEventListener("visibilitychange", () => {

        if (document.hidden) {

            stopAnimation();

        } else {

            startAnimation();

        }

    });


    // START

    resize();

    startAnimation();

})();