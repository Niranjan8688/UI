// ============================================
// LOGIN & AUTHENTICATION
// ============================================

function handleLogin(event) {
    event.preventDefault();
    
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;
    
    // Simulate login (accepts any credentials for demo)
    if (username && password) {
        // Add loading state
        const loginBtn = event.target.querySelector('.login-btn');
        const originalText = loginBtn.textContent;
        loginBtn.textContent = 'Logging in...';
        loginBtn.disabled = true;
        
        // Simulate authentication delay
        setTimeout(() => {
            // Hide login screen
            document.getElementById('loginScreen').classList.add('hidden');
            
            // Show main application
            document.getElementById('appContainer').classList.add('visible');
            
            // Optional: Show welcome message
            //showAlert(`Welcome to Quantum AI, ${username}!`);
        }, 1000);
    }
    
    return false;
}

function handleLogout() {
    if (confirm('Are you sure you want to logout?')) {
        // Hide main application
        document.getElementById('appContainer').classList.remove('visible');
        
        // Show login screen
        document.getElementById('loginScreen').classList.remove('hidden');
        
        // Reset form
        document.getElementById('username').value = '';
        document.getElementById('password').value = '';
        
        // Reset login button
        const loginBtn = document.querySelector('.login-btn');
        loginBtn.textContent = 'Login';
        loginBtn.disabled = false;
    }
}

// ============================================
// NAVIGATION & SIDEBAR
// ============================================

function toggleCategory(element) {
    element.classList.toggle('expanded');
    const items = element.nextElementSibling;
    items.classList.toggle('show');
}

function showPanel(panelId) {
    // Hide all panels
    document.querySelectorAll('.content-panel').forEach(panel => {
        panel.classList.remove('active');
    });
    
    // Remove active class from all tree items
    document.querySelectorAll('.tree-item').forEach(item => {
        item.classList.remove('active');
    });
    
    // Show selected panel
    document.getElementById(panelId).classList.add('active');
    
    // Add active class to clicked item
    event.currentTarget.classList.add('active');
    
    // Draw analytics chart if analytics panel is shown
    if (panelId === 'analytics') {
        setTimeout(() => {
            drawLineChart();
        }, 100);
    }
}

// ============================================
// UI INTERACTIONS
// ============================================

function toggleSwitch(element) {
    element.classList.toggle('active');
}

function showAlert(message) {
    alert(message);
}

function updateBoostValue(slider, field) {
    const value = slider.value;
    slider.previousElementSibling.querySelector('small').textContent = `Weight: ${value}x`;
}

// ============================================
// INTEGRATION MANAGEMENT
// ============================================

