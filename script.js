document.addEventListener("DOMContentLoaded", () => {
    
    // кнопкf
    const btnPrimary = document.querySelector('.btn-primary');

    // ефект натискання (click)
    if(btnPrimary) {
        btnPrimary.addEventListener('mousedown', () => {
            btnPrimary.style.transform = 'scale(0.95)'; // зменшеня при кліку
        });

        btnPrimary.addEventListener('mouseup', () => {
            btnPrimary.style.transform = 'scale(1)'; // повернення назад
        });
    }

});