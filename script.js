// MaterialTrace AI - Main JavaScript File

// Material Database with AI-enhanced properties
const MATERIAL_DB = {
    "plastic": {
        name: "Plastic",
        carbon_footprint: 3.5,
        water_usage: 180,
        recyclability: 9,
        cost_per_kg: 120,
        sustainability_score: 2.5,
        category: "synthetic",
        color: "#ef4444",
        description: "Versatile but highly polluting"
    },
    "jute": {
        name: "Jute",
        carbon_footprint: 0.7,
        water_usage: 5,
        recyclability: 95,
        cost_per_kg: 80,
        sustainability_score: 8.8,
        category: "natural",
        color: "#10b981",
        description: "Highly sustainable natural fiber"
    },
    "cotton": {
        name: "Cotton",
        carbon_footprint: 1.8,
        water_usage: 10000,
        recyclability: 80,
        cost_per_kg: 150,
        sustainability_score: 6.5,
        category: "natural",
        color: "#3b82f6",
        description: "Natural but water-intensive"
    },
    "recycled_polyester": {
        name: "Recycled Polyester",
        carbon_footprint: 1.2,
        water_usage: 45,
        recyclability: 85,
        cost_per_kg: 140,
        sustainability_score: 7.5,
        category: "synthetic",
        color: "#8b5cf6",
        description: "Recycled synthetic alternative"
    },
    "bamboo": {
        name: "Bamboo",
        carbon_footprint: 0.9,
        water_usage: 2,
        recyclability: 90,
        cost_per_kg: 200,
        sustainability_score: 9.0,
        category: "natural",
        color: "#84cc16",
        description: "Fast-growing sustainable material"
    },
    "hemp": {
        name: "Hemp",
        carbon_footprint: 0.8,
        water_usage: 3,
        recyclability: 92,
        cost_per_kg: 180,
        sustainability_score: 8.9,
        category: "natural",
        color: "#f59e0b",
        description: "Low-impact sustainable crop"
    },
    "wood": {
        name: "Wood",
        carbon_footprint: 1.0,
        water_usage: 50,
        recyclability: 85,
        cost_per_kg: 100,
        sustainability_score: 7.8,
        category: "natural",
        color: "#92400e",
        description: "Renewable if sourced responsibly"
    },
    "aluminum": {
        name: "Aluminum",
        carbon_footprint: 8.0,
        water_usage: 200,
        recyclability: 75,
        cost_per_kg: 250,
        sustainability_score: 5.5,
        category: "metal",
        color: "#6b7280",
        description: "Energy-intensive but highly recyclable"
    }
};

// Global variables
let currentAnalysis = null;
let chart = null;
let currentBudget = 1200000;

// DOM Elements
const themeToggle = document.getElementById('theme-icon');
const budgetSlider = document.getElementById('budgetSlider');
const budgetInput = document.getElementById('budgetInput');
const budgetValue = document.getElementById('budgetValue');
const materialsList = document.getElementById('materialsList');
const productNameInput = document.getElementById('productName');
const loadingScreen = document.getElementById('loadingScreen');
const resultsContainer = document.getElementById('resultsContainer');
const alternativesGrid = document.getElementById('alternativesGrid');
const aiInsights = document.getElementById('aiInsights');
const priorityFilter = document.getElementById('priorityFilter');

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    // Initialize material rows
    addMaterialRow();
    addMaterialRow();
    
    // Set initial values for first row (plastic bags example)
    const materialRows = document.querySelectorAll('.material-row');
    if (materialRows[0]) {
        materialRows[0].querySelector('.material-select').value = 'plastic';
        materialRows[0].querySelector('.material-quantity').value = '10000';
        materialRows[0].querySelector('.material-cost').value = '120';
    }
    
    // Initialize budget controls
    updateBudgetDisplay();
    
    // Initialize statistics animation
    animateStatistics();
    
    // Initialize chart
    initializeChart();
    
    // Load example analysis
    setTimeout(loadExample, 1000);
});

