document.addEventListener('DOMContentLoaded', () => {
    const menuButton = document.querySelector('.mobile-menu-btn');
    const navigation = document.getElementById('site-navigation');

    function setMenu(open) {
        menuButton.setAttribute('aria-expanded', String(open));
        menuButton.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
        navigation.classList.toggle('active', open);
    }

    if (menuButton && navigation) {
        menuButton.addEventListener('click', () => {
            setMenu(menuButton.getAttribute('aria-expanded') !== 'true');
        });
        navigation.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => setMenu(false));
        });
        document.addEventListener('keydown', event => {
            if (event.key === 'Escape' && menuButton.getAttribute('aria-expanded') === 'true') {
                setMenu(false);
                menuButton.focus();
            }
        });
        window.matchMedia('(min-width: 861px)').addEventListener('change', event => {
            if (event.matches) setMenu(false);
        });
    }

    const dialog = document.querySelector('.photo-dialog');
    if (dialog) {
        const photo = dialog.querySelector('img');
        document.querySelectorAll('[data-photo]').forEach(button => {
            button.addEventListener('click', () => {
                photo.src = button.dataset.photo;
                photo.alt = button.querySelector('img').alt;
                dialog.showModal();
            });
        });
        dialog.querySelector('.dialog-close').addEventListener('click', () => dialog.close());
        dialog.addEventListener('click', event => {
            const bounds = dialog.getBoundingClientRect();
            if (event.clientX < bounds.left || event.clientX > bounds.right ||
                event.clientY < bounds.top || event.clientY > bounds.bottom) dialog.close();
        });
    }
});
