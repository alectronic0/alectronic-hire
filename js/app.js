(function () {
    'use strict';
    const C = window.CONTENT;
    if (!C) return;

    const MAIN_SECTIONS = ['guide_section', 'getting_section', 'honest_section', 'ai_section', 'industries_section', 'tech_section', 'cv', 'pay', 'timeline', 'side_section', 'projects', 'contact'];
    const EMAIL_SUBJECT = 'A role for you';

    const body = document.body;
    const page = body.getAttribute('data-page');
    const all = selector => [...document.querySelectorAll(selector)];

    // The deployed HTML is a prerendered snapshot, so each insert checks what is already there.
    function renderSchema() {
        if (!C.structured_data) return;
        if (document.querySelector('script[type="application/ld+json"]')) return;
        document.head.insertAdjacentHTML('beforeend', C.structured_data);
    }

    function homeHtml() {
        const sections = MAIN_SECTIONS.map(key => C[key]).join('');
        return `
          <div class="page">${C.hero}${C.next}
            <div class="col"><main id="main-content">${sections}</main>${C.footer}${C.marks}</div>
          </div>${C.bar}`;
    }

    function notFoundHtml() {
        return `<div class="lost">${C.not_found}${C.footer}</div>`;
    }

    function renderPage() {
        renderSchema();
        if (document.getElementById('main-content')) return;
        const html = page === '404' ? notFoundHtml() : homeHtml();
        body.insertAdjacentHTML('afterbegin', `<a class="skip-link" href="#main-content">Skip to content</a>${html}`);
    }

    // From here on, setup only fills or replaces, so running it on the snapshot is safe.
    function setupStatus() {
        const status = C.statuses[C.status];
        document.documentElement.dataset.status = C.status;
        all('[data-status-text]').forEach(el => { el.innerHTML = status[el.dataset.statusText]; });
    }

    function setupPay() {
        all('[data-pay]').forEach(el => { el.innerHTML = C.pay_html[el.dataset.pay]; });
    }

    function setupDays() {
        const slider = document.getElementById('days');
        if (!slider) return;
        const update = () => {
            slider.setAttribute('aria-valuetext', `${slider.value} days a week`);
            document.querySelector('[data-days]').textContent = C.compensation.days[slider.value];
        };
        slider.addEventListener('input', update);
        update();
    }

    function setupNotFound() {
        if (page !== '404') return;
        const pick = C.not_found_data[Math.floor(Math.random() * C.not_found_data.length)];
        const gif = document.getElementById('gif');
        gif.src = pick.gif;
        gif.alt = pick.alt;
        document.getElementById('message').textContent = pick.message;
    }

    function setupBasket() {
        const boxes = all('.basket input');
        if (!boxes.length) return;
        const bar = document.querySelector('.bar');
        const address = document.querySelector('[data-order]').getAttribute('href').split('?')[0];

        const emailHref = ticked => {
            const subject = `${address}?subject=${encodeURIComponent(EMAIL_SUBJECT)}`;
            if (!ticked.length) return subject;
            const lines = ticked.map(box => `- ${box.value}`).join('\n');
            const text = `Hi Alec,\n\nAbout our role:\n${lines}\n\nMore about it:\n`;
            return `${subject}&body=${encodeURIComponent(text)}`;
        };

        const update = () => {
            const ticked = boxes.filter(box => box.checked);
            const isAll = ticked.length === boxes.length;
            const total = isAll ? `All ${boxes.length} ticked` : `${ticked.length} of ${boxes.length} ticked`;
            all('[data-total]').forEach(el => { el.textContent = total; });
            all('[data-order]').forEach(el => { el.href = emailHref(ticked); });
            bar.hidden = !ticked.length;
        };

        boxes.forEach(box => box.addEventListener('change', update));
        update();
    }

    function setupBeforeAfter() {
        all('.swap').forEach(swap => {
            const buttons = [...swap.querySelectorAll('button')];
            buttons.forEach(button => button.addEventListener('click', () => {
                swap.dataset.show = button.value;
                buttons.forEach(other => other.setAttribute('aria-pressed', String(other === button)));
            }));
        });
    }

    function setupImageZoom() {
        if (page !== 'home') return;

        const zoomable = '#projects figure img';
        const maxZoom = 2;
        let dialog = null;

        all(zoomable).forEach(img => {
            img.setAttribute('tabindex', '0');
            img.setAttribute('role', 'button');
            img.setAttribute('aria-label', `Zoom image: ${img.alt}`);
        });

        const buildDialog = () => {
            dialog = document.createElement('dialog');
            dialog.className = 'image-dialog';
            dialog.setAttribute('aria-label', 'Zoomed image');
            dialog.innerHTML = `
              <button type="button" class="image-close">Close</button>
              <img class="image-zoomed" alt="">
              <p class="image-caption"></p>`;
            body.appendChild(dialog);
            dialog.addEventListener('click', event => {
                if (event.target.closest('.image-caption')) return;
                dialog.close();
            });
        };

        const openZoom = source => {
            if (!dialog) buildDialog();
            const zoomed = dialog.querySelector('.image-zoomed');
            zoomed.src = source.currentSrc || source.src;
            zoomed.alt = source.alt;
            zoomed.style.width = `${source.getAttribute('width') * maxZoom}px`;
            dialog.querySelector('.image-caption').textContent = source.closest('figure').querySelector('figcaption').textContent;
            dialog.showModal();
            dialog.querySelector('.image-close').focus();
        };

        document.addEventListener('click', event => {
            const source = event.target.closest(zoomable);
            if (!source) return;
            openZoom(source);
        });

        document.addEventListener('keydown', event => {
            const source = event.target.closest(zoomable);
            if (!source) return;
            if (event.key !== 'Enter' && event.key !== ' ') return;
            event.preventDefault();
            if (event.key !== 'Enter') return;
            if (event.repeat) return;
            openZoom(source);
        });

        // Space opens on release, so its key-up can't reach the focused Close button.
        document.addEventListener('keyup', event => {
            const source = event.target.closest(zoomable);
            if (!source) return;
            if (event.key !== ' ') return;
            openZoom(source);
        });
    }

    // Closed sections would be missing on paper.
    function setupPrint() {
        let opened = [];
        window.addEventListener('beforeprint', () => {
            opened = all('details:not([open])');
            opened.forEach(details => { details.open = true; });
        });
        window.addEventListener('afterprint', () => {
            opened.forEach(details => { details.open = false; });
        });
    }

    // The browser's own jump can run before the page is rendered, so repeat it for links such as #pay.
    function jumpToHash() {
        if (!location.hash) return;
        document.getElementById(location.hash.slice(1))?.scrollIntoView({ behavior: 'instant' });
    }

    renderPage();
    setupStatus();
    setupPay();
    setupDays();
    setupNotFound();
    setupBasket();
    setupBeforeAfter();
    setupImageZoom();
    setupPrint();
    all('.year').forEach(el => { el.textContent = new Date().getFullYear(); });
    jumpToHash();
})();
