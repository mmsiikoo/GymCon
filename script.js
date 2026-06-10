/* =======================================================
   головний запуск
   ======================================================= */
document.addEventListener('DOMContentLoaded', () => {
    initHomePage();

    if (document.querySelector('.page-status')) {
        initStatusPage();
    }
    if (document.querySelector('.page-membership')) {
        initMembershipPage();
    }
    if (document.querySelector('.page-profile')) {
        initProfilePage();
    }
    if (document.querySelector('.page-edit-profile')) {
        initEditProfilePage();
    }
    if (document.querySelector('.page-setting')) {
        initSettingPage();
    }
    if (document.querySelector('.page-my-schedule')) {
        initMySchedulePage();
    }
    if (document.querySelector('.page-trainers')) initTrainersPage();

    if (document.querySelector('.page-billing')) initBillingPage();

    if (document.querySelector('.page-notification')) initNotificationPage();

    if (document.querySelector('.page-poll')) initPollPages();

    if (document.querySelector('.page-my-subscription')) initMySubscriptionPage();

    if (document.querySelector('.page-training-history')) initTrainingHistoryPage();
});


/* =======================================================
   функції кожної сторінки 
   ======================================================= */

function initHomePage() {
    const getStartedBtn = document.getElementById('btn-get-started');
    if (getStartedBtn) {
        getStartedBtn.addEventListener('click', () => {
            window.location.href = 'status.html';
        });
    }
}

function initStatusPage() {
    const fillCircle = document.getElementById('occupancy-fill');
    setTimeout(() => {
        if (fillCircle) {
            fillCircle.setAttribute('stroke-dasharray', '45, 100');
        }
    }, 500);
}

function initMembershipPage() {
    setupDropdowns('.page-membership .custom-dropdown');
}

function initProfilePage() {
    const editBtn = document.getElementById('btn-edit-profile');
    const topUpBtn = document.getElementById('btn-top-up');

    if (editBtn) editBtn.addEventListener('click', () => window.location.href = 'edit-profile.html');
    if (topUpBtn) topUpBtn.addEventListener('click', () => window.location.href = 'billing.html');
}

function initEditProfilePage() {
    // логіка для випадаючих списків
    setupDropdowns('.page-edit-profile .custom-dropdown');

    // логіка для поп-апу дати (карусель)
    const dobInput = document.getElementById('dob');
    const modal = document.getElementById('date-modal');
    const btnCancel = document.getElementById('btn-date-cancel');
    const btnOk = document.getElementById('btn-date-ok');

    if (!dobInput || !modal) return;

    // відкриття
    dobInput.addEventListener('click', () => modal.classList.remove('hidden'));

    // закриття
    btnCancel.addEventListener('click', () => modal.classList.add('hidden'));
    modal.addEventListener('click', (e) => {
        if (e.target === modal) modal.classList.add('hidden');
    });

    // налаштування скролу для 3-х колонок
    setupCarouselScroll('col-day');
    setupCarouselScroll('col-month');
    setupCarouselScroll('col-year');

    // підтвердження (зчитування вибраних даних)
    btnOk.addEventListener('click', () => {
        const day = document.querySelector('#col-day .date-item.selected')?.textContent || '01';
        const month = document.querySelector('#col-month .date-item.selected')?.textContent || '01';
        const year = document.querySelector('#col-year .date-item.selected')?.textContent || '2000';

        dobInput.value = `${day}/${month}/${year}`;
        modal.classList.add('hidden');
    });
}

/* допоміжні функції */

// універсальна функція для всіх випадаючих списків
function setupDropdowns(selector) {
    const dropdowns = document.querySelectorAll(selector);
    dropdowns.forEach(dropdown => {
        const toggleBtn = dropdown.querySelector('.custom-dropdown__toggle');
        const selectedText = dropdown.querySelector('.custom-dropdown__selected');
        const items = dropdown.querySelectorAll('.custom-dropdown__item');

        toggleBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            dropdowns.forEach(d => { if (d !== dropdown) d.classList.remove('active'); });
            dropdown.classList.toggle('active');
        });

        items.forEach(item => {
            item.addEventListener('click', () => {
                selectedText.textContent = item.textContent;
                selectedText.style.color = 'var(--color-white)';
                dropdown.classList.remove('active');
            });
        });
    });

    window.addEventListener('click', () => {
        dropdowns.forEach(d => d.classList.remove('active'));
    });
}

