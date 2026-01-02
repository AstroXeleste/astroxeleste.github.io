<script lang="ts">
    import { onMount, onDestroy } from 'svelte';
    import 'leaflet/dist/leaflet.css';
    import type * as LType from 'leaflet';

    export let locations: Array<{id: string; name: string; lat?: number; lng?: number; image?: string}> = [];
    export let activeCodes: string[] = [];

    let mapElement: HTMLElement;
    let map: LType.Map;
    let L: typeof LType;
    let hoveredImage: string | null = null;
    let mouseX = 0;
    let mouseY = 0;

    // Mapping to help the GeoJSON match your Page IDs
    const stateNameToCode: Record<string, string> = {
        "Alabama": "AL", "Alaska": "AK", "Arizona": "AZ", "Arkansas": "AR", "California": "CA",
        "Colorado": "CO", "Connecticut": "CT", "Delaware": "DE", "Florida": "FL", "Georgia": "GA",
        "Hawaii": "HI", "Idaho": "ID", "Illinois": "IL", "Indiana": "IN", "Iowa": "IA",
        "Kansas": "KS", "Kentucky": "KY", "Louisiana": "LA", "Maine": "ME", "Maryland": "MD",
        "Massachusetts": "MA", "Michigan": "MI", "Minnesota": "MN", "Mississippi": "MS", "Missouri": "MO",
        "Montana": "MT", "Nebraska": "NE", "Nevada": "NV", "New Hampshire": "NH", "New Jersey": "NJ",
        "New Mexico": "NM", "New York": "NY", "North Carolina": "NC", "North Dakota": "ND", "Ohio": "OH",
        "Oklahoma": "OK", "Oregon": "OR", "Pennsylvania": "PA", "Rhode Island": "RI", "South Carolina": "SC",
        "South Dakota": "SD", "Tennessee": "TN", "Texas": "TX", "Utah": "UT", "Vermont": "VT",
        "Virginia": "VA", "Washington": "WA", "West Virginia": "WV", "Wisconsin": "WI", "Wyoming": "WY"
    };

    const codeToCoords: Record<string, [number, number]> = {
        "NYC": [40.7128, -74.0060], "CDG": [48.8566, 2.3522], "MUC": [48.1351, 11.5820],
        "TKY": [35.6762, 139.6503], "SFO": [37.7749, -122.4194]
    };

    function findLocation(feature: any) {
        if (!feature?.properties) return null;
        const p = feature.properties;

        // Extract potential identifiers
        const geoName = p.name || p.NAME || "";
        const geoId = p.ISO_A3 || p.iso_a3 || p.postal || p.STUSPS || "";
        
        // Try to match by code (e.g., "NY") or translate name to code (e.g., "New York" -> "NY")
        const normalizedCode = stateNameToCode[geoName] || geoId;

        return locations.find(loc => loc.id === normalizedCode || loc.id === geoName);
    }

    function getStyle(feature: any) {
        const isUsaMain = feature?.properties?.ISO_A3 === 'USA' || feature?.properties?.name === 'United States of America';
        const loc = findLocation(feature);
        const isVisited = !!loc;

        if (isUsaMain) return { fillOpacity: 0, color: '#2a3a4a', weight: 0.5, opacity: 0.5 };

        return {
            fillColor: isVisited ? '#1e40af' : 'transparent',
            fillOpacity: isVisited ? 0.6 : 0,
            color: isVisited ? '#3b82f6' : '#2a3a4a',
            weight: isVisited ? 1.5 : 0.5,
            opacity: isVisited ? 1 : 0.3,
            className: isVisited ? 'lit-region' : ''
        };
    }

    onMount(async () => {
        const leaflet = await import('leaflet');
        L = leaflet;

        map = L.map(mapElement, {
            center: [38, -98],
            zoom: 3,
            minZoom: 2,
            maxBounds: [[-85, -180], [85, 180]],
            maxBoundsViscosity: 1.0,
            zoomControl: false,
            attributionControl: false
        });

        const tiles = L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png').addTo(map);
        tiles.getContainer()!.style.filter = 'hue-rotate(210deg) brightness(0.9) contrast(1.1) saturate(0.7)';

        try {
            // WORLD
            const worldRes = await fetch('https://raw.githubusercontent.com/datasets/geo-boundaries-world-110m/master/countries.geojson');
            const worldData = await worldRes.json();
            L.geoJSON(worldData, {
                style: getStyle,
                onEachFeature: (f, layer) => {
                    const loc = findLocation(f);
                    if (loc) layer.on({ 
                        mouseover: () => { if (loc.image) hoveredImage = loc.image; }, 
                        mouseout: () => { hoveredImage = null; } 
                    });
                }
            }).addTo(map);

            // STATES
            const statesRes = await fetch('https://raw.githubusercontent.com/PublicaMundi/MappingAPI/master/data/geojson/us-states.json');
            const statesData = await statesRes.json();
            L.geoJSON(statesData, {
                style: getStyle,
                onEachFeature: (f, layer) => {
                    const loc = findLocation(f);
                    if (loc) layer.on({ 
                        mouseover: () => { if (loc.image) hoveredImage = loc.image; }, 
                        mouseout: () => { hoveredImage = null; } 
                    });
                }
            }).addTo(map);
        } catch (e) { console.error(e); }

        const icon = L.divIcon({ className: 'pin-container', html: `<div class="pin-dot"></div>`, iconSize: [10, 10] });
        activeCodes.forEach(code => {
            if (codeToCoords[code]) L.marker(codeToCoords[code], { icon, interactive: false }).addTo(map);
        });
    });

    onDestroy(() => { if (map) map.remove(); });
</script>

<svelte:window on:mousemove={(e) => { mouseX = e.clientX; mouseY = e.clientY; }} />

<div class="map-viewport">
    <div bind:this={mapElement} class="leaflet-container"></div>
    <div class="map-controls">
        <button on:click={() => map?.zoomIn()}>+</button>
        <button on:click={() => map?.zoomOut()}>−</button>
    </div>
    {#if hoveredImage}
        <div class="photo-preview" style="left: {mouseX + 25}px; top: {mouseY + 25}px;">
            <div class="preview-frame"><img src={hoveredImage} alt="Travel preview" /></div>
        </div>
    {/if}
</div>

<style>
    .map-viewport { width: 100%; height: 100%; position: relative; background: #080c14; overflow: hidden; }
    .leaflet-container { width: 100%; height: 100%; background: transparent !important; }
    .map-controls { position: absolute; bottom: 40px; right: 40px; display: flex; flex-direction: column; gap: 8px; z-index: 1000; }
    .map-controls button { width: 42px; height: 42px; background: rgba(10, 26, 47, 0.85); border: 1px solid #3b82f6; color: #3b82f6; font-family: monospace; cursor: pointer; backdrop-filter: blur(8px); }
    :global(.pin-dot) { width: 6px; height: 6px; background: #00ffcc; border-radius: 50%; border: 1.5px solid white; box-shadow: 0 0 8px #00ffcc; }
    .photo-preview { position: fixed; width: 240px; pointer-events: none; z-index: 9999; border: 1px solid #3b82f6; background: #000; padding: 4px; box-shadow: 0 20px 40px rgba(0,0,0,0.9); }
    .preview-frame { width: 100%; aspect-ratio: 3/2; overflow: hidden; }
    .preview-frame img { width: 100%; height: 100%; object-fit: cover; }
    :global(.lit-region) { cursor: pointer; transition: fill-opacity 0.2s; }
</style>