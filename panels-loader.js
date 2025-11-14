// ============================================
// PANEL LOADING SYSTEM
// ============================================

// Mapping of panel IDs to their HTML file paths
const panelFiles = {
    'data-ingestion': 'panels/data-ingestion.html',
    'integration': 'panels/integration.html',
    'vector-db': 'panels/vector-db.html',
    'graph-db': 'panels/graph-db.html',
    'models': 'panels/models.html',
    'rag': 'panels/rag.html',
    'graphrag': 'panels/graphrag.html',
    'autocomplete': 'panels/autocomplete.html',
    'boosting': 'panels/boosting.html',
    'image-search': 'panels/image-search.html',
    'facets': 'panels/facets.html',
    'copilot': 'panels/copilot.html',
    'recommendation': 'panels/recommendation.html',
    'voice': 'panels/voice.html',
    'analytics': 'panels/analytics.html',
    'ab-testing': 'panels/ab-testing.html'
};

// Cache for loaded panels
const panelCache = {};

// Load panel content from HTML file
async function loadPanelContent(panelId) {
    // Check if already cached
    if (panelCache[panelId]) {
        return panelCache[panelId];
    }
    
    const filePath = panelFiles[panelId];
    if (!filePath) {
        console.error(`No file mapping found for panel: ${panelId}`);
        return `<div class="panel-header"><h2>Panel Not Found</h2></div><p>Could not find panel: ${panelId}</p>`;
    }
    
    try {
        const response = await fetch(filePath);
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        const content = await response.text();
        
        // Cache the content
        panelCache[panelId] = content;
        return content;
    } catch (error) {
        console.error(`Error loading panel ${panelId}:`, error);
        return `<div class="panel-header"><h2>Error Loading Panel</h2></div><p>Could not load ${panelId}: ${error.message}</p>`;
    }
}

// Enhanced showPanel function with dynamic loading
async function showPanelDynamic(panelId) {
    // Hide all panels
    document.querySelectorAll('.content-panel').forEach(panel => {
        panel.classList.remove('active');
    });
    
    // Remove active class from all tree items
    document.querySelectorAll('.tree-item').forEach(item => {
        item.classList.remove('active');
    });
    
    // Get or create panel element
    let panelElement = document.getElementById(panelId);
    
    // If panel doesn't exist or is empty, create it and load content
    if (!panelElement || panelElement.innerHTML.trim() === '') {
        if (!panelElement) {
            panelElement = document.createElement('div');
            panelElement.id = panelId;
            panelElement.className = 'content-panel';
            document.querySelector('.main-content').appendChild(panelElement);
        }
        
        // Show loading state
        panelElement.innerHTML = `
            <div class="panel-header">
                <div class="panel-icon">⏳</div>
                <h2>Loading...</h2>
            </div>
            <p style="color: var(--text-dark);">Please wait while we load the content...</p>
        `;
        panelElement.classList.add('active');
        
        // Load the actual content
        const content = await loadPanelContent(panelId);
        panelElement.innerHTML = content;
    } else {
        // Panel already exists, just show it
        panelElement.classList.add('active');
    }
    
    // Add active class to clicked item
    if (event && event.currentTarget) {
        event.currentTarget.classList.add('active');
    }
    
    // Execute panel-specific initialization
    initializePanelFeatures(panelId);
}

// Initialize panel-specific features after loading
function initializePanelFeatures(panelId) {
    switch(panelId) {
        case 'analytics':
            setTimeout(() => {
                drawLineChart();
            }, 100);
            break;
        case 'autocomplete':
            // Autocomplete is initialized via oninput attribute
            break;
        case 'copilot':
            // Copilot chat is ready
            break;
        // Add more panel-specific initialization as needed
    }
}

// Preload panels on page load for better performance
async function preloadPanels() {
    // Preload the first panel (data-ingestion)
    const firstPanelId = 'data-ingestion';
    const panelElement = document.getElementById(firstPanelId);
    if (panelElement && panelFiles[firstPanelId]) {
        const content = await loadPanelContent(firstPanelId);
        panelElement.innerHTML = content;
    }
}

// Replace the original showPanel function
window.showPanel = showPanelDynamic;

