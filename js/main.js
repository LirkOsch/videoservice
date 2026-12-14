(function () {
    var STORAGE_KEY = 'videoservice.username';
    var DEFAULT_NAME = 'Анна';
    var nameButton = document.querySelector('.header__user-name');

    if (!nameButton) {
        return;
    }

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
            // localStorage может быть недоступен в приватном режиме
        }
    }

    var name = getSavedName();
    nameButton.textContent = name;

    nameButton.addEventListener('click', function () {
        var input = document.createElement('input');

        input.className = 'header__user-input';
        input.type = 'text';
        input.value = name;
        input.maxLength = 20;

        nameButton.hidden = true;
        nameButton.parentNode.insertBefore(input, nameButton);
        input.focus();
        input.select();

        function finish() {
            name = input.value.trim() || name;
            saveName(name);
            nameButton.textContent = name;
            nameButton.hidden = false;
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
})();
