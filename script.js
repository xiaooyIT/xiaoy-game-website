// 圈钱跑路官网交互脚本

document.addEventListener('DOMContentLoaded', () => {
    const menuToggle = document.getElementById('menuToggle');
    const nav = document.getElementById('nav');

    if (menuToggle && nav) {
        menuToggle.addEventListener('click', () => {
            nav.classList.toggle('active');
            menuToggle.classList.toggle('active');
        });

        // 点击导航链接后关闭菜单
        nav.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                nav.classList.remove('active');
                menuToggle.classList.remove('active');
            });
        });
    }

    // 平滑滚动已由 CSS 处理，这里可扩展其他交互
    console.log('圈钱跑路官网已加载 · XIAOOY.COM');
});
