/**
 * 美食模块
 */

function initFood() {
    const container = document.getElementById('food-grid');
    if (!container) return;

    const foods = SU_DONGPO_DATA.foods;

    container.innerHTML = foods.map(food => `
        <div class="food-card">
            <div class="food-icon">
                <img src="${food.image}" alt="${food.name}" onerror="this.src='https://via.placeholder.com/400x180/f5f5f5/8B2323?text=${encodeURIComponent(food.name)}'">
            </div>
            <div class="food-content">
                <h4>${food.name}</h4>
                <p class="origin">📍 ${food.origin} ${food.year ? '· ' + food.year + '年' : ''}</p>
                <p class="story">${food.description}</p>
                ${food.poem ? `<p class="food-poem">"${food.poem}"</p>` : ''}
            </div>
        </div>
    `).join('');
}
