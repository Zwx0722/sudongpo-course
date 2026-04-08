/**
 * 主入口文件
 */

document.addEventListener('DOMContentLoaded', function() {
    console.log('苏东坡课程正在初始化...');

    // 初始化所有模块
    initTimeline();
    initMap();
    initWorks();
    initWordCloud();
    initFriends();
    initFood();
    initQuiz();

    // 平滑滚动导航
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const headerHeight = document.querySelector('.main-header').offsetHeight;
                const targetPosition = target.offsetTop - headerHeight;
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // 滚动动画
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, {
        threshold: 0.1
    });

    document.querySelectorAll('.module').forEach(module => {
        observer.observe(module);
    });

    console.log('苏东坡课程初始化完成！');
});

// 添加模块可见动画
document.head.insertAdjacentHTML('beforeend', `
    <style>
        .module {
            opacity: 0;
            transform: translateY(30px);
            transition: opacity 0.6s ease, transform 0.6s ease;
        }
        .module.visible {
            opacity: 1;
            transform: translateY(0);
        }
    </style>
`);
