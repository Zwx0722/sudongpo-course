/**
 * 朋友圈模块
 */

function initFriends() {
    initFriendsChart();
    initFriendCards();
}

function initFriendsChart() {
    const container = document.getElementById('friends-chart');
    if (!container) return;

    const friends = SU_DONGPO_DATA.friends;

    // 构建关系图数据 - 使用圆形布局更稳定
    const nodes = [
        {
            name: '苏轼',
            symbolSize: 70,
            category: 0,
            fixed: true,
            x: 300,
            y: 200,
            itemStyle: {
                color: '#8B2323'
            },
            label: {
                show: true,
                fontSize: 14,
                fontWeight: 'bold'
            }
        }
    ];

    const links = [];

    // 分类
    const categories = [
        { name: '苏轼' },
        { name: '家人' },
        { name: '前辈' },
        { name: '后辈' },
        { name: '友人' },
        { name: '僧人' },
        { name: '政坛' },
        { name: '文人' }
    ];

    const categoryMap = {
        '家人': 1,
        '前辈': 2,
        '后辈': 3,
        '友人': 4,
        '僧人': 5,
        '政坛': 6,
        '文人': 7
    };

    // 为好友节点设置圆形布局位置
    const centerX = 300;
    const centerY = 200;
    const radius = 150;

    friends.forEach((friend, index) => {
        const angle = (index / friends.length) * 2 * Math.PI - Math.PI / 2;
        const nodeSize = Math.min(25 + friend.interactionCount / 4, 45);

        nodes.push({
            name: friend.name,
            symbolSize: nodeSize,
            category: categoryMap[friend.type] || 4,
            value: friend.interactionCount,
            x: centerX + radius * Math.cos(angle),
            y: centerY + radius * Math.sin(angle)
        });

        // 连线的粗细根据互动次数决定
        links.push({
            source: '苏轼',
            target: friend.name,
            value: friend.interactionCount,
            lineStyle: {
                width: Math.max(1, friend.interactionCount / 15),
                color: '#C9A227'
            }
        });
    });

    const chart = echarts.init(container);

    const option = {
        title: {
            text: '苏东坡的社交网络',
            subtext: '节点大小和连线粗细代表互动次数',
            left: 'center',
            top: 10,
            textStyle: {
                fontSize: 16,
                color: '#2C2C2C'
            },
            subtextStyle: {
                fontSize: 12,
                color: '#666'
            }
        },
        tooltip: {
            trigger: 'item',
            formatter: function(params) {
                if (params.dataType === 'node') {
                    if (params.name === '苏轼') {
                        return `<strong>${params.name}</strong><br/>北宋文豪`;
                    }
                    const friend = friends.find(f => f.name === params.name);
                    if (friend) {
                        return `<strong>${friend.name}</strong><br/>
                                关系: ${friend.relation}<br/>
                                类型: ${friend.type}<br/>
                                <span style="color:#8B2323;font-weight:bold;">互动次数: ${friend.interactionCount}次</span>`;
                    }
                    return params.name;
                } else if (params.dataType === 'edge') {
                    return `${params.data.source} ↔ ${params.data.target}<br/>互动: ${params.data.value}次`;
                }
                return '';
            }
        },
        legend: {
            data: categories.map(c => c.name),
            orient: 'horizontal',
            bottom: 10,
            itemWidth: 15,
            itemHeight: 10
        },
        series: [
            {
                type: 'graph',
                layout: 'none',  // 使用预设位置，不使用力导向
                data: nodes,
                links: links,
                categories: categories,
                roam: true,
                draggable: true,
                label: {
                    show: true,
                    position: 'bottom',
                    formatter: '{b}',
                    fontSize: 11,
                    color: '#333'
                },
                edgeSymbol: ['none', 'arrow'],
                edgeSymbolSize: [0, 8],
                emphasis: {
                    focus: 'adjacency',
                    lineStyle: {
                        width: 6
                    },
                    itemStyle: {
                        shadowBlur: 10,
                        shadowColor: 'rgba(0, 0, 0, 0.3)'
                    }
                },
                lineStyle: {
                    color: '#C9A227',
                    curveness: 0.2,
                    opacity: 0.7
                }
            }
        ],
        color: ['#8B2323', '#DAA520', '#5B8C5A', '#4682B4', '#D4A574', '#9370DB', '#20B2AA', '#CD853F']
    };

    chart.setOption(option);

    // 响应式
    window.addEventListener('resize', () => chart.resize());
}

function initFriendCards() {
    const container = document.getElementById('friend-cards');
    if (!container) return;

    const friends = SU_DONGPO_DATA.friends;

    // 按互动次数排序
    const sortedFriends = [...friends].sort((a, b) => b.interactionCount - a.interactionCount);

    container.innerHTML = sortedFriends.map(friend => `
        <div class="friend-card" onclick="showFriendDetail('${friend.name}')">
            <div class="friend-header">
                <h4>${friend.name}</h4>
                <span class="friend-type">${friend.type}</span>
            </div>
            <p class="relation">${friend.relation}</p>
            <div class="interaction-bar">
                <span class="interaction-label">互动次数</span>
                <div class="bar-container">
                    <div class="bar-fill" style="width: ${(friend.interactionCount / 200) * 100}%"></div>
                </div>
                <span class="interaction-count">${friend.interactionCount}次</span>
            </div>
        </div>
    `).join('');
}

function showFriendDetail(name) {
    const friend = SU_DONGPO_DATA.friends.find(f => f.name === name);
    if (!friend) return;

    // 创建弹窗而不是使用alert
    const modal = document.createElement('div');
    modal.className = 'friend-modal';
    modal.innerHTML = `
        <div class="friend-modal-content">
            <span class="modal-close" onclick="this.parentElement.parentElement.remove()">×</span>
            <h3>${friend.name}</h3>
            <div class="modal-info">
                <p><strong>关系：</strong>${friend.relation}</p>
                <p><strong>类型：</strong>${friend.type}</p>
                <p class="highlight"><strong>互动次数：</strong>${friend.interactionCount}次</p>
            </div>
            <p class="modal-desc">${friend.description}</p>
            ${friend.famousQuote ? `<blockquote class="modal-quote">"${friend.famousQuote}"</blockquote>` : ''}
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
    modal.querySelector('.friend-modal-content').style.cssText = `
        background: #FDF5E6;
        padding: 30px;
        border-radius: 15px;
        max-width: 450px;
        width: 90%;
        position: relative;
        box-shadow: 0 10px 30px rgba(0,0,0,0.3);
    `;
    modal.querySelector('.modal-close').style.cssText = `
        position: absolute;
        top: 10px;
        right: 15px;
        font-size: 1.5rem;
        cursor: pointer;
        color: #666;
    `;
    modal.querySelector('.modal-info').style.cssText = `
        margin: 15px 0;
        padding: 15px;
        background: rgba(139,35,35,0.05);
        border-radius: 8px;
    `;
    modal.querySelector('.highlight').style.cssText = `
        color: #8B2323;
        font-weight: bold;
    `;
    modal.querySelector('.modal-desc').style.cssText = `
        color: #333;
        line-height: 1.8;
        margin: 15px 0;
    `;
    if (modal.querySelector('.modal-quote')) {
        modal.querySelector('.modal-quote').style.cssText = `
            margin: 15px 0;
            padding: 15px;
            border-left: 3px solid #C9A227;
            background: rgba(201,162,39,0.1);
            font-style: italic;
            color: #666;
        `;
    }

    modal.addEventListener('click', function(e) {
        if (e.target === modal) {
            modal.remove();
        }
    });

    document.body.appendChild(modal);
}