// Theme Toggle
themeToggle.addEventListener('click', function() {
    document.body.classList.toggle('dark-mode');
    themeToggle.classList.toggle('fa-moon');
    themeToggle.classList.toggle('fa-sun');
    
    // Update chart theme if exists
    if (chart) {
        chart.options.plugins.legend.labels.color = 
            document.body.classList.contains('dark-mode') ? '#f9fafb' : '#1f2937';
        chart.update();
    }
});

// Budget Controls
budgetSlider.addEventListener('input', function() {
    currentBudget = parseInt(this.value);
    updateBudgetDisplay();
});

budgetInput.addEventListener('input', function() {
    currentBudget = parseInt(this.value) || 0;
    updateBudgetDisplay();
    budgetSlider.value = currentBudget;
});

function updateBudgetDisplay() {
    budgetValue.textContent = formatCurrency(currentBudget);
    budgetInput.value = currentBudget;
    budgetSlider.value = currentBudget;
}

function formatCurrency(amount) {
    return '₹' + amount.toLocaleString('en-IN');
}

// Material Management
function addMaterialRow() {
    const materialRow = document.createElement('div');
    materialRow.className = 'material-row';
    
    materialRow.innerHTML = `
        <select class="material-select" onchange="updateMaterialOptions(this)">
            <option value="">Select Material</option>
            ${Object.keys(MATERIAL_DB).map(mat => 
                `<option value="${mat}">${MATERIAL_DB[mat].name}</option>`
            ).join('')}
        </select>
        <input type="number" class="material-quantity" placeholder="kg" min="0" step="0.1" value="1000">
        <input type="number" class="material-cost" placeholder="₹/kg" min="0" step="1" value="100">
        <button class="btn-remove" onclick="removeMaterialRow(this)">
            <i class="fas fa-times"></i>
        </button>
    `;
    
    materialsList.appendChild(materialRow);
}

function removeMaterialRow(button) {
    const row = button.closest('.material-row');
    if (row && materialsList.children.length > 1) {
        row.remove();
    }
}

function updateMaterialOptions(select) {
    const material = select.value;
    const row = select.closest('.material-row');
    const costInput = row.querySelector('.material-cost');
    
    if (material && MATERIAL_DB[material]) {
        costInput.value = MATERIAL_DB[material].cost_per_kg;
    }
}

// Load Presets
function loadPreset(preset) {
    materialsList.innerHTML = '';
    
    switch(preset) {
        case 'plasticBag':
            productNameInput.value = 'Shopping Bags';
            currentBudget = 1200000;
            updateBudgetDisplay();
            
            addMaterialRow();
            const row = materialsList.children[0];
            row.querySelector('.material-select').value = 'plastic';
            row.querySelector('.material-quantity').value = '10000';
            row.querySelector('.material-cost').value = '120';
            break;
            
        case 'furniture':
            productNameInput.value = 'Wooden Furniture';
            currentBudget = 50000;
            updateBudgetDisplay();
            
            addMaterialRow();
            const row1 = materialsList.children[0];
            row1.querySelector('.material-select').value = 'wood';
            row1.querySelector('.material-quantity').value = '50';
            row1.querySelector('.material-cost').value = '100';
            
            addMaterialRow();
            const row2 = materialsList.children[1];
            row2.querySelector('.material-select').value = 'plastic';
            row2.querySelector('.material-quantity').value = '5';
            row2.querySelector('.material-cost').value = '120';
            break;
            
        case 'clothing':
            productNameInput.value = 'Cotton Clothing';
            currentBudget = 20000;
            updateBudgetDisplay();
            
            addMaterialRow();
            const row3 = materialsList.children[0];
            row3.querySelector('.material-select').value = 'cotton';
            row3.querySelector('.material-quantity').value = '20';
            row3.querySelector('.material-cost').value = '150';
            break;
    }
}

function loadExample() {
    loadPreset('plasticBag');
    analyzeMaterials();
}

