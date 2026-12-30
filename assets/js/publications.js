(() => {
    const filters = document.querySelector('.publication-filters');
    const buttons = [...filters.querySelectorAll('button')];
    const legend = document.querySelector('.publication-legend');
    const years = document.querySelectorAll('.publication-year');
    const languageLink = document.querySelector('#navbarResponsive a[hreflang]');

    function filterPublications(kind) {
        buttons.forEach(button => {
            button.setAttribute('aria-pressed', button.dataset.filter === kind);
        });
        years.forEach(year => {
            const papers = [...year.querySelectorAll('.publication-item')];
            papers.forEach(paper => {
                paper.hidden = kind !== 'all' && paper.dataset.kind !== kind;
            });
            year.hidden = papers.every(paper => paper.hidden);
            document.querySelector('#navbar-year a[href="#' + year.id + '"]').hidden = year.hidden;
        });
        legend.hidden = kind === 'patent';
        languageLink.search = kind === 'all' ? '' : '?type=' + kind;
        // ScrollSpy caches section offsets, which change even when a year stays visible.
        $(document.body).scrollspy('refresh');
        window.dispatchEvent(new Event('scroll'));
    }

    buttons.forEach(button => button.addEventListener('click', () => {
        const kind = button.dataset.filter;
        const url = new URL(location.href);
        if (kind === 'all') url.searchParams.delete('type');
        else url.searchParams.set('type', kind);
        url.hash = '';
        history.replaceState(null, '', url);
        filterPublications(kind);
    }));

    filters.hidden = false;
    const initial = new URLSearchParams(location.search).get('type');
    filterPublications(buttons.some(button => button.dataset.filter === initial) ? initial : 'all');
})();
