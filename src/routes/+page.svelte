<script lang="ts">
	import type { PageData } from './$types';
	import DiscPlayer from './DiscPlayer.svelte';
	import { fly, fade } from 'svelte/transition';
	import { onMount } from 'svelte';

	export let data: PageData;

	let scrollY = 0;
	const threshold = 160;

	let isPlaying = false;
	let rotation = 0;
	let volume = 0.7;

	let audio: HTMLAudioElement;
	let crackle: HTMLAudioElement;

	function animate() {
		if (isPlaying) {
			rotation = (rotation + 1.5) % 360;
		}
		requestAnimationFrame(animate);
	}

	onMount(() => {
		requestAnimationFrame(animate);
	});

	$: if (audio && crackle) {
		audio.volume = volume;
		crackle.volume = volume * 0.35;
	}

	function togglePlayback() {
		if (!audio || !crackle) return;
		isPlaying
			? (audio.pause(), crackle.pause(), (isPlaying = false))
			: (audio.play(), crackle.play(), (isPlaying = true));
	}

	$: isMini = scrollY > threshold;
</script>

<svelte:window bind:scrollY />

<audio bind:this={audio} src={data.currentTrack.audioSrc} loop></audio>
<audio bind:this={crackle} src="/vinyl-crackle.mp3" loop></audio>

