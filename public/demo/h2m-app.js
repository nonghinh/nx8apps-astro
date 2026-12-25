function h2mLoadScript(src) {
    return new Promise((resolve, reject) => {
        const script = document.createElement('script');
        script.src = src;
        script.type = 'text/javascript';
        script.onload = () => resolve();
        script.setAttribute('defer', 'defer');
        script.onerror = () => reject(new Error('Load js h3m app error: ' + src));
        document.head.appendChild(script);
    });
}

(async () => {
    try {
        if (typeof H2M_APP_VERSION === 'undefined')
            return;
        // embed-app.liquid picks app-v2.js (no drawer code) or app-v2-dw.js (full) from the published menus
        let fileName = window.H2M_APP_FILE || 'app-v2-dw.js';
        if (H2M_APP_VERSION == 1) fileName = 'app-v1.js';

        await h2mLoadScript(H2M_BREADCRUMB_URL.replace('h2m-breadcrumbs.js', fileName));
    } catch (err) {
        console.error(err);
    }
})();