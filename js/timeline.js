/**
 * 时间轴模块
 */

function initTimeline() {
    const container = document.getElementById('timeline-events');
    if (!container) return;

    const events = SU_DONGPO_DATA.timeline;

    container.innerHTML = events.map((event, index) => `
        <div class="timeline-event" onclick="showTimelineDetail(${index})">
            <div class="event-dot" style="background-color: ${getEventColor(event.type)}"></div>
            <span class="event-year">${event.year}</span>
            <span class="event-title">${event.title}</span>
        </div>
    `).join('');

    // 初始化职位变迁图
    initCareerChart();
}

function getEventColor(type) {
    const colors = {
        'birth': '#5B8C5A',      // 绿色 - 出生
        'death': '#7B68EE',      // 紫色 - 去世
        'achievement': '#C9A227', // 金色 - 成就
        'work': '#4682B4',       // 蓝色 - 任职
        'exile': '#8B2323',      // 红色 - 贬谪
        'travel': '#20B2AA',     // 青色 - 旅行
        'tragedy': '#696969',    // 灰色 - 悲剧
        'life': '#D4A574',       // 棕色 - 生活
        'family': '#DAA520'      // 金棕色 - 家庭
    };
    return colors[type] || '#8B2323';
}

function showTimelineDetail(index) {
    const event = SU_DONGPO_DATA.timeline[index];
    const detailDiv = document.getElementById('timeline-detail');

    document.getElementById('detail-title').textContent = `${event.year}年：${event.title}`;
    document.getElementById('detail-age').textContent = `时年${event.age}岁`;
    document.getElementById('detail-text').textContent = event.description;

    const poemDiv = document.getElementById('detail-poem');
    if (event.poem) {
        poemDiv.innerHTML = `
            <strong>相关作品：</strong>《${event.poem.title}》(${event.poem.year}年)<br>
            <em>"${event.poem.excerpt}"</em>
        `;
        poemDiv.style.display = 'block';
    } else {
        poemDiv.style.display = 'none';
    }

    detailDiv.classList.add('active');
}

function closeTimelineDetail() {
    document.getElementById('timeline-detail').classList.remove('active');
}

// 职位变迁折线图
function initCareerChart() {
    const container = document.getElementById('career-chart');
    if (!container || typeof echarts === 'undefined') return;

    const careerData = SU_DONGPO_DATA.careerTimeline;

    const chart = echarts.init(container);

    // 根据类型设置颜色
    const colors = careerData.map(item => {
        if (item.type === 'exile') return '#8B2323';
        if (item.type === 'success') return '#5B8C5A';
        if (item.type === 'death') return '#7B68EE';
        return '#4682B4';
    });

    const option = {
        tooltip: {
            trigger: 'item',
            formatter: function(params) {
                const data = careerData[params.dataIndex];
                return `<strong>${data.year}年 (${data.age}岁)</strong><br/>
                        职位：${data.position}<br/>
                        ${data.description}`;
            }
        },
        grid: {
            left: '8%',
            right: '8%',
            top: '15%',
            bottom: '15%'
        },
        xAxis: {
            type: 'category',
            data: careerData.map(d => d.year),
            axisLabel: {
                interval: 2,
                fontSize: 11,
                color: '#666'
            },
            axisLine: {
                lineStyle: { color: '#D4A574' }
            }
        },
        yAxis: {
            type: 'value',
            min: 0,
            max: 10,
            name: '职位等级',
            axisLine: {
                lineStyle: { color: '#D4A574' }
            },
            splitLine: {
                lineStyle: { color: '#f0f0f0', type: 'dashed' }
            }
        },
        series: [
            {
                name: '职位等级',
                type: 'line',
                data: careerData.map(d => d.rank),
                smooth: true,
                symbol: 'circle',
                symbolSize: 12,
                itemStyle: {
                    color: function(params) {
                        return colors[params.dataIndex];
                    }
                },
                lineStyle: {
                    width: 3,
                    color: {
                        type: 'linear',
                        x: 0, y: 0, x2: 1, y2: 0,
                        colorStops: [
                            { offset: 0, color: '#5B8C5A' },
                            { offset: 0.5, color: '#C9A227' },
                            { offset: 1, color: '#8B2323' }
                        ]
                    }
                },
                areaStyle: {
                    color: {
                        type: 'linear',
                        x: 0, y: 0, x2: 0, y2: 1,
                        colorStops: [
                            { offset: 0, color: 'rgba(139, 35, 35, 0.3)' },
                            { offset: 1, color: 'rgba(139, 35, 35, 0.05)' }
                        ]
                    }
                },
                emphasis: {
                    itemStyle: {
                        shadowBlur: 10,
                        shadowColor: 'rgba(0,0,0,0.3)'
                    }
                }
            }
        ]
    };

    chart.setOption(option);

    // 响应式
    window.addEventListener('resize', () => chart.resize());
}

// 点击背景关闭
document.addEventListener('DOMContentLoaded', function() {
    const detailDiv = document.getElementById('timeline-detail');
    if (detailDiv) {
        detailDiv.addEventListener('click', function(e) {
            if (e.target === detailDiv) {
                closeTimelineDetail();
            }
        });
    }
});
