<script lang="ts">
    import { fade } from 'svelte/transition';
</script>

<div class="page-container" transition:fade>
    <header class="page-header">
        <h1>CONTACT</h1>
    </header>
    
    <div class="content">
        <p>Contact information will go here.</p>
    </div>
</div>

<style>
    .page-container {
        width: 100%;
        min-height: 100vh;
        background: #030303;
        color: #fff;
        padding: 40px;
    }
    
    .page-header {
        max-width: 1200px;
        margin: 0 auto 60px;
    }
    
    .back-link {
        color: #ff3366;
        text-decoration: none;
        font-family: monospace;
        font-size: 0.9rem;
        margin-bottom: 20px;
        display: inline-block;
    }
    
    .back-link:hover {
        text-decoration: underline;
    }
    
    h1 {
        font-size: 4rem;
        font-weight: 900;
        margin: 0;
        letter-spacing: -2px;
    }
    
    .content {
        max-width: 1200px;
        margin: 0 auto;
    }
</style>