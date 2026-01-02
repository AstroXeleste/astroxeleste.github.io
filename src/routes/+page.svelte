<script lang="ts">
    import type { PageData } from './$types';
    import DiscPlayer from './DiscPlayer.svelte';
    import { fly } from 'svelte/transition';
    import { onMount } from 'svelte';

    export let data: PageData;

    // --- SCROLL TRACKING ---
    let scrollY = 0;
    const threshold = 160; 
    
    // --- SHARED MASTER STATE ---
    let isPlaying = false; 
    let rotation = 0; // The single "Angle" for all discs on the page
    let audio: HTMLAudioElement;
    let crackle: HTMLAudioElement;

    // --- GLOBAL ANIMATION LOOP ---
    // This runs once at the page level to keep every disc in sync
    function animate() {
        if (isPlaying) {
            rotation = (rotation + 1.5) % 360;
        }
        requestAnimationFrame(animate);
    }

    onMount(() => {
        requestAnimationFrame(animate);
    });

    // Central toggle function passed to children
    function togglePlayback() {
        if (!audio || !crackle) return;

        if (isPlaying) {
            audio.pause();
            crackle.pause();
            isPlaying = false;
        } else {
            audio.play().catch(console.error);
            crackle.play().catch(console.error);
            isPlaying = true;
        }
    }

    $: isMini = scrollY > threshold;
</script>

<svelte:window bind:scrollY={scrollY} />

<audio bind:this={audio} src={data.currentTrack.audioSrc} loop></audio>
<audio bind:this={crackle} src="/vinyl-crackle.mp3" loop></audio>