// функція для визначення елемента по центру при скролі каруселі
function setupCarouselScroll(columnId) {
    const column = document.getElementById(columnId);
    if (!column) return;

    column.addEventListener('scroll', () => {
        const items = column.querySelectorAll('.date-item');
        const columnCenter = column.getBoundingClientRect().top + column.clientHeight / 2;

        let minDistance = Infinity;
        let centerItem = null;

        items.forEach(item => {
            const itemCenter = item.getBoundingClientRect().top + item.clientHeight / 2;
            const distance = Math.abs(columnCenter - itemCenter);

            item.classList.remove('selected');
            if (distance < minDistance) {
                minDistance = distance;
                centerItem = item;
            }
        });

        if (centerItem) centerItem.classList.add('selected');
    });
}


/** setting.html
 */
function initSettingPage() {
    const btnHelp = document.getElementById('btn-open-help');
    const btnAbout = document.getElementById('btn-open-about');

    const modalHelp = document.getElementById('modal-help');
    const modalAbout = document.getElementById('modal-about');

    // відкриття Help
    if (btnHelp && modalHelp) {
        btnHelp.addEventListener('click', () => {
            modalHelp.classList.remove('hidden');
        });
    }

    // відкриття About
    if (btnAbout && modalAbout) {
        btnAbout.addEventListener('click', () => {
            modalAbout.classList.remove('hidden');
        });
    }

    // універсальне закриття всіх модальних вікон (Cancel, Close або по фону)
    const closeButtons = document.querySelectorAll('.close-modal, .btn-cancel');
    const modals = document.querySelectorAll('.modal-overlay');

    closeButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            // закриття найближчого батьківське модальне вікно
            const parentModal = e.target.closest('.modal-overlay');
            if (parentModal) parentModal.classList.add('hidden');
        });
    });

    modals.forEach(modal => {
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                modal.classList.add('hidden');
            }
        });
    });
}

/**
 *  my-schedule.html
 */
function initMySchedulePage() {
    // логіка для виділення днів у календарі
    const calendarDays = document.querySelectorAll('.cal-day');
    calendarDays.forEach(day => {
        day.addEventListener('click', () => {
            calendarDays.forEach(d => d.classList.remove('active'));
            day.classList.add('active');
        });
    });

    // модальні вікна
    const modalConfirm = document.getElementById('modal-cancel-confirm');
    const modalSuccess = document.getElementById('modal-cancel-success');
    const modalError = document.getElementById('modal-cancel-error');

    const cancelButtons = document.querySelectorAll('.btn-cancel-booking');
    const btnConfirmYes = document.getElementById('btn-confirm-yes');

    // логіка кнопок "Cancel booking"
    cancelButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            // перевірка дата-атрибуту data-late="true"
            if (btn.dataset.late === "true") {
                // відкриття поп-ап-помилки (менше 1 години)
                if (modalError) modalError.classList.remove('hidden');
            } else {
                // відкриття звичайного поп-апа підтвердження
                if (modalConfirm) modalConfirm.classList.remove('hidden');
            }
        });
    });

    // логіка кнопки "ок" у вікні підтвердження
    if (btnConfirmYes) {
        btnConfirmYes.addEventListener('click', () => {
            // закриття вікна підтвердження
            if (modalConfirm) modalConfirm.classList.add('hidden');

            // імітація затримки запиту на сервер і відкриваємо вікно успіху
            setTimeout(() => {
                if (modalSuccess) modalSuccess.classList.remove('hidden');
            }, 300);
        });
    }

    // універсальне закриття модальних вікон (через клас close-modal)
    const closeButtons = document.querySelectorAll('.close-modal');
    closeButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            const parentModal = e.target.closest('.modal-overlay');
            if (parentModal) parentModal.classList.add('hidden');
        });
    });

    // закриття при кліку на темний фон
    const overlays = document.querySelectorAll('.modal-overlay');
    overlays.forEach(overlay => {
        overlay.addEventListener('click', (e) => {
            if (e.target === overlay) overlay.classList.add('hidden');
        });
    });
}

/**
 * trainers.html
 */