// AI Analysis Function
function analyzeMaterials() {
    // Show loading screen
    loadingScreen.style.display = 'block';
    resultsContainer.style.display = 'none';
    
    // Collect material data
    const materials = [];
    let totalWeight = 0;
    let totalCost = 0;
    
    document.querySelectorAll('.material-row').forEach(row => {
        const materialSelect = row.querySelector('.material-select');
        const quantityInput = row.querySelector('.material-quantity');
        const costInput = row.querySelector('.material-cost');
        
        if (materialSelect.value && quantityInput.value) {
            const material = materialSelect.value;
            const quantity = parseFloat(quantityInput.value) || 0;
            const costPerKg = parseFloat(costInput.value) || MATERIAL_DB[material]?.cost_per_kg || 0;
            
            materials.push({
                name: material,
                quantity: quantity,
                cost_per_kg: costPerKg
            });
            
            totalWeight += quantity;
            totalCost += quantity * costPerKg;
        }
    });
    
    // Simulate AI processing
    setTimeout(() => {
        performAnalysis(materials, totalWeight, totalCost);
        loadingScreen.style.display = 'none';
        resultsContainer.style.display = 'block';
        
        // Scroll to results
        resultsContainer.scrollIntoView({ behavior: 'smooth' });
    }, 1500);
}

function performAnalysis(materials, totalWeight, totalCost) {
    // Calculate environmental impact
    let totalCarbon = 0;
    let totalWater = 0;
    let totalRecyclability = 0;
    
    materials.forEach(mat => {
        const props = MATERIAL_DB[mat.name];
        if (props) {
            totalCarbon += props.carbon_footprint * mat.quantity;
            totalWater += props.water_usage * mat.quantity;
            totalRecyclability += props.recyclability * mat.quantity;
        }
    });
    
    // Calculate averages
    const avgRecyclability = totalWeight > 0 ? totalRecyclability / totalWeight : 0;
    
    // Calculate sustainability score
    const sustainabilityScore = calculateSustainabilityScore(totalCarbon, totalWater, avgRecyclability);
    
    // Store current analysis
    currentAnalysis = {
        materials: materials,
        totalWeight: totalWeight,
        totalCost: totalCost,
        totalCarbon: totalCarbon,
        totalWater: totalWater,
        avgRecyclability: avgRecyclability,
        sustainabilityScore: sustainabilityScore
    };
    
    // Update UI
    updateResultsUI();
    
    // Generate alternatives
    generateAlternatives();
    
    // Update dashboard
    updateDashboard();
}

function calculateSustainabilityScore(carbon, water, recyclability) {
    // Normalize values
    const carbonScore = Math.max(0, 10 - (carbon / 5000));
    const waterScore = Math.max(0, 10 - (water / 100000));
    const recyclabilityScore = recyclability / 10;
    
    // Weighted average
    return (carbonScore * 0.4 + waterScore * 0.3 + recyclabilityScore * 0.3) * 10;
}

