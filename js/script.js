// Анимация при загрузке страницы
document.addEventListener('DOMContentLoaded', function() {
    // Добавляем класс анимации для элементов
    const animatedElements = document.querySelectorAll('.news-card, .quick-link-card');
    animatedElements.forEach((el, index) => {
        el.style.animationDelay = `${index * 0.1}s`;
        el.classList.add('fade-in');
    });

    // Фильтрация материалов
    const filterButtons = document.querySelectorAll('.filter-btn');
    const materialCards = document.querySelectorAll('.material-card');

    if (filterButtons.length > 0) {
        filterButtons.forEach(btn => {
            btn.addEventListener('click', function() {
                const filter = this.getAttribute('data-filter');
                
                // Активная кнопка
                filterButtons.forEach(b => b.classList.remove('active'));
                this.classList.add('active');
                
                // Фильтрация карточек
                materialCards.forEach(card => {
                    if (filter === 'all' || card.getAttribute('data-category') === filter) {
                        card.style.display = 'block';
                        setTimeout(() => card.style.opacity = '1', 50);
                    } else {
                        card.style.opacity = '0';
                        setTimeout(() => card.style.display = 'none', 300);
                    }
                });
            });
        });
    }

    // Модальное окно для контактов
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Создаем модальное окно
            const modal = document.createElement('div');
            modal.className = 'modal fade show';
            modal.style.display = 'block';
            modal.innerHTML = `
                <div class="modal-dialog">
                    <div class="modal-content">
                        <div class="modal-header">
                            <h5 class="modal-title">Сообщение отправлено</h5>
                        </div>
                        <div class="modal-body">
                            <p>Спасибо! Ваше сообщение отправлено. Я свяжусь с вами в ближайшее время.</p>
                        </div>
                        <div class="modal-footer">
                            <button type="button" class="btn btn-primary" onclick="this.closest('.modal').remove()">Закрыть</button>
                        </div>
                    </div>
                </div>
            `;
            document.body.appendChild(modal);
            
            // Очищаем форму
            this.reset();
        });
    }

    // Аккордеон для FAQ
    const faqItems = document.querySelectorAll('.faq-item');
    faqItems.forEach(item => {
        item.addEventListener('click', function() {
            this.classList.toggle('active');
        });
    });
});

// Обработка форм
document.addEventListener('DOMContentLoaded', function() {
    // Контактная форма
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Валидация формы
            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            const subject = document.getElementById('subject').value;
            const message = document.getElementById('message').value;
            
            if (!name || !email || !subject || !message) {
                showAlert('Пожалуйста, заполните все обязательные поля', 'danger');
                return;
            }
            
            // Показываем успешное сообщение
            showSuccessModal();
            
            // Очищаем форму
            contactForm.reset();
        });
    }
    
    // Функция показа уведомления
    function showAlert(message, type) {
        const alertDiv = document.createElement('div');
        alertDiv.className = `alert alert-${type} alert-dismissible fade show`;
        alertDiv.innerHTML = `
            ${message}
            <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
        `;
        
        const form = document.getElementById('contactForm');
        form.parentNode.insertBefore(alertDiv, form);
        
        // Автоматически скрываем через 5 секунд
        setTimeout(() => {
            alertDiv.remove();
        }, 5000);
    }
    
    // Функция показа модального окна успеха
    function showSuccessModal() {
        const modalHTML = `
            <div class="modal fade show" style="display: block; background: rgba(0,0,0,0.5)" id="successModal">
                <div class="modal-dialog">
                    <div class="modal-content">
                        <div class="modal-header">
                            <h5 class="modal-title text-success">
                                <i class="fas fa-check-circle me-2"></i>Сообщение отправлено
                            </h5>
                            <button type="button" class="btn-close" onclick="closeSuccessModal()"></button>
                        </div>
                        <div class="modal-body">
                            <p>Спасибо! Ваше сообщение успешно отправлено. Я свяжусь с вами в ближайшее время.</p>
                        </div>
                        <div class="modal-footer">
                            <button type="button" class="btn btn-primary" onclick="closeSuccessModal()">Закрыть</button>
                        </div>
                    </div>
                </div>
            </div>
        `;
        
        document.body.insertAdjacentHTML('beforeend', modalHTML);
    }
});

// Функция закрытия модального окна (добавь в глобальную область видимости)
function closeSuccessModal() {
    const modal = document.getElementById('successModal');
    if (modal) {
        modal.remove();
    }
}

// Обработка галереи
document.addEventListener('DOMContentLoaded', function() {
    const galleryItems = document.querySelectorAll('.gallery-item');
    galleryItems.forEach(item => {
        item.addEventListener('click', function() {
            const imageId = this.getAttribute('data-image');
            // Здесь можно добавить логику для отображения конкретного изображения
            console.log('Открыто изображение:', imageId);
        });
    });
});