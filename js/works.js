/**
 * 作品统计模块 - 使用ECharts
 */

let pieChart = null;
let barChart = null;

function initWorks() {
    initWorksPieChart();
    initWorksBarChart();
    initFamousWorks();
}

function initWorksPieChart() {
    const container = document.getElementById('works-pie-chart');
    if (!container) return;

    pieChart = echarts.init(container);

    const worksData = SU_DONGPO_DATA.works.categories.map(cat => ({
        value: cat.count,
        name: cat.name,
        itemStyle: {
            color: cat.color
        }
    }));

    const option = {
        title: {
            text: '作品类型分布',
            left: 'center',
            textStyle: {
                fontSize: 16,
                color: '#2C2C2C'
            }
        },
        tooltip: {
            trigger: 'item',
            formatter: '{b}: {c}篇 ({d}%)'
        },
        legend: {
            orient: 'horizontal',
            bottom: 10,
            data: worksData.map(d => d.name)
        },
        series: [
            {
                name: '作品数量',
                type: 'pie',
                radius: ['40%', '70%'],
                center: ['50%', '50%'],
                avoidLabelOverlap: false,
                itemStyle: {
                    borderRadius: 10,
                    borderColor: '#fff',
                    borderWidth: 2
                },
                label: {
                    show: true,
                    formatter: '{b}\n{c}篇'
                },
                emphasis: {
                    label: {
                        show: true,
                        fontSize: 16,
                        fontWeight: 'bold'
                    }
                },
                data: worksData
            }
        ]
    };

    pieChart.setOption(option);
}

function initWorksBarChart() {
    const container = document.getElementById('works-bar-chart');
    if (!container) return;

    barChart = echarts.init(container);

    const periodData = SU_DONGPO_DATA.works.byPeriod;

    const option = {
        tooltip: {
            trigger: 'axis',
            axisPointer: {
                type: 'shadow'
            },
            formatter: function(params) {
                const data = params[0];
                const period = periodData[data.dataIndex];
                return `${period.period}<br/>作品数量: ${period.count}篇<br/>${period.description}`;
            }
        },
        grid: {
            left: '3%',
            right: '4%',
            bottom: '15%',
            containLabel: true
        },
        xAxis: {
            type: 'category',
            data: periodData.map(p => p.period.replace(/\(.*\)/, '\n(...)')),
            axisLabel: {
                interval: 0,
                fontSize: 11,
                color: '#666'
            },
            axisLine: {
                lineStyle: {
                    color: '#D4A574'
                }
            }
        },
        yAxis: {
            type: 'value',
            name: '作品数(篇)',
            axisLine: {
                lineStyle: {
                    color: '#D4A574'
                }
            },
            splitLine: {
                lineStyle: {
                    color: '#f0f0f0'
                }
            }
        },
        series: [
            {
                name: '作品数量',
                type: 'bar',
                barWidth: '50%',
                data: periodData.map((p, index) => ({
                    value: p.count,
                    itemStyle: {
                        color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
                            { offset: 0, color: '#C9A227' },
                            { offset: 1, color: '#8B2323' }
                        ])
                    }
                })),
                label: {
                    show: true,
                    position: 'top',
                    formatter: '{c}篇'
                }
            }
        ]
    };

    barChart.setOption(option);
}

function initFamousWorks() {
    const container = document.getElementById('famous-works-cards');
    if (!container) return;

    // 按年份排序
    const famousWorks = [...SU_DONGPO_DATA.works.famousWorks].sort((a, b) => a.year - b.year);

    container.innerHTML = famousWorks.map((work, index) => `
        <div class="work-card" onclick="showWorkDetail(${index})">
            <h4>《${work.title}》</h4>
            <p class="work-year">${work.type} · ${work.year}年 · ${work.location}</p>
            <p class="work-excerpt">"${work.excerpt}"</p>
            <p class="work-hint">点击查看全文 →</p>
        </div>
    `).join('');
}