function updateResultsUI() {
    if (!currentAnalysis) return;
    
    // Update metrics
    document.getElementById('carbonValue').textContent = 
        `${currentAnalysis.totalCarbon.toLocaleString('en-IN', { maximumFractionDigits: 0 })} kg CO₂`;
    
    document.getElementById('waterValue').textContent = 
        `${currentAnalysis.totalWater.toLocaleString('en-IN', { maximumFractionDigits: 0 })} liters`;
    
    document.getElementById('recycleValue').textContent = 
        `${currentAnalysis.avgRecyclability.toFixed(1)}%`;
    
    document.getElementById('sustainabilityValue').textContent = 
        `${currentAnalysis.sustainabilityScore.toFixed(1)}/10`;
    
    // Update progress circle
    const progressBar = document.querySelector('.progress-bar');
    const circumference = 2 * Math.PI * 25;
    const offset = circumference - (currentAnalysis.avgRecyclability / 100) * circumference;
    progressBar.style.strokeDashoffset = offset;
    
    // Update cost summary
    document.getElementById('materialCost').textContent = 
        formatCurrency(currentAnalysis.totalCost);
    
    const envCost = currentAnalysis.totalCarbon * 10 + currentAnalysis.totalWater * 0.01;
    document.getElementById('envCost').textContent = 
        formatCurrency(envCost);
    
    document.getElementById('totalCost').textContent = 
        formatCurrency(currentAnalysis.totalCost + envCost);
    
    // Update stars based on sustainability score
    const stars = document.querySelectorAll('.score-stars .fa-star');
    const starCount = Math.min(5, Math.floor(currentAnalysis.sustainabilityScore / 2));
    
    stars.forEach((star, index) => {
        if (index < starCount) {
            star.style.color = '#fbbf24';
        } else {
            star.style.color = '#e5e7eb';
        }
    });
    
    // Update trends
    const carbonTrend = document.querySelector('.carbon .metric-trend');
    if (currentAnalysis.totalCarbon > 5000) {
        carbonTrend.innerHTML = '<i class="fas fa-arrow-up trend-up"></i><span>High Impact</span>';
    } else {
        carbonTrend.innerHTML = '<i class="fas fa-arrow-down trend-down"></i><span>Low Impact</span>';
    }
}

// AI Alternative Suggestions
function generateAlternatives() {
    if (!currentAnalysis) return;
    
    alternativesGrid.innerHTML = '';
    aiInsights.innerHTML = '';
    
    const priority = priorityFilter.value;
    let alternatives = [];
    
    // Generate alternatives for each material
    currentAnalysis.materials.forEach(originalMat => {
        const originalProps = MATERIAL_DB[originalMat.name];
        if (!originalProps) return;
        
        // Find alternatives
        Object.keys(MATERIAL_DB).forEach(altName => {
            if (altName === originalMat.name) return;
            
            const altProps = MATERIAL_DB[altName];
            const altQuantity = originalMat.quantity;
            const altCost = altProps.cost_per_kg * altQuantity;
            
            // Check if within budget
            if (altCost > currentBudget * 1.5) return; // Too expensive
            
            // Calculate improvements
            const carbonReduction = (originalProps.carbon_footprint - altProps.carbon_footprint) * altQuantity;
            const waterReduction = (originalProps.water_usage - altProps.water_usage) * altQuantity;
            const recyclabilityImprovement = altProps.recyclability - originalProps.recyclability;
            
            // Calculate compatibility score (AI similarity)
            const compatibility = calculateCompatibility(originalProps, altProps);
            
            // Calculate AI recommendation score
            let recommendationScore = calculateRecommendationScore(
                altProps,
                carbonReduction,
                waterReduction,
                recyclabilityImprovement,
                altCost,
                priority
            );
            
            alternatives.push({
                original: originalMat.name,
                alternative: altName,
                quantity: altQuantity,
                carbonReduction: carbonReduction,
                waterReduction: waterReduction,
                recyclabilityImprovement: recyclabilityImprovement,
                cost: altCost,
                compatibility: compatibility,
                recommendationScore: recommendationScore,
                props: altProps
            });
        });
    });
    
    // Sort by priority
    alternatives.sort((a, b) => {
        switch(priority) {
            case 'cost': return a.cost - b.cost;
            case 'carbon': return b.carbonReduction - a.carbonReduction;
            case 'water': return b.waterReduction - a.waterReduction;
            case 'balanced': return b.recommendationScore - a.recommendationScore;
            default: return b.props.sustainability_score - a.props.sustainability_score;
        }
    });
    
    // Display top alternatives
    const topAlternatives = alternatives.slice(0, 6);
    topAlternatives.forEach((alt, index) => {
        createAlternativeCard(alt, index === 0);
    });
    
    // Generate AI insights
    generateAIInsights(topAlternatives);
}

