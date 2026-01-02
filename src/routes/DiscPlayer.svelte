<script lang="ts">
    // PROPS PASSED FROM +page.svelte
    export let albumCover: string;
    export let artist: string;
    export let trackTitle: string;
    export let mini = false;     // Switches between hero and corner layout
    export let playing = false;  // Controls animation state
    export let rotation = 0;     // The synchronized angle from the parent
    export let toggle: () => void; // The shared play/pause function
</script>

<div class="player-container" class:mini class:is-playing={playing}>
    
    <div class="text-group">
        <h1 class="track-title">{trackTitle}</h1>
        <h2 class="artist-name">{artist}</h2>
    </div>

    <div class="visual-stack" on:click={toggle} role="button" tabindex="0">
        
        {#if !mini}
            <div class="vinyl-sleeve" class:sleeve-under={playing}>
                <div class="sleeve-cardboard">
                    <div class="art-frame">
                        <img src={albumCover} alt="Sleeve Cover" class="sleeve-art" />
                    </div>
                    <div class="ring-wear"></div>
                    <div class="cardboard-texture"></div>
                </div>
            </div>
        {/if}

        <div class="disc-wrapper" class:disc-active={playing}>
            <div 
                class="vinyl" 
                style="transform: rotate({rotation}deg);"
            >
                <div class="grooves"></div>
                <div class="vinyl-shine"></div>
                
                <div class="label-container">
                    <img src={albumCover} alt={trackTitle} class="album-art" />
                    <div class="spindle-hole"></div>
                </div>
            </div>
        </div>

        {#if !playing && !mini}
            <div class="play-hint">
                <div class="play-icon"></div>
            </div>
        {/if}
    </div>
</div>

<style>
    /* 1. COMPONENT WRAPPER */
    .player-container {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 2.5rem;
        user-select: none;
    }

    .visual-stack {
        position: relative;
        width: 420px;
        height: 420px;
        /* CRITICAL: Prevents the container from squishing the circle */
        flex-shrink: 0; 
        display: flex;
        justify-content: center;
        align-items: center;
        cursor: pointer;
        transform: rotate(-3deg);
        transition: transform 0.8s cubic-bezier(0.16, 1, 0.3, 1);
    }

    .is-playing .visual-stack {
        transform: rotate(0deg);
    }

    /* 2. ENVELOPE / SLEEVE */
    .vinyl-sleeve {
        position: absolute;
        inset: 0;
        z-index: 20;
        transition: all 0.9s cubic-bezier(0.16, 1, 0.3, 1);
    }

    .sleeve-cardboard {
        width: 100%;
        height: 100%;
        background: #121212;
        padding: 22px;
        box-sizing: border-box;
        box-shadow: 20px 20px 60px rgba(0,0,0,0.7);
        position: relative;
        overflow: hidden;
        border: 1px solid #222;
    }

    .art-frame {
        width: 100%;
        height: 100%;
        overflow: hidden;
        box-shadow: inset 0 0 15px #000;
    }

    .sleeve-art {
        width: 100%;
        height: 100%;
        object-fit: cover;
        opacity: 0.8;
    }

    .ring-wear {
        position: absolute;
        inset: 0;
        background: radial-gradient(circle, transparent 42%, rgba(255,255,255,0.04) 50%, transparent 60%);
        pointer-events: none;
    }

    .sleeve-under {
        transform: translateY(120px) scale(0.9);
        opacity: 0.15;
        z-index: 5;
    }

    /* 3. THE DISC */
    .disc-wrapper {
        position: absolute;
        width: 390px;
        height: 390px;
        z-index: 10;
        /* Start position: Peeking out the right */
        transform: translateX(50px); 
        transition: all 0.8s cubic-bezier(0.16, 1, 0.3, 1);
        display: flex;
        justify-content: center;
        align-items: center;
    }

    .disc-active {
        transform: translateX(0) translateY(-70px);
        z-index: 30;
    }

    .vinyl {
        width: 100%;
        height: 100%;
        /* FIXED: Forces the element to remain a perfect circle */
        aspect-ratio: 1 / 1; 
        background: #050505;
        border-radius: 50%;
        position: relative;
        box-shadow: 0 25px 50px rgba(0,0,0,0.8);
        overflow: hidden;
    }

    .grooves {
        position: absolute;
        inset: 0;
        background: repeating-radial-gradient(
            circle at center,
            #000 0px,
            #000 1px,
            #0d0d0d 2px,
            #000 3px
        );
        opacity: 0.8;
    }

    .vinyl-shine {
        position: absolute;
        inset: 0;
        background: conic-gradient(
            from 0deg,
            transparent 0deg,
            rgba(255,255,255,0.03) 45deg,
            transparent 90deg,
            rgba(255,255,255,0.03) 180deg,
            transparent 270deg
        );
    }

    .label-container {
        position: absolute;
        top: 50%; left: 50%;
        width: 33%; height: 33%;
        transform: translate(-50%, -50%);
        border-radius: 50%;
        border: 2px solid #000;
        overflow: hidden;
        z-index: 5;
    }

    .album-art { width: 100%; height: 100%; object-fit: cover; }

    .spindle-hole {
        position: absolute;
        top: 50%; left: 50%;
        width: 8px; height: 8px;
        background: #000;
        border-radius: 50%;
        transform: translate(-50%, -50%);
    }

    /* 4. MINI MODE (TRANSITIONED STATE) */
    .mini {
        flex-direction: row-reverse;
        gap: 1.2rem;
    }

    .mini .visual-stack {
        width: 90px;
        height: 90px;
        transform: none !important;
        flex: 0 0 90px;
    }

    .mini .disc-wrapper {
        width: 100%;
        height: 100%;
        transform: none !important;
        position: relative;
    }

    .mini .disc-active {
        transform: none !important;
    }

    .mini .track-title { font-size: 1.1rem; letter-spacing: 0; }
    .mini .artist-name { font-size: 0.65rem; }

    /* 5. TEXT STYLING */
    /* 5. TEXT STYLING */
    .text-group { 
        text-align: center; /* Changed from left to center */
        width: 100%; 
    }
    
    .track-title { 
        font-size: 3.2rem; 
        font-weight: 900; 
        margin: 0; 
        letter-spacing: -2px; 
        color: #fff; 
        line-height: 1; 
    }
    
    .artist-name { 
        font-size: 0.9rem; 
        color: #00ffcc; 
        font-family: monospace; 
        text-transform: uppercase; 
        margin: 0.5rem 0 0 0; 
        display: block; /* Ensures it takes up the full width for centering */
    }

    /* MINI OVERRIDE FOR TEXT */
    .mini .text-group {
        text-align: left; /* Keeps text aligned with the disc in the corner */
        width: auto;
    }

    .play-icon {
        width: 0; height: 0;
        border-style: solid;
        border-width: 15px 0 15px 25px;
        border-color: transparent transparent transparent rgba(255,255,255,0.5);
    }
</style>