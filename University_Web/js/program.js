document.addEventListener('DOMContentLoaded', function () {
  const toggle = document.getElementById('Acad-toggle');
  const menu = document.querySelector('.dropdown-menu');

  // First level toggle
  toggle.addEventListener('click', function (e) {
    e.preventDefault();
    menu.style.display = menu.style.display === 'block' ? 'none' : 'block';
  });

  // Second level toggles
  document.querySelectorAll('.dropdown-sub > a').forEach(subToggle => {
    const subMenu = subToggle.nextElementSibling;

    if (subMenu && subMenu.classList.contains('dropdown-submenu')) {
      subToggle.addEventListener('click', function (e) {
        e.preventDefault();
        subMenu.style.display = subMenu.style.display === 'block' ? 'none' : 'block';
      });
    }
  });

  // Close menus when clicking outside
  document.addEventListener('click', function (e) {
    if (!toggle.contains(e.target) && !menu.contains(e.target)) {
      menu.style.display = 'none';
      document.querySelectorAll('.dropdown-submenu').forEach(sub => {
        sub.style.display = 'none';
      });
    }
  });
});