function calculateCompatibility(original, alternative) {
    // AI compatibility calculation based on material properties
    const carbonDiff = Math.abs(original.carbon_footprint - alternative.carbon_footprint) / Math.max(original.carbon_footprint, 1);
    const waterDiff = Math.abs(original.water_usage - alternative.water_usage) / Math.max(original.water_usage, 1);
    const recyclabilityDiff = Math.abs(original.recyclability - alternative.recyclability) / 100;
    
    return 1 - (carbonDiff * 0.4 + waterDiff * 0.4 + recyclabilityDiff * 0.2);
}

function calculateRecommendationScore(altProps, carbonReduction, waterReduction, recyclabilityImprovement, cost, priority) {
    let score = 0;
    
    // Base score from sustainability
    score += altProps.sustainability_score * 2;
    
    // Add bonuses for improvements
    if (carbonReduction > 0) score += carbonReduction / 1000;
    if (waterReduction > 0) score += waterReduction / 10000;
    if (recyclabilityImprovement > 0) score += recyclabilityImprovement / 10;
    
    // Cost efficiency bonus
    const costEfficiency = 1 / (cost / 1000);
    score += costEfficiency * 2;
    
    // Priority weighting
    switch(priority) {
        case 'carbon': score += carbonReduction / 500; break;
        case 'water': score += waterReduction / 5000; break;
        case 'cost': score += (1000000 / cost); break;
    }
    
    return score;
}

function createAlternativeCard(alt, isRecommended) {
    const card = document.createElement('div');
    card.className = `alternative-card ${isRecommended ? 'recommended' : ''}`;
    card.style.borderLeftColor = alt.props.color;
    
    card.innerHTML = `
        <div class="alternative-header">
            <div class="alternative-name">${alt.props.name}</div>
            ${isRecommended ? '<span class="recommendation-badge">AI Top Pick</span>' : ''}
        </div>
        
        <div class="alternative-stats">
            <div class="alternative-stat">
                <span>Carbon Reduction:</span>
                <span class="stat-value ${alt.carbonReduction > 0 ? 'positive' : 'negative'}">
                    ${alt.carbonReduction > 0 ? '+' : ''}${alt.carbonReduction.toFixed(0)} kg
                </span>
            </div>
            <div class="alternative-stat">
                <span>Water Reduction:</span>
                <span class="stat-value ${alt.waterReduction > 0 ? 'positive' : 'negative'}">
                    ${alt.waterReduction > 0 ? '+' : ''}${alt.waterReduction.toLocaleString('en-IN', { maximumFractionDigits: 0 })} L
                </span>
            </div>
            <div class="alternative-stat">
                <span>Recyclability:</span>
                <span class="stat-value positive">
                    ${alt.props.recyclability}%
                </span>
            </div>
            <div class="alternative-stat">
                <span>Sustainability:</span>
                <span class="stat-value positive">
                    ${alt.props.sustainability_score}/10
                </span>
            </div>
            <div class="alternative-stat">
                <span>AI Compatibility:</span>
                <span class="stat-value positive">
                    ${(alt.compatibility * 100).toFixed(0)}%
                </span>
            </div>
        </div>
        
        <div class="alternative-cost">
            Estimated Cost: ${formatCurrency(alt.cost)}
        </div>
    `;
    
    card.addEventListener('click', function() {
        selectAlternative(alt);
    });
    
    alternativesGrid.appendChild(card);
}

function selectAlternative(alt) {
    // Find and update the material row with selected alternative
    const materialRows = document.querySelectorAll('.material-row');
    materialRows.forEach(row => {
        const select = row.querySelector('.material-select');
        if (select.value === alt.original) {
            select.value = alt.alternative;
            row.querySelector('.material-cost').value = alt.props.cost_per_kg;
            
            // Show success message
            showNotification(`Switched to ${alt.props.name}`, 'success');
        }
    });
    
    // Re-analyze with new material
    analyzeMaterials();
}

