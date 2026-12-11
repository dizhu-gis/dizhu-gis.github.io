// Shared page-view counter for the main website. Local previews never count.
(() => {
    const footer = document.querySelector('footer .container');
    if (!footer) return;

    const counter = document.createElement('p');
    counter.className = 'visitor-counter';
    counter.innerHTML = 'Site page views: <span class="visitor-count">Loading…</span>';
    counter.title = 'Total page loads on the main site pages. Repeat visits and reloads count. Powered by Busuanzi.';
    footer.appendChild(counter);
    const display = counter.querySelector('.visitor-count');

    if (location.protocol !== 'https:' || location.hostname !== 'www.dizhu-gis.com') {
        display.textContent = 'Available on the live site';
        return;
    }

    // Busuanzi supplies a shared domain total; no local-storage estimate is used.
    const source = document.createElement('span');
    source.id = 'busuanzi_value_site_pv';
    source.hidden = true;
    counter.appendChild(source);
    const observer = new MutationObserver(() => {
        const value = source.textContent.trim();
        if (/^\d+$/.test(value)) {
            display.textContent = Number(value).toLocaleString();
            clearTimeout(timeout);
            observer.disconnect();
        }
    });
    observer.observe(source, { childList: true, subtree: true, characterData: true });
    const unavailable = () => { display.textContent = 'Temporarily unavailable'; };
    const timeout = setTimeout(unavailable, 12000);
    const script = document.createElement('script');
    script.async = true;
    script.src = 'https://busuanzi.ibruce.info/busuanzi/2.3/busuanzi.pure.mini.js';
    script.onerror = () => { clearTimeout(timeout); unavailable(); };
    document.head.appendChild(script);
})();
