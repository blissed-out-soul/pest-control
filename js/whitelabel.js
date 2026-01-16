document.addEventListener('DOMContentLoaded', function () {
    fetch('whitelabel.json')
        .then(response => response.json())
        .then(data => {
            // Text Updates
            updateText('[data-whitelabel="address"]', data.address);
            updateText('[data-whitelabel="phone"]', data.phoneDisplay);
            updateText('[data-whitelabel="email"]', data.email);
            updateText('[data-whitelabel="footer-about"]', data.footerAbout);
            updateText('[data-whitelabel="copyright-text"]', data.copyrightText);
            updateText('[data-whitelabel="year"]', new Date().getFullYear());

            // Brand Name Updates
            updateText('[data-whitelabel="brand-prefix"]', data.companyNamePrefix);
            updateText('[data-whitelabel="brand-suffix"]', data.companyNameSuffix);
            updateText('[data-whitelabel="company-name"]', data.companyNamePrefix + data.companyNameSuffix);

            // Link Updates
            updateHref('[data-whitelabel="phone-link"]', 'tel:' + data.phone);
            updateHref('[data-whitelabel="email-link"]', 'mailto:' + data.email);

            // Social Media Updates
            if (data.social) {
                updateHref('[data-whitelabel="social-facebook"]', data.social.facebook);
                updateHref('[data-whitelabel="social-twitter"]', data.social.twitter);
                updateHref('[data-whitelabel="social-instagram"]', data.social.instagram);
                updateHref('[data-whitelabel="social-linkedin"]', data.social.linkedin);
                updateHref('[data-whitelabel="social-youtube"]', data.social.youtube);
            }

            // Color Updates
            if (data.colors) {
                const root = document.documentElement;
                if (data.colors.primary) root.style.setProperty('--bs-primary', data.colors.primary);
                if (data.colors.secondary) root.style.setProperty('--bs-secondary', data.colors.secondary);
                if (data.colors.dark) root.style.setProperty('--bs-dark', data.colors.dark);
            }
        })
        .catch(error => console.error('Error loading whitelabel configuration:', error))
        .finally(() => {
            const spinner = document.getElementById('spinner');
            if (spinner) {
                spinner.classList.remove('show');
            }
        });

    function updateText(selector, value) {
        if (!value) return;
        document.querySelectorAll(selector).forEach(el => {
            el.textContent = value;
        });
    }

    function updateHref(selector, value) {
        if (!value) return;
        document.querySelectorAll(selector).forEach(el => {
            el.setAttribute('href', value);
        });
    }
});