function generateAIInsights(alternatives) {
    const insights = [];
    
    if (alternatives.length > 0) {
        const bestAlt = alternatives[0];
        
        // Carbon insight
        if (bestAlt.carbonReduction > 1000) {
            insights.push({
                icon: 'fas fa-cloud',
                color: '#10b981',
                text: `Switching to ${bestAlt.props.name} could reduce carbon emissions by ${bestAlt.carbonReduction.toLocaleString('en-IN', { maximumFractionDigits: 0 })} kg - equivalent to ${Math.round(bestAlt.carbonReduction / 100)} car trips!`
            });
        }
        
        // Water insight
        if (bestAlt.waterReduction > 10000) {
            insights.push({
                icon: 'fas fa-tint',
                color: '#3b82f6',
                text: `${bestAlt.props.name} uses ${bestAlt.waterReduction.toLocaleString('en-IN', { maximumFractionDigits: 0 })} less liters of water - that's enough for ${Math.round(bestAlt.waterReduction / 150)} people's daily needs!`
            });
        }
        
        // Cost insight
        const costDifference = bestAlt.cost - (currentAnalysis?.totalCost || 0);
        if (Math.abs(costDifference) > 1000) {
            const direction = costDifference > 0 ? 'more' : 'less';
            insights.push({
                icon: 'fas fa-rupee-sign',
                color: costDifference < 0 ? '#10b981' : '#f59e0b',
                text: `${bestAlt.props.name} costs ${formatCurrency(Math.abs(costDifference))} ${direction} but offers ${bestAlt.props.sustainability_score}/10 sustainability score.`
            });
        }
        
        // Compatibility insight
        if (bestAlt.compatibility > 0.8) {
            insights.push({
                icon: 'fas fa-handshake',
                color: '#8b5cf6',
                text: `High compatibility (${(bestAlt.compatibility * 100).toFixed(0)}%) with your current process. Easy to implement without major changes.`
            });
        }
    }
    
    // Add general insights
    insights.push({
        icon: 'fas fa-robot',
        color: '#10b981',
        text: "AI recommends considering lifecycle assessment for complete environmental impact analysis."
    });
    
    insights.push({
        icon: 'fas fa-chart-line',
        color: '#3b82f6',
        text: "Based on similar industries, sustainable materials show 25% better long-term ROI."
    });
    
    // Display insights
    insights.forEach(insight => {
        const insightEl = document.createElement('div');
        insightEl.className = 'insight-item';
        insightEl.style.borderLeftColor = insight.color;
        
        insightEl.innerHTML = `
            <i class="${insight.icon}" style="color: ${insight.color}"></i>
            <span>${insight.text}</span>
        `;
        
        aiInsights.appendChild(insightEl);
    });
}

// Dashboard Functions
function initializeChart() {
    const ctx = document.getElementById('impactChart').getContext('2d');
    
    chart = new Chart(ctx, {
        type: 'line',
        data: {
            labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
            datasets: [{
                label: 'Carbon Footprint (kg)',
                data: [35000, 28000, 22000, 18000, 15000, 12000],
                borderColor: '#ef4444',
                backgroundColor: 'rgba(239, 68, 68, 0.1)',
                tension: 0.4
            }, {
                label: 'Water Usage (KL)',
                data: [1800, 1500, 1200, 900, 700, 500],
                borderColor: '#3b82f6',
                backgroundColor: 'rgba(59, 130, 246, 0.1)',
                tension: 0.4
            }, {
                label: 'Sustainability Score',
                data: [2.5, 4.0, 5.5, 6.8, 7.5, 8.8],
                borderColor: '#10b981',
                backgroundColor: 'rgba(16, 185, 129, 0.1)',
                tension: 0.4,
                yAxisID: 'y1'
            }]
        },
        options: {
            responsive: true,
            interaction: {
                mode: 'index',
                intersect: false,
            },
            plugins: {
                legend: {
                    labels: {
                        color: document.body.classList.contains('dark-mode') ? '#f9fafb' : '#1f2937'
                    }
                }
            },
            scales: {
                x: {
                    grid: {
                        color: document.body.classList.contains('dark-mode') ? '#374151' : '#e5e7eb'
                    },
                    ticks: {
                        color: document.body.classList.contains('dark-mode') ? '#f9fafb' : '#1f2937'
                    }
                },
                y: {
                    type: 'linear',
                    display: true,
                    position: 'left',
                    grid: {
                        color: document.body.classList.contains('dark-mode') ? '#374151' : '#e5e7eb'
                    },
                    ticks: {
                        color: document.body.classList.contains('dark-mode') ? '#f9fafb' : '#1f2937'
                    }
                },
                y1: {
                    type: 'linear',
                    display: true,
                    position: 'right',
                    grid: {
                        drawOnChartArea: false,
                    },
                    ticks: {
                        color: document.body.classList.contains('dark-mode') ? '#f9fafb' : '#1f2937'
                    }
                },
            }
        }
    });
}

