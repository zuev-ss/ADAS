// script.js — интерактивность и "пасхалка"

(function() {
  "use strict";

  // Элементы
  const downloadBtn = document.getElementById('downloadBtn');
  const heroTitle = document.querySelector('.hero h1');
  const heroSub = document.querySelector('.hero p');

  // Клик по кнопке "Скачать"
  if (downloadBtn) {
    downloadBtn.addEventListener('click', function(e) {
      e.preventDefault();
      
      // Имитация загрузки (в реальности просто сообщение)
      const originalText = this.textContent;
      this.textContent = '⛏️ Загрузка...';
      this.style.opacity = '0.8';
      this.style.pointerEvents = 'none';
      
      setTimeout(() => {
        this.textContent = '✅ Готово! (демо)';
        this.style.backgroundColor = '#7cc45a';
        this.style.boxShadow = '0 4px 0 #3a6f2a';
        setTimeout(() => {
          this.textContent = originalText;
          this.style.opacity = '1';
          this.style.pointerEvents = 'auto';
          this.style.backgroundColor = '';
          this.style.boxShadow = '';
        }, 1800);
      }, 1200);
    });
  }

  // Интерактивность: клик по заголовку меняет текст
  if (heroTitle) {
    heroTitle.addEventListener('dblclick', function() {
      const messages = [
        'Minecraft', 
        '⛏️ Кубики!', 
        '🧱 Крафт!', 
        '🔥 Крипер?', 
        '🌟 Алмазы!'
      ];
      let current = this.textContent;
      let nextIndex = 0;
      // Ищем индекс текущего сообщения
      for (let i = 0; i < messages.length; i++) {
        if (messages[i] === current) {
          nextIndex = (i + 1) % messages.length;
          break;
        }
      }
      this.textContent = messages[nextIndex];
      // анимация
      this.style.transition = 'transform 0.1s';
      this.style.transform = 'scale(0.95)';
      setTimeout(() => {
        this.style.transform = 'scale(1)';
      }, 100);
    });
  }

  // Эффект "пиксель" при клике по фону героя (пасхалка)
  const hero = document.querySelector('.hero');
  if (hero) {
    hero.addEventListener('click', function(e) {
      // Не срабатывает, если клик по кнопке или ссылке
      if (e.target.closest('a') || e.target.closest('.btn')) return;
      
      // Создаём "блок" в месте клика
      const block = document.createElement('div');
      block.textContent = '🧱';
      block.style.position = 'absolute';
      block.style.fontSize = '2.4rem';
      block.style.left = (e.clientX - 30) + 'px';
      block.style.top = (e.clientY - 30) + 'px';
      block.style.pointerEvents = 'none';
      block.style.zIndex = '10';
      block.style.transition = 'all 0.5s ease';
      block.style.opacity = '1';
      block.style.transform = 'scale(0.5) rotate(10deg)';
      
      hero.appendChild(block);
      
      // Анимация исчезновения
      requestAnimationFrame(() => {
        block.style.transform = 'scale(1.6) rotate(0deg)';
        block.style.opacity = '0';
        block.style.filter = 'blur(2px)';
      });
      
      setTimeout(() => {
        if (block.parentNode) block.remove();
      }, 600);
    });
  }

  // Консольное приветствие (для разработчиков)
  console.log('%c⛏️ Minecraft лендинг', 'font-size: 1.8rem; font-weight: bold; color: #4a7c59;');
  console.log('%cСтрой, исследуй, выживай!', 'font-size: 1.2rem; color: #8b6b4a;');
  console.log('🐉 Добро пожаловать в блоковый мир!');

  // Адаптивное меню? не требуется, всё в секциях.
  // Добавим лёгкий параллакс-эффект для заголовка (только декор)
  window.addEventListener('scroll', function() {
    const scrollY = window.scrollY;
    if (hero && scrollY < 600) {
      hero.style.backgroundPositionY = (scrollY * 0.03) + 'px';
    }
  });

})();