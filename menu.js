function toggleMenu(id) {

    // Cerrar todos primero
    let submenus = document.querySelectorAll('.submenu');

    submenus.forEach(menu => {
        if (menu.id !== id) {
            menu.classList.remove('show');
        }
    });

    // Abrir o cerrar el seleccionado
    let selected = document.getElementById(id);

    selected.classList.toggle('show');
}