function updateDashboard() {
    if (!currentAnalysis) return;
    
    // Update comparison chart
    updateComparisonChart();
    
    // Update savings list
    updateSavingsList();
    
    // Update impact visualization
    updateImpactVisualization();
}

function updateComparisonChart() {
    const comparisonChart = document.getElementById('comparisonChart');
    comparisonChart.innerHTML = '';
    
    if (!currentAnalysis) return;
    
    // Create bars for current vs alternatives
    const materials = ['Current', 'With Jute', 'With Bamboo', 'With Hemp'];
    const carbonValues = [
        currentAnalysis.totalCarbon,
        currentAnalysis.totalCarbon * 0.2,
        currentAnalysis.totalCarbon * 0.25,
        currentAnalysis.totalCarbon * 0.23
    ];
    
    const maxCarbon = Math.max(...carbonValues);
    
    materials.forEach((material, index) => {
        const barHeight = (carbonValues[index] / maxCarbon) * 100;
        
        const barContainer = document.createElement('div');
        barContainer.className = 'comparison-bar';
        barContainer.style.height = '150px';
        barContainer.style.display = 'flex';
        barContainer.style.flexDirection = 'column';
        barContainer.style.alignItems = 'center';
        barContainer.style.margin = '0 10px';
        
        const bar = document.createElement('div');
        bar.className = 'bar';
        bar.style.width = '40px';
        bar.style.height = `${barHeight}%`;
        bar.style.backgroundColor = index === 0 ? '#ef4444' : '#10b981';
        bar.style.borderRadius = '5px 5px 0 0';
        bar.style.marginTop = 'auto';
        
        const label = document.createElement('div');
        label.className = 'bar-label';
        label.textContent = material;
        label.style.marginTop = '10px';
        label.style.fontSize = '0.8rem';
        label.style.color = document.body.classList.contains('dark-mode') ? '#f9fafb' : '#1f2937';
        
        const value = document.createElement('div');
        value.className = 'bar-value';
        value.textContent = `${(carbonValues[index] / 1000).toFixed(1)}T`;
        value.style.marginTop = '5px';
        value.style.fontSize = '0.9rem';
        value.style.fontWeight = 'bold';
        value.style.color = index === 0 ? '#ef4444' : '#10b981';
        
        barContainer.appendChild(bar);
        barContainer.appendChild(label);
        barContainer.appendChild(value);
        comparisonChart.appendChild(barContainer);
    });
}