<div class="full-page-container">
	{#if isMini}
		<div class="mini-player-anchor" transition:fly={{ y: -20, duration: 400 }}>
			<div class="mini-controls-wrapper">
				<DiscPlayer
					mini={true}
					playing={isPlaying}
					{rotation}
					toggle={togglePlayback}
					albumCover={data.currentTrack.albumCover}
					artist={data.currentTrack.artist}
					trackTitle={data.currentTrack.trackTitle}
				/>
				<div class="volume-ui mini-vol" transition:fade>
					<span class="vol-label">VOL</span>
					<input
						type="range"
						min="0"
						max="1"
						step="0.01"
						bind:value={volume}
						class="volume-slider"
					/>
				</div>
			</div>
		</div>
	{/if}

	<header class="hero-grid">
		<div class="column player-col">
			<div
				class="player-wrapper"
				style="opacity: {isMini ? 0 : 1}; pointer-events: {isMini ? 'none' : 'all'}"
			>
				<DiscPlayer
					mini={false}
					playing={isPlaying}
					{rotation}
					toggle={togglePlayback}
					albumCover={data.currentTrack.albumCover}
					artist={data.currentTrack.artist}
					trackTitle={data.currentTrack.trackTitle}
				/>
				<div class="volume-ui large-vol">
					<span class="vol-label">VOLUME_CONTROL</span>
					<input
						type="range"
						min="0"
						max="1"
						step="0.01"
						bind:value={volume}
						class="volume-slider"
					/>
					<span class="vol-percent">{Math.round(volume * 100)}%</span>
				</div>
			</div>
		</div>

		<div class="column intro-col">
			<div class="center-content">
				<div class="quote-box">
					<blockquote>"Design is not just what it looks like... it's how it works."</blockquote>
					<div class="cite-wrapper">
						<div class="cite-line"></div>
						<cite>STEVE JOBS // ENGINEERED_ART</cite>
					</div>
				</div>
				<div class="hero-visual">
					<div class="frame">
						<img src="/airbus-a380.webp" alt="Visual" />
						<div class="scanline"></div>
					</div>
					<div class="meta-row">
						<span class="meta">FIG.01 // SYSTEM_AERO</span>
						<span class="meta">STABILITY: NOMINAL</span>
					</div>
				</div>
			</div>
		</div>

		<div class="column profile-col">
			<div class="context-top">
				<div class="frame small"><img src="/interstellar-spaceship.jpg" alt="Space" /></div>
				<span class="meta">REF.09 // EXIT_VELOCITY</span>
			</div>
			<div class="profile-bottom">
				<div class="profile-card">
					<div class="text-content">
						<h2 class="name">CREATIVE <br /> DEVELOPER</h2>
						<span class="title">LEVEL_04 // SYSTEMS_ARCHITECT</span>
					</div>
					<div class="avatar">
						<img src="/your-photo.webp" alt="Profile" />
						<div class="status-dot"></div>
					</div>
				</div>
			</div>
		</div>
	</header>

	<section class="identity-section">
		<div class="identity-grid">
			<div class="label-col"><span class="vertical-tag">01 // IDENTITY</span></div>
			<div class="main-col">
				<h2 class="display-text">BUILDING AT THE EDGE OF THE WEB.</h2>
				<p class="description">
					I specialize in high-fidelity interfaces and tactile digital motion.
				</p>
			</div>
			<div class="skills-col">
				<span class="meta">CAPABILITIES</span>
				<ul class="skill-list">
					<li>SVELTEKIT / TYPESCRIPT</li>
					<li>GLSL / SHADERS</li>
					<li>MOTION DESIGN</li>
				</ul>
			</div>
		</div>
	</section>

	<section class="nav-grid">
		{#each data.navigation as item, i}
			<a href={item.url} class="nav-item" style="--accent: {item.color}">
				<div class="nav-content">
					<span class="nav-number">0{i + 2}</span>
					<span class="nav-label">{item.label}</span>
				</div>
				<div class="nav-hover-bar"></div>
			</a>
		{/each}
	</section>

	<footer class="footer">
		<div class="footer-line"></div>
		<div class="footer-meta">
			<span>© 2026 // SYSTEM_OVERRIDE</span>
			<span>STATUS: STABLE</span>
		</div>
	</footer>
</div>

<style>
	/* USING YOUR EXACT STYLE BOX */
	:root {
		--grid-line: #1a2a3a;
		--accent-green: #00ffcc;
	}

	:global(html, body) {
		margin: 0;
		padding: 0;
		background: #030303;
		color: #fff;
		font-family: 'Inter', sans-serif;
		overflow-x: hidden;
	}

	/* CORE GRID */
	.hero-grid {
		display: grid;
		grid-template-columns: 1fr 1.2fr 1fr;
		min-height: 95vh;
		border-bottom: 1px solid var(--grid-line);
	}
	.column {
		display: flex;
		flex-direction: column;
		border-right: 1px solid var(--grid-line);
	}
	.profile-col {
		border-right: none;
	}

	/* PROFILE COLUMN SPECIFIC (Restored logic for top/bottom split) */
	.context-top {
		padding: 40px;
		border-bottom: 1px solid var(--grid-line);
		flex: 0.6;
	}
	.profile-bottom {
		padding: 40px;
		flex: 1.4;
		display: flex;
		align-items: center;
	}

    .profile-card {
    display: flex;
    align-items: center;
    gap: 30px; /* space between text and avatar */
}

.profile-card .text-content {
    display: flex;
    flex-direction: column;
    justify-content: center;
}

.avatar {
    width: 120px;
    height: 120px;
    border-radius: 50%;
    border: 1px solid var(--grid-line);
    position: relative;
    overflow: hidden;
    flex-shrink: 0; /* prevents shrinking on small screens */
}

.status-dot {
    position: absolute;
    bottom: 10px;
    right: 10px;
    width: 12px;
    height: 12px;
    background: var(--accent-green);
    border-radius: 50%;
    box-shadow: 0 0 10px var(--accent-green);
}
	.avatar img {
		width: 100%;
		height: 100%;
		object-fit: cover;
	}
	.name {
		font-size: 2.8rem;
		line-height: 0.85;
		font-weight: 900;
		letter-spacing: -2px;
		margin: 0;
	}
	.title {
		font-family: monospace;
		font-size: 0.7rem;
		color: var(--accent-green);
		margin-top: 10px;
		display: block;
	}

	/* NAVIGATION GRID STYLES */
	.nav-grid {
		display: grid;
		grid-template-columns: repeat(3, 1fr);
		width: 100%;
	}
	.nav-item {
		height: 280px;
		border-right: 1px solid var(--grid-line);
		border-bottom: 1px solid var(--grid-line);
		display: flex;
		flex-direction: column;
		justify-content: flex-end;
		padding: 40px;
		text-decoration: none;
		position: relative;
		overflow: hidden;
		transition: background 0.3s ease;
	}
	.nav-item:last-child {
		border-right: none;
	}
	.nav-content {
		display: flex;
		flex-direction: column;
		gap: 10px;
		z-index: 2;
	}
	.nav-number {
		font-family: monospace;
		font-size: 0.8rem;
		color: #444;
	}
	.nav-label {
		font-size: 1.8rem;
		font-weight: 900;
		color: #fff;
		text-transform: uppercase;
		letter-spacing: -1px;
		transition:
			transform 0.4s cubic-bezier(0.16, 1, 0.3, 1),
			color 0.3s;
	}
	.nav-hover-bar {
		position: absolute;
		bottom: 0;
		left: 0;
		right: 0;
		height: 0px;
		background: var(--accent);
		transition: height 0.3s ease;
	}
	.nav-item:hover .nav-hover-bar {
		height: 4px;
	}
	.nav-item:hover .nav-label {
		color: var(--accent);
		transform: translateY(-5px);
	}

	/* FOOTER */
	.footer {
		padding: 40px;
	}
	.footer-line {
		width: 100%;
		height: 1px;
		background: var(--grid-line);
		margin-bottom: 20px;
	}
	.footer-meta {
		display: flex;
		justify-content: space-between;
		font-family: monospace;
		font-size: 0.6rem;
		color: #333;
	}

	/* PRESERVED STYLES */
	.intro-col {
		padding: 0;
	}
	.center-content {
		display: flex;
		flex-direction: column;
		height: 100%;
	}
	.quote-box {
		padding: 80px 50px;
		border-bottom: 1px solid var(--grid-line);
		flex: 1.2;
		display: flex;
		flex-direction: column;
		justify-content: center;
	}
	blockquote {
		font-family: serif;
		font-style: italic;
		font-size: 1.5rem;
		color: #efefef;
		line-height: 1.3;
	}
	.cite-wrapper {
		display: flex;
		align-items: center;
		gap: 15px;
		margin-top: 25px;
	}
	.cite-line {
		width: 30px;
		height: 1px;
		background: var(--accent-green);
	}
	cite {
		font-family: monospace;
		color: var(--accent-green);
		font-size: 0.7rem;
		letter-spacing: 2px;
	}

	.hero-visual {
		padding: 50px;
		flex: 1;
	}
	.frame {
		width: 100%;
		border: 1px solid var(--grid-line);
		overflow: hidden;
		aspect-ratio: 16/9;
		position: relative;
	}
	.frame.small {
		aspect-ratio: 4/3;
	} /* Added for the spaceship image */
	.frame img {
		width: 100%;
		height: 100%;
		object-fit: cover;
		filter: grayscale(1);
		opacity: 0.6;
	}
	.scanline {
		position: absolute;
		inset: 0;
		background: linear-gradient(to bottom, transparent 50%, rgba(0, 0, 0, 0.1) 50%);
		background-size: 100% 4px;
		pointer-events: none;
	}

	.identity-grid {
		display: grid;
		grid-template-columns: 80px 1.5fr 1fr;
		border-bottom: 1px solid var(--grid-line);
	}
	.label-col {
		border-right: 1px solid var(--grid-line);
		display: flex;
		justify-content: center;
		padding-top: 40px;
	}
	.vertical-tag {
		writing-mode: vertical-rl;
		transform: rotate(180deg);
		font-family: monospace;
		font-size: 0.65rem;
		color: #444;
	}
	.main-col {
		padding: 80px 60px;
		border-right: 1px solid var(--grid-line);
	}
	.display-text {
		font-size: 3rem;
		font-weight: 900;
		line-height: 1;
		letter-spacing: -2px;
	}

	.skills-col {
		padding: 80px 40px;
	}
	.skill-list {
		list-style: none;
		padding: 0;
		margin-top: 20px;
	}
	.skill-list li {
		font-family: monospace;
		font-size: 0.75rem;
		color: #666;
		padding: 5px 0;
		border-bottom: 1px solid #111;
	}

	.player-col {
		padding: 40px;
		justify-content: center;
		align-items: center;
	}
	.player-wrapper {
		display: flex;
		flex-direction: column;
		align-items: center;
		width: 100%;
	}
	.volume-ui {
		display: flex;
		align-items: center;
		gap: 15px;
		margin-top: 40px;
	}
	.volume-slider {
		-webkit-appearance: none;
		width: 160px;
		height: 1px;
		background: #333;
		outline: none;
	}
	.volume-slider::-webkit-slider-thumb {
		-webkit-appearance: none;
		width: 10px;
		height: 10px;
		background: var(--accent-green);
		border-radius: 50%;
	}

	.mini-player-anchor {
		position: fixed;
		top: 25px;
		left: 25px;
		z-index: 1000;
		background: rgba(5, 5, 5, 0.9);
		backdrop-filter: blur(10px);
		padding: 15px;
		border-radius: 12px;
		border: 1px solid var(--grid-line);
	}

	.meta {
		font-family: monospace;
		font-size: 0.6rem;
		color: #444;
		letter-spacing: 1px;
		margin-top: 10px;
		display: block;
	}
	.meta-row {
		display: flex;
		justify-content: space-between;
		margin-top: 10px;
	}

	@media (max-width: 1100px) {
		.hero-grid,
		.identity-grid,
		.nav-grid {
			grid-template-columns: 1fr;
		}
		.nav-item {
			border-right: none;
			height: 200px;
		}
		.column {
			border-right: none;
		}
	}
</style>
