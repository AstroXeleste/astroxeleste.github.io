<script lang="ts">
    import './layout.css';
    import { page } from '$app/stores';

    let { children } = $props();
    
    // Use the $derived rune instead of $:
    const isHomePage = $derived($page.url.pathname === '/');
</script>

<div class="app">
	{#if !isHomePage}
		<header class="site-header">
			<div class="header-content">
				<a href="/" class="logo">Home</a>
				<nav class="main-nav">
					<a href="/projects">Projects</a>
					<a href="/work">Work</a>
					<a href="/about">About</a>
					<a href="/blog">Blog</a>
					<a href="/contact">Contact</a>
					<a href = "/resume">Resume</a>
				</nav>
			</div>
		</header>
	{/if}

	<main>
		{@render children()}
	</main>
</div>

<style>
	.app {
		display: flex;
		flex-direction: column;
		min-height: 100vh;
		background: #030303;
	}

	.site-header {
		position: fixed;
		top: 0;
		left: 0;
		right: 0;
		z-index: 1000;
		background: rgba(3, 3, 3, 0.95);
		backdrop-filter: blur(12px);
		border-bottom: 1px solid #1a2a3a;
	}

	.header-content {
		max-width: 1400px;
		margin: 0 auto;
		padding: 20px 40px;
		display: flex;
		justify-content: space-between;
		align-items: center;
	}

	.logo {
		font-size: 1.5rem;
		font-weight: 900;
		color: #00ffcc;
		text-decoration: none;
		letter-spacing: -1px;
		transition: opacity 0.3s ease;
	}

	.logo:hover {
		opacity: 0.7;
	}

	.main-nav {
		display: flex;
		gap: 30px;
	}

	.main-nav a {
		color: #999;
		text-decoration: none;
		font-family: monospace;
		font-size: 0.85rem;
		text-transform: uppercase;
		letter-spacing: 1px;
		transition: color 0.3s ease;
		position: relative;
	}

	.main-nav a:hover {
		color: #00ffcc;
	}

	.main-nav a::after {
		content: '';
		position: absolute;
		bottom: -5px;
		left: 0;
		width: 0;
		height: 1px;
		background: #00ffcc;
		transition: width 0.3s ease;
	}

	.main-nav a:hover::after {
		width: 100%;
	}

	main {
		flex: 1;
		width: 100%;
		margin: 0;
		padding: 0;
	}

	/* Add padding to main content when header is visible */
	:global(body:has(.site-header)) main {
		padding-top: 80px;
	}

	@media (max-width: 768px) {
		.header-content {
			padding: 15px 20px;
		}

		.main-nav {
			gap: 15px;
		}

		.main-nav a {
			font-size: 0.75rem;
		}
	}
</style>