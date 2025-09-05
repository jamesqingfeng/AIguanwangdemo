// 等待DOM加载完成
 document.addEventListener('DOMContentLoaded', function() {
    // 移动端菜单开关
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const mobileMenu = document.getElementById('mobileMenu');
    
    if (mobileMenuBtn && mobileMenu) {
        mobileMenuBtn.addEventListener('click', function() {
            mobileMenu.classList.toggle('active');
            // 切换图标
            const icon = mobileMenuBtn.querySelector('i');
            if (mobileMenu.classList.contains('active')) {
                icon.classList.remove('fa-bars');
                icon.classList.add('fa-times');
            } else {
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }
        });
    }
    
    // 移动端下拉菜单
    const mobileDropdownToggles = document.querySelectorAll('.mobile-dropdown-toggle');
    
    mobileDropdownToggles.forEach(toggle => {
        toggle.addEventListener('click', function(e) {
            e.preventDefault();
            const parent = this.closest('.mobile-dropdown');
            parent.classList.toggle('active');
            // 切换图标方向
            const icon = this.querySelector('i');
            if (parent.classList.contains('active')) {
                icon.style.transform = 'rotate(180deg)';
            } else {
                icon.style.transform = 'rotate(0)';
            }
        });
    });
    
    // 解决方案标签页切换
    const tabBtns = document.querySelectorAll('.tab-btn');
    const tabPanels = document.querySelectorAll('.tab-panel');
    
    tabBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            // 移除所有激活状态
            tabBtns.forEach(b => b.classList.remove('active'));
            tabPanels.forEach(panel => panel.classList.remove('active'));
            
            // 添加当前激活状态
            this.classList.add('active');
            const tabId = this.getAttribute('data-tab');
            const activePanel = document.getElementById(tabId + '-panel');
            if (activePanel) {
                activePanel.classList.add('active');
            }
        });
    });
    
    // 免费试用模态框
    const freeTrialBtns = document.querySelectorAll('#freeTrialBtn, #floatingTrialBtn');
    const trialModal = document.getElementById('trialModal');
    const closeBtn = trialModal.querySelector('.close-btn');
    const trialForm = document.getElementById('trialForm');
    
    // 打开模态框
    freeTrialBtns.forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            trialModal.classList.add('active');
            document.body.style.overflow = 'hidden'; // 防止背景滚动
        });
    });
    
    // 关闭模态框
    function closeModal() {
        trialModal.classList.remove('active');
        document.body.style.overflow = ''; // 恢复背景滚动
    }
    
    closeBtn.addEventListener('click', closeModal);
    
    // 点击模态框外部关闭
    trialModal.addEventListener('click', function(e) {
        if (e.target === trialModal) {
            closeModal();
        }
    });
    
    // 表单提交处理
    trialForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // 获取表单数据
        const formData = {
            name: document.getElementById('name').value,
            company: document.getElementById('company').value,
            phone: document.getElementById('phone').value,
            email: document.getElementById('email').value,
            message: document.getElementById('message').value
        };
        
        // 在实际应用中，这里应该有AJAX请求发送表单数据到服务器
        console.log('表单数据:', formData);
        
        // 模拟提交成功
        alert('感谢您的咨询！我们的团队将尽快与您联系。');
        trialForm.reset();
        closeModal();
    });
    
    // 页面滚动时导航栏样式变化
    const navbar = document.querySelector('.navbar');
    let lastScrollTop = 0;
    
    window.addEventListener('scroll', function() {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        
        if (scrollTop > 50) {
            navbar.style.padding = '0';
            navbar.style.boxShadow = '0 4px 12px rgba(0, 0, 0, 0.1)';
        } else {
            navbar.style.padding = '';
            navbar.style.boxShadow = '';
        }
        
        lastScrollTop = scrollTop;
        
        // 滚动动画效果
        checkScrollAnimation();
    });
    
    // 滚动动画效果
    function checkScrollAnimation() {
        const animatedElements = document.querySelectorAll('.ability-item');
        
        animatedElements.forEach(element => {
            const elementTop = element.getBoundingClientRect().top;
            const elementBottom = element.getBoundingClientRect().bottom;
            const isVisible = (elementTop < window.innerHeight - 100) && (elementBottom > 0);
            
            if (isVisible && !element.classList.contains('reveal-left') && !element.classList.contains('reveal-center') && !element.classList.contains('reveal-right')) {
                // 根据位置添加不同的动画类
                const elementIndex = Array.from(animatedElements).indexOf(element);
                if (elementIndex === 0) {
                    element.classList.add('reveal-left');
                } else if (elementIndex === 1) {
                    element.classList.add('reveal-center');
                } else if (elementIndex === 2) {
                    element.classList.add('reveal-right');
                }
            }
        });
    }
    
    // 简单的粒子背景效果
    function createParticles() {
        const particlesContainer = document.getElementById('particles');
        if (!particlesContainer) return;
        
        const particleCount = 50;
        
        for (let i = 0; i < particleCount; i++) {
            const particle = document.createElement('div');
            
            // 随机大小、位置和动画
            const size = Math.random() * 4 + 1;
            const posX = Math.random() * 100;
            const posY = Math.random() * 100;
            const delay = Math.random() * 5;
            const duration = Math.random() * 10 + 10;
            
            // 设置样式
            particle.style.position = 'absolute';
            particle.style.width = size + 'px';
            particle.style.height = size + 'px';
            particle.style.backgroundColor = 'rgba(255, 255, 255, ' + (Math.random() * 0.5 + 0.2) + ')';
            particle.style.borderRadius = '50%';
            particle.style.left = posX + 'vw';
            particle.style.top = posY + 'vh';
            particle.style.animation = 'float ' + duration + 's ease-in-out ' + delay + 's infinite';
            particle.style.boxShadow = '0 0 8px rgba(255, 255, 255, 0.5)';
            
            particlesContainer.appendChild(particle);
        }
    }
    
    // 添加浮动动画
    const style = document.createElement('style');
    style.textContent = `
        @keyframes float {
            0%, 100% {
                transform: translateY(0) translateX(0);
                opacity: 0.3;
            }
            25% {
                transform: translateY(-20px) translateX(10px);
                opacity: 0.5;
            }
            50% {
                transform: translateY(0) translateX(20px);
                opacity: 0.7;
            }
            75% {
                transform: translateY(20px) translateX(10px);
                opacity: 0.5;
            }
        }
    `;
    document.head.appendChild(style);
    
    // 初始化粒子背景
    createParticles();
    
    // 平滑滚动
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80, // 考虑导航栏高度
                    behavior: 'smooth'
                });
                
                // 如果是移动端，点击后关闭菜单
                if (mobileMenu && mobileMenu.classList.contains('active')) {
                    mobileMenu.classList.remove('active');
                    const icon = mobileMenuBtn.querySelector('i');
                    icon.classList.remove('fa-times');
                    icon.classList.add('fa-bars');
                }
            }
        });
    });
    
    // 初始检查动画元素
    checkScrollAnimation();
});