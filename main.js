// DOM加载完成后执行
document.addEventListener('DOMContentLoaded', function() {
    // 添加页面加载动画
    document.body.classList.add('loaded');
    
    // 技能进度条动画
    const skillProgressBars = document.querySelectorAll('.skill-progress');
    
    // 观察元素是否进入视口
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.style.width = entry.target.style.width;
                }, 300);
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1
    });
    
    // 为每个进度条添加观察
    skillProgressBars.forEach(bar => {
        observer.observe(bar);
    });
    
    // 证书预览功能
    const certificateModals = document.querySelectorAll('.certificate-preview');
    const modal = document.getElementById('certificate-modal');
    const modalImage = document.getElementById('modal-image');
    
    // 打开模态框
    certificateModals.forEach(card => {
        const certificateImage = card.querySelector('.certificate-image');
        
        certificateImage.addEventListener('click', function() {
            const imgSrc = this.querySelector('.certificate-img').src;
            modal.style.display = 'flex';
            modalImage.src = imgSrc;
            document.body.style.overflow = 'hidden'; // 防止背景滚动
        });
    });
    
    // 关闭模态框
    function hideModal() {
        modal.style.display = 'none';
        document.body.style.overflow = ''; // 恢复背景滚动
    }
    
    // 点击图片或背景关闭模态框
    if (modal) {
        modal.addEventListener('click', hideModal);
    }
    
    // 按下ESC键关闭模态框
    document.addEventListener('keydown', function(event) {
        if (event.key === 'Escape' && modal && modal.style.display === 'flex') {
            hideModal();
        }
    });
    
    // 表单提交处理
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // 获取表单数据
            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            const message = document.getElementById('message').value;
            
            // 简单的表单验证
            if (name && email && message) {
                // 在实际项目中，这里会发送数据到服务器
                // 这里仅作演示
                console.log('表单提交:', { name, email, message });
                
                // 显示提交成功消息
                const submitButton = contactForm.querySelector('button[type="submit"]');
                const originalText = submitButton.textContent;
                
                submitButton.disabled = true;
                submitButton.textContent = '发送中...';
                
                // 模拟提交延迟
                setTimeout(() => {
                    submitButton.textContent = '发送成功!';
                    submitButton.style.backgroundColor = '#2ecc71';
                    
                    // 重置表单
                    contactForm.reset();
                    
                    // 恢复按钮状态
                    setTimeout(() => {
                        submitButton.textContent = originalText;
                        submitButton.disabled = false;
                        submitButton.style.backgroundColor = '';
                    }, 2000);
                }, 1500);
            } else {
                alert('请填写所有必填字段');
            }
        });
    }
    
    // 平滑滚动效果增强
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                // 获取目标位置
                const targetPosition = targetElement.getBoundingClientRect().top + window.pageYOffset - 80;
                const startPosition = window.pageYOffset;
                const distance = targetPosition - startPosition;
                const duration = 800; // 滚动持续时间
                let startTime = null;
                
                // 缓动函数
                function ease(t, b, c, d) {
                    t /= d / 2;
                    if (t < 1) return c / 2 * t * t + b;
                    t--;
                    return -c / 2 * (t * (t - 2) - 1) + b;
                }
                
                // 滚动动画
                function animation(currentTime) {
                    if (startTime === null) startTime = currentTime;
                    const timeElapsed = currentTime - startTime;
                    const run = ease(timeElapsed, startPosition, distance, duration);
                    window.scrollTo(0, run);
                    if (timeElapsed < duration) requestAnimationFrame(animation);
                }
                
                requestAnimationFrame(animation);
            }
        });
    });
    
    // 滚动监听，添加/移除导航栏样式
    const header = document.querySelector('header');
    window.addEventListener('scroll', function() {
        if (window.scrollY > 50) {
            header.style.transform = 'translateY(0)';
            header.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.15)';
            header.style.backdropFilter = 'blur(10px)';
        } else {
            header.style.transform = 'translateY(0)';
            header.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.1)';
            header.style.backdropFilter = 'blur(5px)';
        }
    });
    
    // 项目卡片悬停效果增强
    const projectItems = document.querySelectorAll('.project-item');
    projectItems.forEach(item => {
        item.addEventListener('mouseenter', function() {
            const img = this.querySelector('img');
            const title = this.querySelector('h3');
            
            img.style.transform = 'scale(1.08)';
            img.style.filter = 'brightness(1.1)';
            title.style.transform = 'translateY(-5px)';
            title.style.color = '#667eea';
        });
        
        item.addEventListener('mouseleave', function() {
            const img = this.querySelector('img');
            const title = this.querySelector('h3');
            
            img.style.transform = 'scale(1)';
            img.style.filter = 'brightness(1)';
            title.style.transform = 'translateY(0)';
            title.style.color = '';
        });
    });
    
    // 图片加载失败处理
    const images = document.querySelectorAll('img');
    images.forEach(img => {
        img.addEventListener('error', function() {
            // 如果图片加载失败，显示占位图
            this.src = 'data:image/svg+xml;charset=UTF-8,<svg xmlns="http://www.w3.org/2000/svg" width="400" height="300" viewBox="0 0 400 300"><rect width="400" height="300" fill="%23f0f4f8"/><text x="200" y="150" font-family="Arial" font-size="20" text-anchor="middle" fill="%2395a5a6">图片加载失败</text></svg>';
            this.alt = '图片加载失败';
        });
        
        // 图片淡入效果
        if (img.complete) {
            img.style.opacity = '1';
        } else {
            img.style.opacity = '0';
            img.style.transition = 'opacity 0.8s ease';
            
            img.addEventListener('load', function() {
                setTimeout(() => {
                    this.style.opacity = '1';
                }, 100);
            });
        }
    });
    
    // 页面加载动画 - 元素逐个显示
    function revealOnScroll() {
        const elements = document.querySelectorAll('.container > *');
        
        elements.forEach(element => {
            const elementTop = element.getBoundingClientRect().top;
            const windowHeight = window.innerHeight;
            
            if (elementTop < windowHeight - 50) {
                element.style.opacity = '1';
                element.style.transform = 'translateY(0)';
            }
        });
    }
    
    // 初始化页面元素的透明度和位置
    document.querySelectorAll('.container > *').forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(30px)';
        element.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
    });
    
    // 添加随机延迟，使元素错落有致地出现
    const sections = document.querySelectorAll('section');
    sections.forEach((section, index) => {
        setTimeout(() => {
            section.style.opacity = '1';
            section.style.transform = 'translateY(0)';
        }, 200 * index);
    });
    
    // 初始调用一次，处理首屏内容
    setTimeout(revealOnScroll, 500);
    
    // 监听滚动事件，处理滚动时的渐入效果
    window.addEventListener('scroll', revealOnScroll);
    
    // 表单输入动画效果
    const formInputs = document.querySelectorAll('input, textarea');
    formInputs.forEach(input => {
        input.addEventListener('focus', function() {
            this.parentElement.style.transform = 'translateY(-5px)';
            this.parentElement.style.transition = 'transform 0.3s ease';
        });
        
        input.addEventListener('blur', function() {
            this.parentElement.style.transform = 'translateY(0)';
        });
    });
    
    // 添加粒子背景效果
    createParticleBackground();
});

