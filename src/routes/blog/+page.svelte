<script lang="ts">
    import { fade } from 'svelte/transition';
    import WorldMap from '../WorldMap.svelte'; // Adjusted path to go up one level
    import type { PageData } from './$types';

    export let data: PageData;
</script>

<div class="page-container" transition:fade>
    <header class="page-header">
        <h1>BLOG</h1>
    </header>
    
    <section class="map-section">
        <WorldMap 
            visitedCodes={data.travelLogs.visitedCodes} 
            locations={data.travelLogs.visitedLocations} 
            sectionIndex="01"
        />
    </section>

    <div class="content">
        <div class="blog-placeholder">
            <span class="tag">INDEX // POSTS</span>
            <p>Your blog posts will go here.</p>
        </div>
    </div>
</div>

<style>
    /* ... (Keep the styles from the previous message) ... */
</style>