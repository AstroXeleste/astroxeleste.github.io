<script lang="ts">
    import Map from './Map.svelte';

    // Data passed from +page.svelte (fed by +page.ts)
    export let visitedCodes: string[] = [];
    export let locations: Array<{id: string; name: string; lat?: number; lng?: number; image?: string}> = [];
    export let sectionIndex: string = "02";
</script>

<div class="map-section-container">
    <div class="map-header">
        <div class="header-main">
            <span class="tag">{sectionIndex} // GEOGRAPHY</span>
            <h3 class="map-title">COORDINATES & LOGS</h3>
        </div>
        <div class="status-indicator">
            <span class="pulse-dot"></span>
            SYSTEM LIVE // SCANNING_GLOBAL
        </div>
    </div>
    
    <div class="visual-viewport">
        <Map {locations} />
        
        <div class="map-overlay top-right">
            <div class="data-box">
                <span class="label">NODE_COUNT</span>
                <span class="value">{locations.length}</span>
            </div>
        </div>
        
        <div class="corner-accents">
            <div class="tl"></div><div class="tr"></div>
            <div class="bl"></div><div class="br"></div>
        </div>
    </div>

    <div class="location-footer">
        <div class="log-grid">
            {#each visitedCodes as code}
                <div class="log-item">
                    <span class="code">{code}</span>
                    <span class="status">LOGGED</span>
                </div>
            {/each}
        </div>
    </div>
</div>

<style>
    .map-section-container {
        padding: 60px 40px;
        background: #030303;
        border-bottom: 1px solid var(--grid-blue);
    }

    .map-header {
        display: flex;
        justify-content: space-between;
        align-items: flex-end;
        margin-bottom: 2rem;
    }

    .tag { font-family: monospace; color: var(--ui-accent); font-size: 0.7rem; }
    .map-title { font-size: 1.5rem; font-weight: 900; margin-top: 0.5rem; letter-spacing: 2px; }

    .status-indicator {
        font-family: monospace;
        font-size: 0.6rem;
        color: #444;
        display: flex;
        align-items: center;
        gap: 8px;
    }

    .pulse-dot {
        width: 6px;
        height: 6px;
        background: var(--ui-accent);
        border-radius: 50%;
        animation: blink 1.5s infinite;
    }

    .visual-viewport {
        width: 100%;
        aspect-ratio: 21 / 9;
        border: 1px solid var(--grid-blue);
        position: relative;
        background: #050505;
    }

    /* Overlay Data Boxes */
    .data-box {
        background: rgba(26, 42, 58, 0.8);
        border: 1px solid var(--grid-blue);
        padding: 10px 15px;
        display: flex;
        flex-direction: column;
        top: 20px;
        right: 20px;
        position: absolute;
        z-index: 1000;
        pointer-events: none;
    }

    .data-box .label { font-size: 0.5rem; color: var(--ui-accent); font-family: monospace; }
    .data-box .value { font-size: 1.2rem; font-weight: bold; font-family: monospace; }

    /* Location Footer */
    .location-footer {
        margin-top: 1.5rem;
    }

    .log-grid {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(100px, 1fr));
        gap: 1px;
        background: var(--grid-blue);
        border: 1px solid var(--grid-blue);
    }

    .log-item {
        background: #030303;
        padding: 10px;
        display: flex;
        justify-content: space-between;
        align-items: center;
    }

    .log-item .code { font-family: monospace; font-size: 0.8rem; color: #fff; }
    .log-item .status { font-family: monospace; font-size: 0.5rem; color: #333; }

    @keyframes blink {
        0%, 100% { opacity: 0.2; }
        50% { opacity: 1; }
    }

    /* Corner Styling */
    .corner-accents div {
        position: absolute; width: 10px; height: 10px;
        border: 2px solid var(--ui-accent); z-index: 1001; pointer-events: none;
    }
    .tl { top: -1px; left: -1px; border-right: none !important; border-bottom: none !important; }
    .tr { top: -1px; right: -1px; border-left: none !important; border-bottom: none !important; }
    .bl { bottom: -1px; left: -1px; border-right: none !important; border-top: none !important; }
    .br { bottom: -1px; right: -1px; border-left: none !important; border-top: none !important; }
</style>