function showWorkDetail(index) {
    // 按年份排序后获取作品
    const famousWorks = [...SU_DONGPO_DATA.works.famousWorks].sort((a, b) => a.year - b.year);
    const work = famousWorks[index];
    if (!work) return;

    // 创建弹窗
    const modal = document.createElement('div');
    modal.className = 'work-modal';
    modal.innerHTML = `
        <div class="work-modal-content">
            <span class="modal-close" onclick="this.parentElement.parentElement.remove()">×</span>
            <div class="work-modal-header">
                <h3>《${work.title}》</h3>
                <p class="work-meta">${work.type} · ${work.year}年 · ${work.location}</p>
            </div>
            <div class="work-modal-body">
                <div class="full-text">
                    <h4>原文</h4>
                    <div class="text-content">${work.fullText.replace(/\n/g, '<br>')}</div>
                </div>
                <div class="annotation">
                    <h4>注释与赏析</h4>
                    <div class="annotation-content">${work.annotation.replace(/\n/g, '<br>')}</div>
                </div>
            </div>
            <div class="work-modal-footer">
                <p class="significance"><strong>意义：</strong>${work.significance}</p>
            </div>
        </div>
    `;

    modal.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        background: rgba(0,0,0,0.7);
        display: flex;
        justify-content: center;
        align-items: center;
        z-index: 3000;
        padding: 20px;
    `;

    const content = modal.querySelector('.work-modal-content');
    content.style.cssText = `
        background: #FDF5E6;
        padding: 30px;
        border-radius: 15px;
        max-width: 700px;
        width: 100%;
        max-height: 85vh;
        overflow-y: auto;
        position: relative;
        box-shadow: 0 10px 40px rgba(0,0,0,0.3);
    `;

    modal.querySelector('.modal-close').style.cssText = `
        position: absolute;
        top: 15px;
        right: 20px;
        font-size: 1.8rem;
        cursor: pointer;
        color: #666;
        line-height: 1;
    `;

    modal.querySelector('.work-modal-header').style.cssText = `
        text-align: center;
        margin-bottom: 25px;
        padding-bottom: 15px;
        border-bottom: 2px solid #D4A574;
    `;

    modal.querySelector('.work-modal-header h3').style.cssText = `
        color: #8B2323;
        font-size: 1.6rem;
        margin-bottom: 8px;
    `;

    modal.querySelector('.work-meta').style.cssText = `
        color: #C9A227;
        font-size: 0.9rem;
    `;

    modal.querySelector('.work-modal-body').style.cssText = `
        margin-bottom: 20px;
    `;

    modal.querySelector('.full-text').style.cssText = `
        background: rgba(139,35,35,0.05);
        padding: 20px;
        border-radius: 10px;
        margin-bottom: 20px;
    `;

    modal.querySelector('.full-text h4').style.cssText = `
        color: #8B2323;
        font-size: 1rem;
        margin-bottom: 12px;
        padding-bottom: 8px;
        border-bottom: 1px solid #D4A574;
    `;

    modal.querySelector('.text-content').style.cssText = `
        color: #333;
        line-height: 2;
        font-size: 1rem;
        text-align: center;
    `;

    modal.querySelector('.annotation').style.cssText = `
        background: rgba(201,162,39,0.1);
        padding: 20px;
        border-radius: 10px;
    `;

    modal.querySelector('.annotation h4').style.cssText = `
        color: #8B6914;
        font-size: 1rem;
        margin-bottom: 12px;
        padding-bottom: 8px;
        border-bottom: 1px solid #C9A227;
    `;

    modal.querySelector('.annotation-content').style.cssText = `
        color: #555;
        line-height: 1.8;
        font-size: 0.95rem;
    `;

    modal.querySelector('.work-modal-footer').style.cssText = `
        text-align: center;
        padding-top: 15px;
        border-top: 1px solid #D4A574;
    `;

    modal.querySelector('.significance').style.cssText = `
        color: #666;
        font-size: 0.9rem;
    `;

    // 点击背景关闭
    modal.addEventListener('click', function(e) {
        if (e.target === modal) {
            modal.remove();
        }
    });

    // ESC键关闭
    modal.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            modal.remove();
        }
    });

    document.body.appendChild(modal);
}

// 窗口大小改变时重绘图表
window.addEventListener('resize', function() {
    if (pieChart) pieChart.resize();
    if (barChart) barChart.resize();
});