<div class="full-page-container">
    
    {#if isMini}
        <div 
            class="mini-player-anchor" 
            transition:fly={{ y: -20, duration: 400 }}
        >
            <DiscPlayer 
                mini={true}
                playing={isPlaying}
                rotation={rotation}
                toggle={togglePlayback}
                albumCover={data.currentTrack.albumCover}
                artist={data.currentTrack.artist}
                trackTitle={data.currentTrack.trackTitle}
            />
        </div>
    {/if}

    <header class="hero-grid">
        <div class="column player-col">
            <div class="player-wrapper" style="opacity: {isMini ? 0 : 1}; pointer-events: {isMini ? 'none' : 'all'}">
                <DiscPlayer 
                    mini={false}
                    playing={isPlaying}
                    rotation={rotation}
                    toggle={togglePlayback}
                    albumCover={data.currentTrack.albumCover}
                    artist={data.currentTrack.artist}
                    trackTitle={data.currentTrack.trackTitle}
                />
            </div>
        </div>

        <div class="column intro-col">
            <div class="center-content">
                <div class="quote-box">
                    <blockquote>
                        "Design is not just what it looks like and feels like. Design is how it works."
                    </blockquote>
                    <cite>— Steve Jobs</cite>
                </div>
                <div class="hero-visual">
                    <div class="frame">
                        <img src="/airbus-a380.webp" alt="Engineering" />
                    </div>
                    <span class="meta">FIG.01 // SYSTEM_AERODYNAMICS</span>
                </div>
            </div>
        </div>

        <div class="column profile-col">
            <div class="context-top">
                <div class="frame small">
                    <img src="/interstellar-spaceship.jpg" alt="Atmosphere" />
                </div>
                <span class="meta">REF.09 // EXIT_VELOCITY</span>
            </div>
            <div class="profile-bottom">
                <div class="profile-card">
                    <div class="avatar">
                        <img src="/your-photo.webp" alt={data.profile.name} />
                        <div class="status-dot"></div>
                    </div>
                    <h2 class="name">
                        {data.profile.name.split(' ')[0]} <br/> 
                        {data.profile.name.split(' ')[1]}
                    </h2>
                    <span class="title">{data.profile.title}</span>
                </div>
            </div>
        </div>
    </header>

    <section class="identity-section">
        <div class="identity-grid">
            <div class="label-col">
                <span class="vertical-tag">01 // IDENTITY</span>
            </div>
            <div class="main-col">
                <h2 class="display-text">A CREATIVE DEVELOPER <br/> BUILDING AT THE EDGE.</h2>
                <p class="description">
                    I build high-performance digital interfaces that feel tactile and immersive. 
                    Specializing in motion, precision, and high-end aesthetic systems.
                </p>
            </div>
            <div class="skills-col">
                <span class="meta">CAPABILITIES</span>
                <ul class="skill-list">
                    {#each data.profile.capabilities as skill}
                        <li>{skill}</li>
                    {/each}
                </ul>
            </div>
        </div>
    </section>

    <section class="nav-grid">
        {#each data.navigation as item}
            <a href={item.url} class="nav-item" style="--accent: {item.color}">
                <span class="nav-label">{item.label}</span>
            </a>
        {/each}
    </section>

    <footer class="footer">
        <div class="line"></div>
        <div class="footer-meta">
            <span>© 2026 // SYSTEM_OVERRIDE</span>
            <span>STATUS: STABLE</span>
        </div>
    </footer>
</div>

<style>
    :root {
        --grid-line: #1a2a3a;
        --accent-green: #00ffcc;
    }

    :global(html, body) {
        margin: 0; padding: 0; background: #030303; color: #fff;
        font-family: 'Inter', sans-serif; overflow-x: hidden;
    }

    .full-page-container { width: 100vw; }

    /* Mini Player Anchor */
    .mini-player-anchor {
        position: fixed;
        top: 25px;
        left: 25px;
        z-index: 999;
        background: rgba(10, 10, 10, 0.9);
        backdrop-filter: blur(10px);
        padding: 12px;
        border-radius: 16px;
        border: 1px solid var(--grid-line);
        box-shadow: 0 15px 40px rgba(0,0,0,0.6);
    }

    /* Layout */
    .hero-grid {
        display: grid;
        grid-template-columns: 1fr 1.2fr 1fr;
        min-height: 90vh;
        border-bottom: 1px solid var(--grid-line);
    }

    .column {
        padding: 40px;
        border-right: 1px solid var(--grid-line);
        display: flex;
        flex-direction: column;
    }

    .player-col { justify-content: center; align-items: center; }
    .player-wrapper { transition: opacity 0.5s ease; width: 100%; }

    .intro-col { padding: 0; }
    .center-content { display: flex; flex-direction: column; height: 100%; }
    .quote-box { 
        padding: 60px 40px; border-bottom: 1px solid var(--grid-line); 
        flex: 1; display: flex; flex-direction: column; justify-content: center; 
    }
    blockquote { font-family: serif; font-style: italic; font-size: 1.5rem; color: #ccc; margin: 0 0 20px 0; }
    cite { font-family: monospace; color: var(--accent-green); font-size: 0.8rem; letter-spacing: 2px; }

    .hero-visual { padding: 40px; flex: 1; display: flex; flex-direction: column; justify-content: center; }
    .frame { width: 100%; border: 1px solid var(--grid-line); overflow: hidden; aspect-ratio: 16/9; }
    .frame img { width: 100%; height: 100%; object-fit: cover; filter: grayscale(1); opacity: 0.7; }
    .meta { font-family: monospace; font-size: 0.6rem; color: #444; margin-top: 10px; display: block; }

    .profile-col { border: none; padding: 0; }
    .context-top { padding: 40px; flex: 0.7; border-bottom: 1px solid var(--grid-line); }
    .profile-bottom { padding: 40px; flex: 1.3; display: flex; align-items: center; }
    
    .avatar { width: 120px; height: 120px; border-radius: 50%; border: 1px solid var(--grid-line); position: relative; margin-bottom: 25px; overflow: hidden; }
    .avatar img { width: 100%; height: 100%; object-fit: cover; }
    .status-dot { position: absolute; bottom: 10px; right: 10px; width: 12px; height: 12px; background: var(--accent-green); border-radius: 50%; box-shadow: 0 0 10px var(--accent-green); }

    .name { font-size: 3.5rem; font-weight: 900; line-height: 0.8; letter-spacing: -3px; text-transform: uppercase; margin: 0 0 10px 0; }
    .title { color: var(--accent-green); font-family: monospace; font-size: 0.8rem; }

    /* Identity Section */
    .identity-grid { display: grid; grid-template-columns: 80px 1.5fr 1fr; border-bottom: 1px solid var(--grid-line); }
    .label-col { border-right: 1px solid var(--grid-line); display: flex; justify-content: center; padding-top: 40px; }
    .vertical-tag { writing-mode: vertical-rl; transform: rotate(180deg); font-family: monospace; font-size: 0.7rem; color: #444; }
    .main-col { padding: 80px 40px; border-right: 1px solid var(--grid-line); }
    .display-text { font-size: 3rem; font-weight: 900; line-height: 1; letter-spacing: -2px; margin-bottom: 30px; }
    .description { font-size: 1.1rem; color: #777; line-height: 1.6; max-width: 500px; }
    .skills-col { padding: 80px 40px; }
    .skill-list { list-style: none; padding: 0; margin-top: 20px; }
    .skill-list li { padding: 12px 0; border-bottom: 1px solid #111; color: #555; font-size: 0.9rem; }

    /* Nav Grid */
    .nav-grid { display: grid; grid-template-columns: repeat(3, 1fr); border-bottom: 1px solid var(--grid-line); }
    .nav-item { 
        height: 250px; border-right: 1px solid var(--grid-line); display: flex; align-items: center; justify-content: center; 
        text-decoration: none; transition: 0.4s; 
    }
    .nav-label { font-size: 1.2rem; font-weight: 900; color: #222; text-transform: uppercase; letter-spacing: 4px; transition: 0.4s; }
    .nav-item:hover { background: #080808; }
    .nav-item:hover .nav-label { color: var(--accent); letter-spacing: 8px; }

    /* Footer */
    .footer { padding: 40px; }
    .line { width: 100%; height: 1px; background: var(--grid-line); margin-bottom: 20px; }
    .footer-meta { display: flex; justify-content: space-between; font-family: monospace; font-size: 0.6rem; color: #333; }

    @media (max-width: 1100px) {
        .hero-grid, .identity-grid, .nav-grid { grid-template-columns: 1fr; }
        .column, .main-col, .label-col { border-right: none; border-bottom: 1px solid var(--grid-line); }
    }
</style>