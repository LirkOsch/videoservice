(function () {
    'use strict';

    var STORAGE_KEY = 'videoservice.username';
    var DEFAULT_NAME = 'Анна';
    var INPUT_CLASS = 'profile__name-input';

    function getSavedName() {
        try {
            return localStorage.getItem(STORAGE_KEY) || DEFAULT_NAME;
        } catch (error) {
            return DEFAULT_NAME;
        }
    }

    function saveName(value) {
        try {
            localStorage.setItem(STORAGE_KEY, value);
        } catch (error) {
            // localStorage может быть недоступен, например в приватном режиме
        }
    }

    // Имя пользователя: клик по имени заменяет его полем ввода с текущим значением
    function initUsername(button) {
        var name = getSavedName();

        button.textContent = name;

        button.addEventListener('click', function () {
            var input = document.createElement('input');

            input.className = INPUT_CLASS;
            input.type = 'text';
            input.value = name;
            input.maxLength = 20;
            input.setAttribute('aria-label', 'Имя пользователя');

            button.hidden = true;
            button.parentNode.insertBefore(input, button);
            input.focus();
            input.select();

            function finish() {
                var value = input.value.trim();

                if (value) {
                    name = value;
                    saveName(name);
                }

                button.textContent = name;
                button.hidden = false;
                input.remove();
            }

            input.addEventListener('blur', finish);
            input.addEventListener('keydown', function (event) {
                if (event.key === 'Enter') {
                    input.blur();
                } else if (event.key === 'Escape') {
                    input.value = name;
                    input.blur();
                }
            });
        });
    }

    // Форма входа: переходим на страницу профиля без параметров в адресе
    function initLoginForm(form) {
        form.addEventListener('submit', function (event) {
            event.preventDefault();
            window.location.href = form.getAttribute('action') || 'profile.html';
        });
    }

    var usernameButton = document.querySelector('[data-username]');
    var loginForm = document.querySelector('.form');

    if (usernameButton) {
        initUsername(usernameButton);
    }

    if (loginForm) {
        initLoginForm(loginForm);
    }
})();
