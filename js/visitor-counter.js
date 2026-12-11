// Shared page-view counter for every hosted HTML page. Local previews never count.
(async () => {
    if (window.siteVisitCounterStarted) return;
    window.siteVisitCounterStarted = true;
    const footer = document.querySelector('footer .container');

    const counter = document.createElement('p');
    counter.className = 'visitor-counter';
    counter.innerHTML = 'Site page views: <span class="visitor-count">Loading…</span>';
    counter.title = 'Total page loads across this website, including demos and music. Repeat visits and reloads count. Powered by Vercount.';
    // Standalone apps count too, without inserting UI over their maps or players.
    if (footer) footer.appendChild(counter);
    const display = counter.querySelector('.visitor-count');

    if (location.protocol !== 'https:' || location.hostname !== 'www.dizhu-gis.com') {
        display.textContent = 'Available on the live site';
        return;
    }

    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 12000);
    try {
        // Count page views only. Do not set visitor cookies or send query/hash data.
        const response = await fetch('https://events.vercount.one/api/v2/log', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                url: location.origin + location.pathname,
                isNewUv: false
            }),
            credentials: 'omit',
            signal: controller.signal
        });
        if (!response.ok) throw new Error('Counter service unavailable');
        const result = await response.json();
        const count = result.data?.site_pv;
        if (result.status !== 'success' || !Number.isSafeInteger(count) || count < 0) {
            throw new Error('Invalid counter response');
        }
        display.textContent = count.toLocaleString();
    } catch {
        display.textContent = 'Temporarily unavailable';
    } finally {
        clearTimeout(timeout);
    }
})();