function showIntegrationDetail(integrationType) {
    // Hide all integration details
    document.querySelectorAll('.integration-detail').forEach(detail => {
        detail.style.display = 'none';
    });
    
    // Show the selected integration detail
    const detailElement = document.getElementById(`${integrationType}-details`);
    const containerElement = document.getElementById('integration-details');
    
    if (detailElement) {
        containerElement.style.display = 'block';
        detailElement.style.display = 'block';
        
        // Scroll to the details section
        detailElement.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
}

// ============================================
// RAG SEARCH
// ============================================

function simulateRAG() {
    const input = document.getElementById('rag-input').value;
    const resultDiv = document.getElementById('rag-result');
    const answerDiv = document.getElementById('rag-answer');
    
    if (input.trim()) {
        resultDiv.style.display = 'block';
        answerDiv.textContent = `Based on your query "${input}", I found relevant information from 3 documents in the knowledge base. The answer suggests that our platform offers comprehensive search capabilities with AI-powered features including semantic search, personalization, and multi-modal support. For more details, please refer to the documentation sections on RAG implementation and vector embeddings.`;
    }
}

// ============================================
// AUTOCOMPLETE
// ============================================

function showAutocomplete(value) {
    const resultsDiv = document.getElementById('autocomplete-results');
    
    if (value.length > 0) {
        const suggestions = [
            '📱 ' + value + ' - smartphones',
            '💻 ' + value + ' - laptops',
            '🎧 ' + value + ' - accessories',
            '⌚ ' + value + ' - wearables',
            '📷 ' + value + ' - cameras'
        ];
        
        resultsDiv.innerHTML = suggestions.map(s => 
            `<div style="padding: 12px; background: white; margin-bottom: 5px; border-radius: 8px; cursor: pointer; border-left: 3px solid var(--accent-green);" onmouseover="this.style.background='var(--bg-light)'" onmouseout="this.style.background='white'">${s}</div>`
        ).join('');
    } else {
        resultsDiv.innerHTML = '';
    }
}

// ============================================
// IMAGE SEARCH
// ============================================

function simulateImageSearch() {
    const resultsDiv = document.getElementById('image-results');
    const colors = ['#81c784', '#64b5f6', '#ffb74d', '#e57373', '#9575cd', '#4db6ac'];
    
    resultsDiv.innerHTML = colors.map(color => 
        `<div style="background: ${color}; height: 150px; border-radius: 12px; display: flex; align-items: center; justify-content: center; color: white; font-size: 24px;">🖼️</div>`
    ).join('');
}

// ============================================
// VOICE INTEGRATION
// ============================================

let voiceActive = false;

function toggleVoice() {
    const btn = document.getElementById('voice-btn');
    const status = document.getElementById('voice-status');
    const transcript = document.getElementById('voice-transcript');
    
    voiceActive = !voiceActive;
    
    if (voiceActive) {
        btn.classList.add('listening');
        status.textContent = 'Listening...';
        
        setTimeout(() => {
            transcript.textContent = '"Search for wireless headphones under $100"';
            setTimeout(() => {
                voiceActive = false;
                btn.classList.remove('listening');
                status.textContent = 'Search completed!';
            }, 2000);
        }, 1500);
    } else {
        btn.classList.remove('listening');
        status.textContent = 'Ready to listen';
        transcript.textContent = '';
    }
}

// ============================================
// COPILOT CHAT
// ============================================

function sendCopilotMessage() {
    const input = document.getElementById('copilot-input');
    const chatDiv = document.getElementById('copilot-chat');
    const message = input.value.trim();
    
    if (message) {
        // Add user message
        chatDiv.innerHTML += `
            <div style="background: var(--primary-green); padding: 15px; border-radius: 8px; margin-bottom: 10px; text-align: right;">
                <strong style="color: var(--text-light);">You:</strong>
                <p style="margin-top: 5px; color: var(--text-dark);">${message}</p>
            </div>
        `;
        
        // Simulate AI response
        setTimeout(() => {
            const responses = [
                "Based on your search patterns, I recommend enabling semantic search and boosting recent products by 1.5x.",
                "I've analyzed your query performance. Consider adding synonyms for better matching.",
                "Your click-through rate can be improved by adjusting the relevance scoring. Would you like me to suggest optimizations?",
                "I notice high traffic on mobile devices. Enabling voice search could improve user engagement."
            ];
            const response = responses[Math.floor(Math.random() * responses.length)];
            
            chatDiv.innerHTML += `
                <div style="background: white; padding: 15px; border-radius: 8px; margin-bottom: 10px; border-left: 4px solid var(--accent-green);">
                    <strong style="color: var(--text-light);">Copilot:</strong>
                    <p style="margin-top: 5px; color: var(--text-dark);">${response}</p>
                </div>
            `;
            
            chatDiv.scrollTop = chatDiv.scrollHeight;
        }, 1000);
        
        input.value = '';
        chatDiv.scrollTop = chatDiv.scrollHeight;
    }
}

// ============================================
// ANALYTICS CHARTS
// ============================================

function drawLineChart() {
    const canvas = document.getElementById('searchVolumeChart');
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    const width = canvas.offsetWidth;
    const height = canvas.offsetHeight;
    
    // Set canvas actual size
    canvas.width = width;
    canvas.height = height;
    
    // Sample data for 30 days
    const data = [
        42, 45, 48, 52, 49, 55, 58, 62, 59, 65,
        68, 72, 70, 75, 78, 82, 80, 85, 88, 92,
        90, 95, 98, 102, 100, 105, 108, 112, 110, 115
    ];
    
    const padding = 40;
    const chartWidth = width - padding * 2;
    const chartHeight = height - padding * 2;
    
    // Find max value for scaling
    const maxValue = Math.max(...data);
    const minValue = Math.min(...data);
    const valueRange = maxValue - minValue;
    
    // Clear canvas
    ctx.clearRect(0, 0, width, height);
    
    // Draw grid lines
    ctx.strokeStyle = '#e8f5e9';
    ctx.lineWidth = 1;
    for (let i = 0; i <= 5; i++) {
        const y = padding + (chartHeight / 5) * i;
        ctx.beginPath();
        ctx.moveTo(padding, y);
        ctx.lineTo(width - padding, y);
        ctx.stroke();
    }
    
    // Draw axes
    ctx.strokeStyle = '#81c784';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(padding, padding);
    ctx.lineTo(padding, height - padding);
    ctx.lineTo(width - padding, height - padding);
    ctx.stroke();
    
    // Draw y-axis labels
    ctx.fillStyle = '#2e7d32';
    ctx.font = '12px "Segoe UI", sans-serif';
    ctx.textAlign = 'right';
    for (let i = 0; i <= 5; i++) {
        const value = Math.round(maxValue - (valueRange / 5) * i);
        const y = padding + (chartHeight / 5) * i;
        ctx.fillText(value + 'K', padding - 10, y + 4);
    }
    
    // Draw x-axis labels (every 5 days)
    ctx.textAlign = 'center';
    for (let i = 0; i < data.length; i += 5) {
        const x = padding + (chartWidth / (data.length - 1)) * i;
        ctx.fillText('Day ' + (i + 1), x, height - padding + 20);
    }
    
    // Draw the line
    ctx.strokeStyle = '#66bb6a';
    ctx.lineWidth = 3;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    
    ctx.beginPath();
    data.forEach((value, index) => {
        const x = padding + (chartWidth / (data.length - 1)) * index;
        const y = height - padding - ((value - minValue) / valueRange) * chartHeight;
        
        if (index === 0) {
            ctx.moveTo(x, y);
        } else {
            ctx.lineTo(x, y);
        }
    });
    ctx.stroke();
    
    // Draw area under the line
    ctx.lineTo(width - padding, height - padding);
    ctx.lineTo(padding, height - padding);
    ctx.closePath();
    ctx.fillStyle = 'rgba(102, 187, 106, 0.1)';
    ctx.fill();
    
    // Draw data points
    ctx.fillStyle = '#66bb6a';
    data.forEach((value, index) => {
        const x = padding + (chartWidth / (data.length - 1)) * index;
        const y = height - padding - ((value - minValue) / valueRange) * chartHeight;
        
        ctx.beginPath();
        ctx.arc(x, y, 4, 0, Math.PI * 2);
        ctx.fill();
        
        // Highlight last point
        if (index === data.length - 1) {
            ctx.strokeStyle = '#fff';
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.arc(x, y, 6, 0, Math.PI * 2);
            ctx.fillStyle = '#66bb6a';
            ctx.fill();
            ctx.stroke();
        }
    });
    
    // Draw chart title
    ctx.fillStyle = '#1b5e20';
    ctx.font = 'bold 14px "Segoe UI", sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText('Search Volume (in thousands)', padding, padding - 15);
}

// ============================================
// DATABASE RECOMMENDATION SYSTEM
// ============================================

// Store analyzed data information
let analyzedData = null;

// Simulate data analysis and generate DB recommendation
function analyzeDataSource(sourceType, buttonElement) {
    // Show loading state on button
    const originalText = buttonElement.textContent;
    buttonElement.textContent = '⏳ Analyzing...';
    buttonElement.disabled = true;
    buttonElement.style.background = '#9e9e9e';
    
    // Simulate analysis delay
    setTimeout(() => {
        // Generate recommendation based on source type
        const recommendations = {
            'shopify': {
                recommended: 'vector',
                confidence: 92,
                dataType: 'Product Catalog',
                recordCount: '1,247 products',
                characteristics: [
                    'High-dimensional product attributes (descriptions, images, specs)',
                    'Primarily unstructured text and metadata',
                    'Search similarity is primary use case',
                    'Few explicit relationships between entities'
                ],
                reason: 'Vector DB is recommended because your Shopify data consists primarily of product descriptions, specifications, and attributes that benefit from semantic similarity search. Vector embeddings will enable better product recommendations and search functionality.'
            },
            'sap': {
                recommended: 'graph',
                confidence: 88,
                dataType: 'Enterprise Data (ERP/CRM)',
                recordCount: '8,432 records',
                characteristics: [
                    'Complex inter-entity relationships',
                    'Hierarchical organizational structures',
                    'Supply chain dependencies',
                    'Customer-product-order connections'
                ],
                reason: 'Graph DB is recommended because SAP data contains complex relationships between customers, orders, products, and suppliers. Graph databases excel at traversing these relationships for analytics and insights.'
            },
            'pdf': {
                recommended: 'vector',
                confidence: 95,
                dataType: 'Document Collection',
                recordCount: '3,450 documents',
                characteristics: [
                    'Unstructured text content',
                    'Document similarity searches needed',
                    'Semantic search requirements',
                    'Minimal entity relationships'
                ],
                reason: 'Vector DB is recommended because PDF documents contain unstructured text that benefits greatly from vector embeddings. This enables semantic search, document similarity, and RAG (Retrieval Augmented Generation) capabilities.'
            },
            'api': {
                recommended: 'hybrid',
                confidence: 85,
                dataType: 'Mixed API Data',
                recordCount: '15,823 entries',
                characteristics: [
                    'Varied data structures',
                    'Both relational and unstructured data',
                    'Some entity relationships',
                    'Text content for search'
                ],
                reason: 'A hybrid approach combining both Vector and Graph databases is recommended. Use Vector DB for text-based search and similarity, while Graph DB handles entity relationships and connections in your API data.'
            }
        };
    
        analyzedData = recommendations[sourceType];
        displayRecommendation();
        
        // Restore button state
        buttonElement.textContent = '✓ Analysis Complete';
        buttonElement.style.background = 'linear-gradient(135deg, #81c784, #66bb6a)';
        
        // Auto-navigate to recommendation panel
        setTimeout(() => {
            showPanel('db-recommendation');
            // Reset button after navigation
            setTimeout(() => {
                buttonElement.textContent = originalText;
                buttonElement.disabled = false;
                buttonElement.style.background = '';
            }, 500);
        }, 1000);
    }, 3000);
}

// Process PDF upload and analyze
function processPDFAndAnalyze(buttonElement) {
    const fileInput = document.getElementById('pdf-upload');
    if (fileInput && fileInput.files.length > 0) {
        const originalText = buttonElement.textContent;
        buttonElement.textContent = `⏳ Processing ${fileInput.files.length} PDF(s)...`;
        buttonElement.disabled = true;
        buttonElement.style.background = '#9e9e9e';
        
        setTimeout(() => {
            buttonElement.textContent = '🔍 Analyzing structure...';
            analyzeDataSource('pdf', buttonElement);
        }, 1500);
    } else {
        // Show error state briefly
        const originalText = buttonElement.textContent;
        buttonElement.textContent = '⚠️ Please select PDF files first';
        buttonElement.style.background = '#e53935';
        setTimeout(() => {
            buttonElement.textContent = originalText;
            buttonElement.style.background = '';
        }, 2000);
    }
}

// Display recommendation results
function displayRecommendation() {
    if (!analyzedData) return;
    
    // Hide no-analysis state
    document.getElementById('no-analysis-state').style.display = 'none';
    
    // Show results
    document.getElementById('recommendation-results').style.display = 'block';
    
    // Determine colors and icons
    const dbConfig = {
        'vector': {
            icon: '🔢',
            name: 'Vector Database',
            color: '#66bb6a',
            providers: 'Pinecone, Weaviate, Milvus'
        },
        'graph': {
            icon: '🕸️',
            name: 'Graph Database',
            color: '#64b5f6',
            providers: 'Neo4j, Neptune, ArangoDB'
        },
        'hybrid': {
            icon: '🔀',
            name: 'Hybrid Approach',
            color: '#ffb74d',
            providers: 'Vector + Graph Combination'
        }
    };
    
    const config = dbConfig[analyzedData.recommended];
    
    // Build recommendation card HTML
    const cardHTML = `
        <div style="display: flex; align-items: flex-start; gap: 20px;">
            <div style="font-size: 60px;">${config.icon}</div>
            <div style="flex: 1;">
                <h2 style="color: var(--text-light); margin-bottom: 10px;">
                    Recommended: ${config.name}
                </h2>
                <div style="display: flex; gap: 15px; margin-bottom: 15px;">
                    <span class="status-badge status-active" style="background: ${config.color};">
                        ${analyzedData.confidence}% Confidence
                    </span>
                    <span style="color: var(--text-dark); font-weight: 600;">
                        ${analyzedData.dataType}
                    </span>
                    <span style="color: var(--text-dark);">
                        ${analyzedData.recordCount}
                    </span>
                </div>
                
                <div style="background: var(--bg-light); padding: 15px; border-radius: 8px; margin-bottom: 15px;">
                    <strong style="color: var(--text-light);">Why this recommendation?</strong>
                    <p style="color: var(--text-dark); margin-top: 10px; line-height: 1.6;">
                        ${analyzedData.reason}
                    </p>
                </div>
                
                <div>
                    <strong style="color: var(--text-light);">Data Characteristics Detected:</strong>
                    <ul style="margin-top: 10px; color: var(--text-dark); line-height: 1.8;">
                        ${analyzedData.characteristics.map(c => `<li>${c}</li>`).join('')}
                    </ul>
                </div>
                
                <div style="margin-top: 15px; padding: 12px; background: ${config.color}22; border-radius: 8px; border-left: 4px solid ${config.color};">
                    <strong style="color: var(--text-dark);">Recommended Providers:</strong> ${config.providers}
                </div>
            </div>
        </div>
    `;
    
    document.getElementById('recommendation-card').innerHTML = cardHTML;
}

// Configure the selected database
function configureDatabase() {
    if (!analyzedData) {
        // Show error state on button
        const btn = document.getElementById('configure-db-btn');
        const originalText = btn.textContent;
        btn.textContent = '⚠️ No recommendation available';
        btn.style.background = '#e53935';
        setTimeout(() => {
            btn.textContent = originalText;
            btn.style.background = '';
        }, 2000);
        return;
    }
    
    const dbName = analyzedData.recommended === 'vector' ? 'Vector Database' : 
                   analyzedData.recommended === 'graph' ? 'Graph Database' : 'Hybrid System';
    
    const btn = document.getElementById('configure-db-btn');
    const originalText = btn.textContent;
    btn.textContent = '⏳ Configuring...';
    btn.disabled = true;
    btn.style.background = '#9e9e9e';
    
    setTimeout(() => {
        btn.textContent = `✓ ${dbName} Configured`;
        btn.style.background = 'linear-gradient(135deg, #81c784, #66bb6a)';
        setTimeout(() => {
            btn.textContent = originalText;
            btn.disabled = false;
            btn.style.background = '';
        }, 2000);
    }, 2000);
}

// Reset and analyze new data
function analyzeNewData() {
    analyzedData = null;
    document.getElementById('no-analysis-state').style.display = 'block';
    document.getElementById('recommendation-results').style.display = 'none';
    showPanel('integration');
}

// ============================================
// INITIALIZATION
// ============================================

// Auto-expand first category on load
window.addEventListener('load', () => {
    const firstCategory = document.querySelector('.category-header');
    if (firstCategory) {
        toggleCategory(firstCategory);
    }
    
    // Draw analytics chart if on analytics page
    setTimeout(() => {
        drawLineChart();
    }, 500);
});

// Redraw chart on window resize
window.addEventListener('resize', () => {
    drawLineChart();
});