function initTrainersPage() {
    setupDropdowns('.page-trainers .custom-dropdown');


    // логіка пагінації (перемикання карток)
    const cards = document.querySelectorAll('.trainer-card');
    const prevBtn = document.getElementById('prev-page');
    const nextBtn = document.getElementById('next-page');
    const pageIndicator = document.getElementById('page-indicator');

    const cardsPerPage = 2; // показ рівно 2 карток на сторінці
    let currentPage = 1;
    // розрахунок загальної кількості сторінок (4 картки / 2 = 2 сторінки)
    const totalPages = Math.ceil(cards.length / cardsPerPage);

    // функція, яка ховає або показує картки залежно від поточної сторінки
    function renderCards() {
        cards.forEach((card, index) => {
            // визначення індексів карток, які мають бути видимими
            const start = (currentPage - 1) * cardsPerPage;
            const end = start + cardsPerPage;
            
            if (index >= start && index < end) {
                card.classList.remove('hidden-card'); // видима картка
            } else {
                card.classList.add('hidden-card'); // захована
            }
        });

        // оновлення тексту між стрілочками (наприклад, "1 / 2")
        if (pageIndicator) {
            pageIndicator.textContent = `${currentPage} / ${totalPages}`;
        }
    }

    // додавання кліків на стрілочки
    if (prevBtn && nextBtn) {
        prevBtn.addEventListener('click', () => {
            if (currentPage > 1) {
                currentPage--;
                renderCards();
            }
        });

        nextBtn.addEventListener('click', () => {
            if (currentPage < totalPages) {
                currentPage++;
                renderCards();
            }
        });

        // запуск при першому завантаженні сторінки
        renderCards();
    }
}



/* =======================================================
   універсальні допоміжні функції для декількох сторінок
     - setupDropdowns(selector) - для всіх випадаючих списків
     - setupCarouselScroll(columnId) - для каруселі вибору дати
   ======================================================= */

function setupDropdowns(selector) {
    const dropdowns = document.querySelectorAll(selector);
    dropdowns.forEach(dropdown => {
        const toggleBtn = dropdown.querySelector('.custom-dropdown__toggle');
        const selectedText = dropdown.querySelector('.custom-dropdown__selected');
        const items = dropdown.querySelectorAll('.custom-dropdown__item');

        toggleBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            dropdowns.forEach(d => { if (d !== dropdown) d.classList.remove('active'); });
            dropdown.classList.toggle('active');
        });

        items.forEach(item => {
            item.addEventListener('click', () => {
                // innerHTML дозволяє копіювати картинки зірочок, не тільки текст
                selectedText.innerHTML = item.innerHTML;
                selectedText.style.color = 'var(--color-white)';
                dropdown.classList.remove('active');
            });
        });
    });

    window.addEventListener('click', () => {
        dropdowns.forEach(d => d.classList.remove('active'));
    });
}

function setupCarouselScroll(columnId) {
    const column = document.getElementById(columnId);
    if (!column) return;

    column.addEventListener('scroll', () => {
        const items = column.querySelectorAll('.date-item');
        const columnCenter = column.getBoundingClientRect().top + column.clientHeight / 2;
        
        let minDistance = Infinity;
        let centerItem = null;

        items.forEach(item => {
            const itemCenter = item.getBoundingClientRect().top + item.clientHeight / 2;
            const distance = Math.abs(columnCenter - itemCenter);
            
            item.classList.remove('selected');
            if (distance < minDistance) {
                minDistance = distance;
                centerItem = item;
            }
        });
        
        if(centerItem) centerItem.classList.add('selected');
    });
}


/**
 * billing.html
 */
function initBillingPage() {
    // логіка для кнопок часу та тривалості (Time intervals, Duration)
    const optionsGroups = document.querySelectorAll('.options-group');
    optionsGroups.forEach(group => {
        const pills = group.querySelectorAll('.option-pill');
        pills.forEach(pill => {
            pill.addEventListener('click', () => {

                // зняття active з усіх у цій групі
                pills.forEach(p => p.classList.remove('active'));
                // додавання active на натиснуту
                pill.classList.add('active');
            });
        });
    });

    // логіка для вибору способу оплати (Apple/Google Pay)
    const methodBtns = document.querySelectorAll('.method-btn');
    methodBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            methodBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
        });
    });

    // кнопка Pay Now
    const btnPay = document.getElementById('btn-submit-payment');
    if (btnPay) {
        btnPay.addEventListener('click', () => {
            alert('Payment Successful! Training booked.');
            window.location.href = 'my-schedule.html';
        });
    }
}


/**
 * notification.html
 */
