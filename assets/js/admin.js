(function () {
    'use strict';
    var root = document.querySelector('.redwca1i-studio');
    if (!root) return;
    var translate = window.wp && wp.i18n ? wp.i18n.__ : function (s) { return s; };
    var t = function (s) { return translate(s, 'redwood-calculators-100-in-one'); };
    var cards = Array.from(root.querySelectorAll('.redwca1i-admin-card'));
    var checks = Array.from(root.querySelectorAll('input[name="redwca1i_active[]"]'));
    var original = checks.map(function (x) { return x.checked; });
    var search = root.querySelector('#redwca1i-search');
    var category = root.querySelector('#redwca1i-category');
    var status = root.querySelector('#redwca1i-status');
    function update() {
        if (!search) return;
        var q = search.value.trim().toLowerCase(), visible = 0;
        cards.forEach(function (card) {
            var selected = card.querySelector('input').checked;
            var match = card.dataset.search.toLowerCase().indexOf(q) !== -1 && (!category.value || card.closest('.redwca1i-category').dataset.category === category.value) && (!status.value || (status.value === 'enabled') === selected);
            card.hidden = !match;
            if (match) visible++;
        });
        root.querySelectorAll('.redwca1i-category').forEach(function (group) { group.hidden = !group.querySelector('.redwca1i-admin-card:not([hidden])'); });
        root.querySelector('#redwca1i-visible-count').textContent = visible;
        root.querySelector('#redwca1i-stat-enabled').textContent = checks.filter(function (x) { return x.checked; }).length;
        root.querySelector('#redwca1i-unsaved').hidden = !checks.some(function (x,i) { return x.checked !== original[i]; });
        root.querySelector('#redwca1i-empty').hidden = visible !== 0;
    }
    if (search) {
        search.addEventListener('input', update);
        category.addEventListener('change', update);
        status.addEventListener('change', update);
        checks.forEach(function (x) { x.addEventListener('change', update); });
        update();
    }
    function copyText(button) {
        var label = button.querySelector('.redwca1i-copy-label'), value = button.dataset.copy;
        function done() { label.textContent = t('Copied'); setTimeout(function () { label.textContent = t('Copy'); }, 1500); }
        function fallback() {
            var code = button.parentNode.querySelector('code'), range = document.createRange(), selection = window.getSelection();
            range.selectNodeContents(code); selection.removeAllRanges(); selection.addRange(range);
            label.textContent = t('Selected'); setTimeout(function () { label.textContent = t('Copy'); }, 2000);
        }
        if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(value).then(done, fallback); else fallback();
    }
    root.addEventListener('click', function (event) {
        var button = event.target.closest('.redwca1i-copy');
        if (button) copyText(button);
        var id = event.target.id;
        if (id === 'redwca1i-select-all' || id === 'redwca1i-select-none') { checks.forEach(function (x) { x.checked = id === 'redwca1i-select-all'; }); update(); }
    });
}());