// 创建粒子背景效果
function createParticleBackground() {
    // 检查是否在浏览器环境
    if (typeof window === 'undefined') return;
    
    const canvas = document.createElement('canvas');
    canvas.style.position = 'fixed';
    canvas.style.top = '0';
    canvas.style.left = '0';
    canvas.style.width = '100%';
    canvas.style.height = '100%';
    canvas.style.zIndex = '-1';
    document.body.appendChild(canvas);
    
    const ctx = canvas.getContext('2d');
    let particlesArray = [];
    let mouse = {
        x: null,
        y: null,
        radius: 150
    };
    
    // 设置canvas尺寸
    function setCanvasSize() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }
    
    setCanvasSize();
    window.addEventListener('resize', setCanvasSize);
    
    // 监听鼠标移动
    window.addEventListener('mousemove', function(event) {
        mouse.x = event.x;
        mouse.y = event.y;
    });
    
    // 创建粒子
    class Particle {
        constructor() {
            this.x = Math.random() * canvas.width;
            this.y = Math.random() * canvas.height;
            this.size = Math.random() * 3 + 1;
            this.speedX = Math.random() * 0.5 - 0.25;
            this.speedY = Math.random() * 0.5 - 0.25;
            this.color = `rgba(${Math.random() * 255}, ${Math.random() * 255}, ${Math.random() * 255}, ${Math.random() * 0.5 + 0.2})`;
        }
        
        update() {
            this.x += this.speedX;
            this.y += this.speedY;
            
            if (this.x > canvas.width) this.x = 0;
            else if (this.x < 0) this.x = canvas.width;
            
            if (this.y > canvas.height) this.y = 0;
            else if (this.y < 0) this.y = canvas.height;
        }
        
        draw() {
            ctx.fillStyle = this.color;
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fill();
        }
    }
    
    // 初始化粒子
    function init() {
        particlesArray = [];
        const particleCount = Math.floor(canvas.width * canvas.height / 20000);
        for (let i = 0; i < particleCount; i++) {
            particlesArray.push(new Particle());
        }
    }
    
    // 连接粒子
    function connectParticles() {
        for (let a = 0; a < particlesArray.length; a++) {
            for (let b = a; b < particlesArray.length; b++) {
                const dx = particlesArray[a].x - particlesArray[b].x;
                const dy = particlesArray[a].y - particlesArray[b].y;
                const distance = Math.sqrt(dx * dx + dy * dy);
                
                if (distance < 100) {
                    ctx.beginPath();
                    ctx.strokeStyle = `rgba(102, 126, 234, ${0.3 - distance/1000})`;
                    ctx.lineWidth = 0.3;
                    ctx.moveTo(particlesArray[a].x, particlesArray[a].y);
                    ctx.lineTo(particlesArray[b].x, particlesArray[b].y);
                    ctx.stroke();
                }
            }
            
            // 粒子与鼠标的连接
            const dx = particlesArray[a].x - mouse.x;
            const dy = particlesArray[a].y - mouse.y;
            const distance = Math.sqrt(dx * dx + dy * dy);
            
            if (distance < mouse.radius) {
                ctx.beginPath();
                ctx.strokeStyle = `rgba(102, 126, 234, ${0.5 - distance/mouse.radius/2})`;
                ctx.lineWidth = 0.5;
                ctx.moveTo(particlesArray[a].x, particlesArray[a].y);
                ctx.lineTo(mouse.x, mouse.y);
                ctx.stroke();
            }
        }
    }
    
    // 动画循环
    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        for (let i = 0; i < particlesArray.length; i++) {
            particlesArray[i].update();
            particlesArray[i].draw();
        }
        
        connectParticles();
        requestAnimationFrame(animate);
    }
    
    init();
    animate();
}