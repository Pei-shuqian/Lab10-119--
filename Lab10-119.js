// lab10-119.js 定时器轮播核心代码
let dir = 1; // 1=从左向右滚动，-1=反向滚动
let allCarousels = [];

// 初始化所有轮播图
function initCarousel() {
    let carouselList = document.querySelectorAll(".carousel-inner");
    carouselList.forEach(item => {
        allCarousels.push({
            el: item,
            pos: 0
        });
    });
}

// 轮播播放函数（百分比移动，永不聚集）
function playCarousel() {
    allCarousels.forEach(item => {
        // 每次移动 0.5%
        item.pos += dir * 0.5;

        // 边界判断，无限循环
        if (item.pos > 0) {
            item.pos = -400;
        }
        if (item.pos < -400) {
            item.pos = 0;
        }

        // 设置位置
        item.el.style.left = item.pos + "%";
    });
}

// 30秒自动反转方向
setInterval(() => {
    dir *= -1;
}, 30000);

// 页面加载完成后启动
window.onload = function () {
    initCarousel();
    setInterval(playCarousel, 30);
};