function initNotificationPage() {
    const btnMarkRead = document.getElementById('btn-mark-read');
    const unreadCards = document.querySelectorAll('.notify-card.unread');

    if (btnMarkRead) {
        btnMarkRead.addEventListener('click', () => {
            // зняття класу 'unread' з усіх карток
            unreadCards.forEach(card => {
                card.classList.remove('unread');
            });
            // зняття тексту кнопки, щоб показати, що дія виконана
            btnMarkRead.textContent = "All read";
            btnMarkRead.style.opacity = "0.5";
            btnMarkRead.style.cursor = "default";
        });
    }
}


/**
 * опитування (poll-1.html - poll-5.html)
 */
function initPollPages() {
    // всі радіокнопки на сторінці
    const radios = document.querySelectorAll('.poll-option-card input[type="radio"]');

    radios.forEach(radio => {
        radio.addEventListener('change', () => {
            
            const currentPath = window.location.pathname;
            let nextPage = '';

            // визначення, на яку сторінку переходити далі
            if (currentPath.includes('poll-1')) nextPage = 'poll-2.html';
            else if (currentPath.includes('poll-2')) nextPage = 'poll-3.html';
            else if (currentPath.includes('poll-3')) nextPage = 'poll-4.html';
            else if (currentPath.includes('poll-4')) nextPage = 'poll-5.html';

            // якщо є наступна сторінка, очікування і перехід на неї
            if (nextPage) {
                setTimeout(() => {
                    window.location.href = nextPage;
                }, 300);
            }
        });
    });
}


/**
 * my-subscription.html
 */
function initMySubscriptionPage() {
    const renewBtns = document.querySelectorAll('.btn-renew-action');
    
    const modalConfirm = document.getElementById('modal-confirm');
    const modalCanceled = document.getElementById('modal-canceled');
    
    const btnCloseConfirm = document.getElementById('btn-close-confirm');
    const btnNextStep = document.getElementById('btn-next-step');
    const btnCloseCanceled = document.getElementById('btn-close-canceled');

    // натискання на кнопку Renew та відкриття першого поп-апу
    renewBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            if (modalConfirm) modalConfirm.classList.remove('hidden');
        });
    });

    // закриття першого поп-апу (кнопка Back)
    if (btnCloseConfirm) {
        btnCloseConfirm.addEventListener('click', () => {
            modalConfirm.classList.add('hidden');
        });
    }

    // перехід від першого поп-апу до другого (кнопка Next)
    if (btnNextStep) {
        btnNextStep.addEventListener('click', () => {
            modalConfirm.classList.add('hidden');
            setTimeout(() => {
                if (modalCanceled) modalCanceled.classList.remove('hidden');
            }, 200); // невелика затримка
        });
    }

    // закриття другого поп-апу (кнопка Ok)
    if (btnCloseCanceled) {
        btnCloseCanceled.addEventListener('click', () => {
            modalCanceled.classList.add('hidden');
        });
    }

    // закриття натисканням на темний фон для обох модалок
    const overlays = document.querySelectorAll('.modal-overlay');
    overlays.forEach(overlay => {
        overlay.addEventListener('click', (e) => {
            if (e.target === overlay) {
                overlay.classList.add('hidden');
            }
        });
    });
}


/**
 * training-history.html
 */
function initTrainingHistoryPage() {
    const reviewBtns = document.querySelectorAll('.btn-review-action');
    const modalReview = document.getElementById('modal-review');
    const btnSubmitReview = document.getElementById('btn-submit-review');
    const stars = document.querySelectorAll('.star-icon');
    let currentRating = 0;

    // dslrhbnnz вікна при кліку на "Leave a review"
    reviewBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            if (modalReview) modalReview.classList.remove('hidden');
        });
    });

    // логіка для зірочок відгуку
    stars.forEach(star => {
        star.addEventListener('click', () => {
            currentRating = parseInt(star.getAttribute('data-value'));
            
            stars.forEach(s => {
                if (parseInt(s.getAttribute('data-value')) <= currentRating) {
                    s.setAttribute('fill', 'var(--color-orange)'); // зафарбовування
                } else {
                    s.setAttribute('fill', 'none'); // пустота для неактивних зірок
                }
            });
        });
    });

    // закриття вікна після відправки відгуку
    if (btnSubmitReview) {
        btnSubmitReview.addEventListener('click', () => {
            if (currentRating === 0) {
                alert('Please select a star rating!');
                return;
            }
            alert('Thank you for your review!');
            modalReview.classList.add('hidden');
            
            // очищення форми після закриття
            document.getElementById('review-comment').value = '';
            stars.forEach(s => s.setAttribute('fill', 'none'));
            currentRating = 0;
        });
    }
}