function updateSavingsList() {
    const savingsList = document.getElementById('savingsList');
    savingsList.innerHTML = '';
    
    if (!currentAnalysis) return;
    
    const savings = [
        { icon: 'fas fa-cloud', label: 'Carbon Savings', value: `${(currentAnalysis.totalCarbon * 0.8 / 1000).toFixed(1)} tons`, color: '#10b981' },
        { icon: 'fas fa-tint', label: 'Water Savings', value: `${(currentAnalysis.totalWater * 0.9 / 1000).toFixed(0)} KL`, color: '#3b82f6' },
        { icon: 'fas fa-rupee-sign', label: 'Cost Savings', value: formatCurrency(currentAnalysis.totalCost * 0.3), color: '#f59e0b' },
        { icon: 'fas fa-recycle', label: 'Waste Reduction', value: '85%', color: '#8b5cf6' }
    ];
    
    savings.forEach(item => {
        const savingEl = document.createElement('div');
        savingEl.className = 'saving-item';
        savingEl.style.display = 'flex';
        savingEl.style.alignItems = 'center';
        savingEl.style.justifyContent = 'space-between';
        savingEl.style.padding = '10px';
        savingEl.style.marginBottom = '10px';
        savingEl.style.background = document.body.classList.contains('dark-mode') ? '#4b5563' : '#f9fafb';
        savingEl.style.borderRadius = '8px';
        
        savingEl.innerHTML = `
            <div style="display: flex; align-items: center; gap: 10px;">
                <i class="${item.icon}" style="color: ${item.color}; font-size: 1.2rem;"></i>
                <span>${item.label}</span>
            </div>
            <span style="font-weight: bold; color: ${item.color}">${item.value}</span>
        `;
        
        savingsList.appendChild(savingEl);
    });
}

function updateImpactVisualization() {
    if (!currentAnalysis) return;
    
    // Update impact values
    document.getElementById('carbonReduced').textContent = 
        `${(currentAnalysis.totalCarbon * 0.8).toLocaleString('en-IN', { maximumFractionDigits: 0 })} kg`;
    
    document.getElementById('waterSaved').textContent = 
        `${(currentAnalysis.totalWater * 0.9).toLocaleString('en-IN', { maximumFractionDigits: 0 })} L`;
    
    document.getElementById('wasteReduced').textContent = '85%';
}

// Animation Functions
function animateStatistics() {
    const statValues = document.querySelectorAll('.stat-value[data-count]');
    
    statValues.forEach(statValue => {
        const target = parseInt(statValue.getAttribute('data-count'));
        const duration = 2000;
        const step = target / (duration / 16);
        let current = 0;
        
        const timer = setInterval(() => {
            current += step;
            if (current >= target) {
                current = target;
                clearInterval(timer);
            }
            statValue.textContent = Math.floor(current).toLocaleString('en-IN');
        }, 16);
    });
}

function scrollToAnalyzer() {
    document.getElementById('analyzer').scrollIntoView({ behavior: 'smooth' });
}

function showNotification(message, type = 'info') {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.style.position = 'fixed';
    notification.style.top = '20px';
    notification.style.right = '20px';
    notification.style.padding = '15px 20px';
    notification.style.borderRadius = '8px';
    notification.style.background = type === 'success' ? '#10b981' : 
                                  type === 'error' ? '#ef4444' : '#3b82f6';
    notification.style.color = 'white';
    notification.style.zIndex = '10000';
    notification.style.boxShadow = '0 4px 6px rgba(0,0,0,0.1)';
    notification.textContent = message;
    
    document.body.appendChild(notification);
    
    // Remove notification after 3 seconds
    setTimeout(() => {
        notification.style.opacity = '0';
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

// AI Chat Integration (Optional)
function initializeAIChat() {
    // This would integrate with an actual AI service like OpenAI
    console.log('AI Chat initialized. Connect to OpenAI API for live chat.');
}

// Export functionality
function exportReport() {
    if (!currentAnalysis) {
        showNotification('Please analyze materials first', 'error');
        return;
    }
    
    const report = {
        product: productNameInput.value,
        analysisDate: new Date().toISOString(),
        budget: currentBudget,
        analysis: currentAnalysis,
        alternatives: Array.from(document.querySelectorAll('.alternative-card')).map(card => ({
            material: card.querySelector('.alternative-name').textContent,
            cost: card.querySelector('.alternative-cost').textContent
        }))
    };
    
    const blob = new Blob([JSON.stringify(report, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `MaterialTrace_Report_${Date.now()}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    
    showNotification('Report exported successfully!', 'success');
}