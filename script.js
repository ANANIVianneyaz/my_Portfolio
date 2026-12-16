document.addEventListener('DOMContentLoaded', function () {
    var toggle = document.getElementById('nav-toggle');
    var links = document.getElementById('nav-links');

    toggle.addEventListener('click', function () {
        links.classList.toggle('active');
    });

    var navAnchors = links.querySelectorAll('a');
    for (var i = 0; i < navAnchors.length; i++) {
        navAnchors[i].addEventListener('click', function () {
            links.classList.remove('active');
        });
    }

    var observer = new IntersectionObserver(function (entries) {
        for (var j = 0; j < entries.length; j++) {
            if (entries[j].isIntersecting) {
                entries[j].target.classList.add('visible');
            }
        }
    }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

    var fadeEls = document.querySelectorAll(
        '.info-card, .skill-category, .project-card, .platform-card, .cert-card, .timeline-item, .contact-item, .hero-stats .stat'
    );
    for (var k = 0; k < fadeEls.length; k++) {
        fadeEls[k].classList.add('fade-in');
        observer.observe(fadeEls[k]);
    }
});
