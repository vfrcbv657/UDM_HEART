// FILTER SYSTEM
const tabs = document.querySelectorAll('.tab');
const cards = document.querySelectorAll('.card');
const tg = window.Telegram.WebApp;
tg.expand(); // развернуть окно на полный экран
console.log(tg.initDataUnsafe.user); // инфо о пользователе

tabs.forEach(tab => {
    tab.addEventListener('click', () => {
        document.querySelector('.tab.active')?.classList.remove('active');
        tab.classList.add('active');

        const filter = tab.dataset.filter;

        cards.forEach(card => {
            if (filter === 'all') {
                card.style.display = 'block';
            } else {
                card.style.display = card.dataset.category.includes(filter)
                    ? 'block'
                    : 'none';
            }
        });
    });
});

// FAVORITES
const favs = document.querySelectorAll('.fav-btn');
favs.forEach(btn => {
    btn.addEventListener('click', () => {
        btn.classList.toggle('active');
    });
});