(function () {
    function makeKeyboardAccessible(element) {
        if (element.matches('button, a, input, select, textarea')) return;

        element.setAttribute('role', 'button');
        element.setAttribute('tabindex', '0');
        element.addEventListener('keydown', function (event) {
            if (event.key === 'Enter' || event.key === ' ') {
                event.preventDefault();
                element.click();
            }
        });
    }

    function initializeAccessibility() {
        document.querySelectorAll('.option-btn[onclick], .nav-item[onclick], .equip-slot[onclick], [onclick].help-icon')
            .forEach(makeKeyboardAccessible);

        document.querySelectorAll('[target="_blank"]').forEach(function (link) {
            const rel = new Set((link.getAttribute('rel') || '').split(/\s+/).filter(Boolean));
            rel.add('noopener');
            rel.add('noreferrer');
            link.setAttribute('rel', Array.from(rel).join(' '));
        });

        ['risk-title', 'risk-desc', 'res-2yr', 'res-5yr', 'kfre-advice-box', 'med-result', 'sym-alert']
            .forEach(function (id) {
                const element = document.getElementById(id);
                if (element) element.setAttribute('aria-live', 'polite');
            });
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initializeAccessibility);
    } else {
        initializeAccessibility();
    }
})();
