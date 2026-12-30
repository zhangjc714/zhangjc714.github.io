// aHR0cHM6Ly9naXRodWIuY29tL2x1b3N0MjYvYWNhZGVtaWMtaG9tZXBhZ2U=
$(function () {
    // Keep the current project in view when switching languages.
    const projectNav = document.getElementById('navbar-project');
    if (projectNav) {
        const languageLink = document.querySelector('#navbarResponsive a[hreflang]');
        const updateProjectLink = function () {
            const project = projectNav.querySelector('.active');
            languageLink.hash = project ? project.hash : '';
        };
        // ScrollSpy clears the last active link at the top without firing an activation event.
        new MutationObserver(updateProjectLink).observe(projectNav, {
            subtree: true, attributeFilter: ['class']
        });
        updateProjectLink();
    }

    const lazyLoadOptions = {
        scrollDirection: 'vertical',
        effect: 'fadeIn',
        effectTime: 300,
        placeholder: "",
        onError: function(element) {
            console.log('[lazyload] Error loading ' + element.data('src'));
        },
        afterLoad: function(element) {
            if (element.is('img')) {
                // remove background-image style
                element.css('background-image', 'none');
                element.css('min-height', '0');
            } else if (element.is('div')) {
                // set the style to background-size: cover;
                element.css('background-size', 'cover');
                element.css('background-position', 'center');
            }
        }
    }

    $('img.lazy, div.lazy:not(.always-load)').Lazy({visibleOnly: true, ...lazyLoadOptions});
    $('div.lazy.always-load').Lazy({visibleOnly: false, ...lazyLoadOptions});

    $('[data-toggle="tooltip"]').tooltip()
});
