/**
 * 词云模块
 */

function initWordCloud() {
    const container = document.getElementById('wordcloud-container');
    if (!container) return;

    const wordCloudData = SU_DONGPO_DATA.wordCloud;

    // 根据词频计算字体大小和颜色
    const maxCount = Math.max(...wordCloudData.map(w => w.count));
    const minCount = Math.min(...wordCloudData.map(w => w.count));

    // 颜色数组
    const colors = ['#8B2323', '#C9A227', '#5B8C5A', '#4682B4', '#D4A574', '#7B68EE', '#20B2AA'];

    // 生成词云HTML
    container.innerHTML = wordCloudData.map((item, index) => {
        // 计算字体大小 (14px - 36px)
        const fontSize = 14 + ((item.count - minCount) / (maxCount - minCount)) * 22;
        const color = colors[index % colors.length];

        return `<span class="wordcloud-word"
                      style="font-size: ${fontSize}px; background-color: ${color}15; color: ${color}; border: 2px solid ${color}30;"
                      onclick="showWordQuote('${item.word}')"
                      data-word="${item.word}">
            ${item.word}
            <small style="font-size: 10px; color: #999; margin-left: 3px;">${item.count}</small>
        </span>`;
    }).join('');

    // 居中布局
    container.style.display = 'flex';
    container.style.flexWrap = 'wrap';
    container.style.justifyContent = 'center';
    container.style.alignItems = 'center';
    container.style.gap = '10px';
}

function showWordQuote(word) {
    const wordData = SU_DONGPO_DATA.wordCloud.find(w => w.word === word);
    if (!wordData) return;

    // 随机选择一句
    const randomIndex = Math.floor(Math.random() * wordData.quotes.length);
    const quote = wordData.quotes[randomIndex];

    // 创建弹窗
    const modal = document.createElement('div');
    modal.className = 'wordcloud-modal';
    modal.innerHTML = `
        <div class="wordcloud-modal-content">
            <span class="modal-close" onclick="this.parentElement.parentElement.remove()">×</span>
            <h3>"${word}" 字名句</h3>
            <blockquote>"${quote}"</blockquote>
            <p class="word-count">该字在苏轼诗词中共出现 <strong>${wordData.count}</strong> 次</p>
        </div>
    `;

    modal.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        background: rgba(0,0,0,0.6);
        display: flex;
        justify-content: center;
        align-items: center;
        z-index: 3000;
    `;

    const content = modal.querySelector('.wordcloud-modal-content');
    content.style.cssText = `
        background: #FDF5E6;
        padding: 30px 40px;
        border-radius: 15px;
        max-width: 500px;
        width: 90%;
        position: relative;
        box-shadow: 0 10px 40px rgba(0,0,0,0.3);
        text-align: center;
    `;

    modal.querySelector('.modal-close').style.cssText = `
        position: absolute;
        top: 10px;
        right: 15px;
        font-size: 1.5rem;
        cursor: pointer;
        color: #666;
    `;

    modal.querySelector('h3').style.cssText = `
        color: #8B2323;
        font-size: 1.3rem;
        margin-bottom: 20px;
    `;

    modal.querySelector('blockquote').style.cssText = `
        font-size: 1.2rem;
        color: #333;
        line-height: 2;
        padding: 20px;
        background: rgba(139,35,35,0.05);
        border-radius: 10px;
        font-style: italic;
        margin-bottom: 15px;
    `;

    modal.querySelector('.word-count').style.cssText = `
        color: #666;
        font-size: 0.9rem;
    `;

    modal.querySelector('.word-count strong').style.cssText = `
        color: #8B2323;
        font-size: 1.1rem;
    `;

    // 点击背景关闭
    modal.addEventListener('click', function(e) {
        if (e.target === modal) {
            modal.remove();
        }
    });

    document.body.appendChild(modal);
}
