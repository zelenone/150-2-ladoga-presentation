
// ========================================
// 01 / НАВИГАЦИЯ
// ========================================

const menuToggle = document.getElementById('menuToggle');
const siteMenu = document.getElementById('siteMenu');

function setMenu(isOpen) {
    siteMenu.hidden = !isOpen;

    menuToggle.classList.toggle('is-active', isOpen);

    menuToggle.setAttribute('aria-expanded', String(isOpen));

    menuToggle.setAttribute(
        'aria-label',
        isOpen ? 'Закрыть меню' : 'Открыть меню'
    );
}

menuToggle.addEventListener('click', () => {
    setMenu(siteMenu.hidden);
});

siteMenu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
        setMenu(false);
    });
});

document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && !siteMenu.hidden) {
        setMenu(false);
        menuToggle.focus();
    }
});


// ========================================
// 02 / ИНДИКАТОР ПРОКРУТКИ
// ========================================

const scrollProgress = document.getElementById('scrollProgress');

function updateProgress() {

    const scrollTop = window.scrollY;

    const scrollHeight =
        document.documentElement.scrollHeight -
        window.innerHeight;

    const progress = scrollHeight > 0
        ? Math.min(100, Math.max(0, scrollTop / scrollHeight * 100))
        : 0;

    scrollProgress.style.width = `${progress}%`;
}

window.addEventListener('scroll', updateProgress, {
    passive: true
});

window.addEventListener('resize', updateProgress);
window.addEventListener('load', updateProgress);

updateProgress();


// ========================================
// 03 / ПОЯВЛЕНИЕ ЭЛЕМЕНТОВ
// ========================================

if ('IntersectionObserver' in window) {

    document.documentElement.classList.add('js-enabled');

    const revealElements = document.querySelectorAll('.reveal');

    const revealObserver = new IntersectionObserver(
        entries => {

            entries.forEach(entry => {

                entry.target.classList.toggle(
                    'is-visible',
                    entry.isIntersecting
                );

            });

        },
        {
            threshold: 0
        }
    );

    revealElements.forEach(element => {
        revealObserver.observe(element);
    });

}
// ========================================
// 04 / ВОЗВРАТ К НАЧАЛУ ПРИ ОБНОВЛЕНИИ
// ========================================

if ('scrollRestoration' in history) {
    history.scrollRestoration = 'manual';
}

window.addEventListener('load', () => {
    window.scrollTo({
        top: 0,
        left: 0,
        behavior: 'instant'
    });
});
/* 02 — FORMATION INTERACTIVE */

document.querySelectorAll('.formation-block').forEach(block => {

    const map = block.querySelector('.formation-map');
    const legend = block.querySelector('.formation-legend');
    const items = block.querySelectorAll('.formation-item');
    const layers = block.querySelectorAll('.formation-layer');

    const canHover = window.matchMedia(
        '(hover: hover) and (pointer: fine)'
    );

    let activeLayer = null;

    function activate(name) {

        activeLayer = name;

        map.classList.add('is-active');
        legend.classList.add('has-active');

        layers.forEach(layer => {
            layer.classList.toggle(
                'is-active',
                layer.dataset.layer === name
            );
        });

        items.forEach(item => {
            item.classList.toggle(
                'is-active',
                item.dataset.layer === name
            );
        });
    }

    function reset() {

        activeLayer = null;

        map.classList.remove('is-active');
        legend.classList.remove('has-active');

        layers.forEach(layer => {
            layer.classList.remove('is-active');
        });

        items.forEach(item => {
            item.classList.remove('is-active');
        });
    }

    items.forEach(item => {

        item.addEventListener('mouseenter', () => {
            if (canHover.matches) {
                activate(item.dataset.layer);
            }
        });

        item.addEventListener('mouseleave', () => {
            if (canHover.matches) {
                reset();
            }
        });

        item.addEventListener('click', () => {
            if (!canHover.matches || activeLayer !== item.dataset.layer) {
                if (activeLayer === item.dataset.layer) {
                    reset();
                } else {
                    activate(item.dataset.layer);
                }
            }
        });

        item.addEventListener('blur', reset);

    });

});
/* 03 — INTERACTIVE MASTERPLAN */

document.querySelectorAll('.planning-interactive')
    .forEach(block => {

        const images = block.querySelectorAll('.planning-image');
        const items = block.querySelectorAll('.planning-item');
        const list = block.querySelector('.planning-list');

        function showPlan(target, interacting = true) {

    list.classList.toggle('is-interacting', interacting);
            images.forEach(image => {
                image.classList.toggle(
                    'is-active',
                    image.dataset.plan === target
                );
            });

            items.forEach(item => {
                const active = interacting && item.dataset.target === target;

                item.classList.toggle('is-active', active);
                item.setAttribute('aria-pressed', String(active));
            });
        }

        items.forEach(item => {

            item.addEventListener('mouseenter', () => {
                if (window.matchMedia('(hover: hover)').matches) {
                    showPlan(item.dataset.target);
                }
            });

            item.addEventListener('click', () => {
                showPlan(item.dataset.target);
            });

            item.addEventListener('focus', () => {
                showPlan(item.dataset.target);
            });

        });

        list.addEventListener('mouseleave', () => {
            if (window.matchMedia('(hover: hover)').matches) {
                showPlan('masterplan', false);
            }
        });

        showPlan('masterplan', false);

    });
    /* AXONOMETRY COMPARISON */

document.querySelectorAll('.comparison-viewer').forEach(viewer => {

    const range = viewer.querySelector('.comparison-range');

    const updateComparison = () => {
        viewer.style.setProperty('--position', `${range.value}%`);
    };

    range.addEventListener('input', updateComparison);

    updateComparison();

});
/* ========================================
   04 / КОНЦЕПТУАЛЬНЫЙ ОБРАЗ
======================================== */

(() => {
    const section = document.querySelector('#concept');
    if (!section) return;

    const themes = [
        {
            folder: 'nature',
            title: 'Природная идентичность',
            description: 'Образы северной природы, характерные для Старой Ладоги: берёзовые рощи, луговые пространства и стога сена.'
        },
        {
            folder: 'landscape',
            title: 'Ландшафтная среда',
            description: 'Природный характер озеленения, свободные линии прогулочных маршрутов и бережная работа с существующим ландшафтом.'
        },
        {
            folder: 'materials',
            title: 'Материалы и фактуры',
            description: 'Природные материалы, выразительные фактуры и гармоничные сочетания покрытий с растительным окружением.'
        },
        {
            folder: 'maf',
            title: 'Идентичность в деталях',
            description: 'Малые архитектурные формы и арт-объекты, переосмысляющие традиционные мотивы в современной среде.'
        },
        {
            folder: 'spa',
            title: 'Культура отдыха',
            description: 'Пространства для восстановления, уединения и непосредственного взаимодействия с природой.'
        },
        {
            folder: 'winter',
            title: 'Зимние сценарии',
            description: 'Сезонное преображение ландшафта, зимние прогулки и разнообразные сценарии активного отдыха.'
        }
    ];

    let activeTheme = 0;
    let activePhoto = 0;

    const image = section.querySelector('#reference-image');
    const title = section.querySelector('#reference-title');
    const description = section.querySelector('#reference-description');
    const number = section.querySelector('#reference-number');
    const counter = section.querySelector('#reference-photo-counter');
    const navigation = section.querySelector('#reference-navigation');

    const formatNumber = number =>
        String(number).padStart(2, '0');

    function getImage(theme, photo) {
        const folder = themes[theme].folder;

        return `assets/references/${folder}/${folder}-${formatNumber(photo + 1)}.webp`;
    }

let photoRequest = 0;

async function updatePhoto() {
    const request = ++photoRequest;
    const nextSrc = getImage(activeTheme, activePhoto);
    const nextAlt = themes[activeTheme].title;
    const container = image.parentElement;

    counter.textContent =
        `${formatNumber(activePhoto + 1)} / 06`;

    const nextImage = new Image();

    nextImage.src = nextSrc;
    nextImage.alt = nextAlt;

    try {
        await nextImage.decode();
    } catch {
        return;
    }

    if (request !== photoRequest) return;

    container.querySelectorAll('.reference-transition')
        .forEach(element => element.remove());

    if (image.getAttribute('src') === nextSrc) return;

    nextImage.className = 'reference-transition';
    container.appendChild(nextImage);

    requestAnimationFrame(() => {
        requestAnimationFrame(() => {
            if (request !== photoRequest) {
                nextImage.remove();
                return;
            }

            nextImage.classList.add('is-visible');
        });
    });

    setTimeout(() => {
        if (request === photoRequest) {
            image.src = nextSrc;
            image.alt = nextAlt;
        }

        nextImage.remove();
    }, 350);
}

    function updateTheme() {
        const theme = themes[activeTheme];

        number.textContent = formatNumber(activeTheme + 1);
        title.textContent = theme.title;
        description.textContent = theme.description;

        updatePhoto();
        renderNavigation();
    }

    function renderNavigation() {
        navigation.innerHTML = '';

        themes.forEach((theme, index) => {
            if (index === activeTheme) return;

            const card = document.createElement('button');

            card.className = 'reference-card';
            card.type = 'button';

            card.innerHTML = `
                <div class="reference-card-image">
                    <img src="${getImage(index, 0)}"
                         alt=""
                         loading="lazy">
                </div>

                <div class="reference-card-caption">
                    <span>
                        ${formatNumber(index + 1)} /
                        ${theme.title}
                    </span>

                    <svg width="20" height="20"
                         viewBox="0 0 24 24"
                         fill="none"
                         stroke="currentColor"
                         stroke-width="1.2"
                         aria-hidden="true">
                        <path d="M4 12H20 M13 5L20 12L13 19"/>
                    </svg>
                </div>
            `;

            card.addEventListener('click', () => {
                activeTheme = index;
                activePhoto = 0;
                updateTheme();
            });

            navigation.appendChild(card);
        });
    }

    section.querySelector('#reference-prev')
        .addEventListener('click', () => {
            activePhoto = (activePhoto + 5) % 6;
            updatePhoto();
        });

    section.querySelector('#reference-next')
        .addEventListener('click', () => {
            activePhoto = (activePhoto + 1) % 6;
            updatePhoto();
        });

    updateTheme();
})();
/* ========================================
   05 / ИНТЕРАКТИВНЫЕ ТОЧКИ ОБЗОРА
======================================== */

(() => {
const renderCaptions = [
    {
        title: 'Главная композиционная ось',
        description: 'Перспектива прогулочного маршрута, объединяющего архитектуру и ландшафт.'
    },
    {
        title: 'Внутренние прогулочные маршруты',
        description: 'Пешеходные связи в окружении свободных растительных композиций.'
    },
    {
        title: 'Природные фактуры',
        description: 'Сочетание природного камня, декоративных злаков и хвойных растений.'
    },
    {
        title: 'Пространство тихого отдыха',
        description: 'Места отдыха со стогами сена в окружении луговых посадок и берёз.'
    },
    {
        title: 'Ландшафт жилой среды',
        description: 'Открытые зелёные пространства и многоярусное озеленение между домами.'
    },
    {
        title: 'Цветовые акценты',
        description: 'Выразительные растительные композиции в местах пересечения прогулочных маршрутов.'
    },
    {
        title: 'Вид с террасы',
        description: 'Взаимодействие приватного пространства отдыха с окружающим ландшафтом.'
    },
    {
        title: 'Ландшафтная перспектива',
        description: 'Последовательное раскрытие видовых планов вдоль прогулочного маршрута.'
    },
    {
        title: 'Приватные сады',
        description: 'Растительные композиции, формирующие камерную атмосферу у жилых домов.'
    },
    {
        title: 'Ритм природных посадок',
        description: 'Чередование открытых пространств, древесных групп и массивов декоративных злаков.'
    }
];
    const section = document.querySelector('#visualizations');

    if (!section) return;

    const viewpoints = [
        { x: 51.26, y: 41.96, src: 'assets/renders/render-01.webp' },
        { x: 46.60, y: 60.27, src: 'assets/renders/render-02.webp' },
        { x: 32.05, y: 34.46, src: 'assets/renders/render-03.webp' },
        { x: 9.90,  y: 39.55, src: 'assets/renders/render-04.webp' },
        { x: 37.08, y: 81.25, src: 'assets/variants/render-05-01.webp' },
        { x: 49.19, y: 96.79, src: 'assets/renders/render-06.webp' },
        { x: 38.18, y: 18.39, src: 'assets/renders/render-07.webp' },
        { x: 23.49, y: 17.59, src: 'assets/renders/render-08.webp' },
        { x: 63.37, y: 30.36, src: 'assets/renders/render-09.webp' },
        { x: 27.84, y: 69.20, src: 'assets/renders/render-10.webp' }
    ];

    const map = section.querySelector('#viewpoints-map');
    const image = section.querySelector('#viewpoints-image');
    const number = section.querySelector('#viewpoints-number');
    const title = section.querySelector('#viewpoints-title');
const description = section.querySelector('#viewpoints-description');
    const render = image.parentElement;

    let activeView = 0;
    let requestId = 0;

    const markers = [];

    const formatNumber = value =>
        String(value).padStart(2, '0');

    /* Создание точек на генплане */

    viewpoints.forEach((point, index) => {

        const marker = document.createElement('button');

        marker.className = 'viewpoint-marker';
        marker.type = 'button';

        marker.style.left = `${point.x}%`;
        marker.style.top = `${point.y}%`;

        marker.textContent = index + 1;

        marker.setAttribute(
            'aria-label',
            `Ракурс ${formatNumber(index + 1)}`
        );

        marker.addEventListener('click', () => {
            selectView(index);
        });

        map.appendChild(marker);
        markers.push(marker);

    });

    /* Обновление активной точки */

    function updateMarkers() {

        markers.forEach((marker, index) => {

            marker.classList.toggle(
                'is-active',
                index === activeView
            );

            marker.setAttribute(
                'aria-pressed',
                String(index === activeView)
            );

        });

        number.textContent = formatNumber(activeView + 1);
        title.textContent = renderCaptions[activeView].title;

description.textContent =
    renderCaptions[activeView].description;

    }

    /* Плавная смена визуализации */

    async function selectView(index) {

        const currentRequest = ++requestId;

        const nextImage = new Image();

        nextImage.src = viewpoints[index].src;
        nextImage.alt = `Ракурс ${formatNumber(index + 1)}`;

        try {
            await nextImage.decode();
        } catch {
            return;
        }

        if (currentRequest !== requestId) return;

        activeView = index;
        updateMarkers();

        render.querySelectorAll('.viewpoints-transition')
            .forEach(element => element.remove());

        if (image.getAttribute('src') === viewpoints[index].src) {
            return;
        }

        nextImage.className = 'viewpoints-transition';

        render.appendChild(nextImage);

        requestAnimationFrame(() => {

            requestAnimationFrame(() => {

                if (currentRequest !== requestId) {
                    nextImage.remove();
                    return;
                }

                nextImage.classList.add('is-visible');

            });

        });

        setTimeout(() => {

            if (currentRequest === requestId) {
                image.src = viewpoints[index].src;
                image.alt = nextImage.alt;
            }

            nextImage.remove();

        }, 350);

    }

    /* Управление стрелками */

    section.querySelector('#viewpoints-prev')
        .addEventListener('click', () => {

            selectView(
                (activeView + viewpoints.length - 1)
                % viewpoints.length
            );

        });

    section.querySelector('#viewpoints-next')
        .addEventListener('click', () => {

            selectView(
                (activeView + 1) % viewpoints.length
            );

        });

    updateMarkers();

})();
/* ========================================
   05.2 / ВАРИАНТЫ ОЗЕЛЕНЕНИЯ
======================================== */

(() => {

    const image = document.querySelector('#planting-image');
    const options = document.querySelector('#planting-options');

    if (!image || !options) return;

const variants = [
    {
        title: 'Природная гамма',
        colors: ['#53663B', '#78854A', '#A3A58A', '#C2B89C'],
        description: 'Сдержанная зелёная палитра с акцентом на фактуру хвойных растений и декоративных злаков.'
    },
    {
        title: 'Лиловая гамма',
        colors: ['#53663B', '#8383A7', '#9572AA', '#843B86'],
        description: 'Сочетание сиреневых и фиолетовых соцветий, формирующее выразительный цветовой ритм.'
    },
    {
        title: 'Белая гамма',
        colors: ['#53663B', '#A3A58A', '#D6D9CC', '#F1F0E7'],
        description: 'Лёгкие белые соцветия, подчёркивающие воздушность и естественность растительных композиций.'
    },
    {
        title: 'Золотистая гамма',
        colors: ['#53663B', '#A5A36D', '#C7B75D', '#D8CDA0'],
        description: 'Тёплые оттенки цветущих многолетников и злаков, отсылающие к образу природного луга.'
    },
    {
        title: 'Терракотовая гамма',
        colors: ['#53663B', '#C18A43', '#B75D38', '#823D42'],
        description: 'Насыщенные медные, красные и бордовые оттенки, создающие контраст с зелёной основой сада.'
    }
];
    const container = image.parentElement;
    const title = document.querySelector('#planting-title');
const description = document.querySelector('#planting-description');

    let requestId = 0;

    function getImage(index) {
        const number = String(index + 1).padStart(2, '0');

        return `assets/variants/render-05-${number}.webp`;
    }

    async function selectVariant(index) {

        const request = ++requestId;
        const nextImage = new Image();

        nextImage.src = getImage(index);
        nextImage.alt = `Вариант озеленения ${index + 1}`;

        try {
            await nextImage.decode();
        } catch {
            return;
        }

        if (request !== requestId) return;
        title.textContent = variants[index].title;
description.textContent = variants[index].description;

        options.querySelectorAll('button')
            .forEach((button, i) => {
                button.classList.toggle('is-active', i === index);
                button.setAttribute('aria-pressed', String(i === index));
            });

        container.querySelectorAll('.planting-transition')
            .forEach(element => element.remove());

        if (image.getAttribute('src') === getImage(index)) return;

        nextImage.className = 'planting-transition';

        container.appendChild(nextImage);

        requestAnimationFrame(() => {
            requestAnimationFrame(() => {

                if (request !== requestId) {
                    nextImage.remove();
                    return;
                }

                nextImage.classList.add('is-visible');

            });
        });

        setTimeout(() => {

            if (request === requestId) {
                image.src = getImage(index);
                image.alt = nextImage.alt;
            }

            nextImage.remove();

        }, 350);

    }

    variants.forEach((variant, index) => {

        const button = document.createElement('button');

        button.type = 'button';
        button.className = 'planting-option';
        button.classList.toggle('is-active', index === 0);
        button.setAttribute('aria-pressed', String(index === 0));

        button.innerHTML = `
    <div class="planting-palette">
        ${variant.colors.map(color =>
            `<span style="background:${color}"></span>`
        ).join('')}
    </div>

    <div class="planting-label">
        0${index + 1} / ${variant.title}
    </div>
`;

        button.addEventListener('click', () => {
            selectVariant(index);
        });

        options.appendChild(button);

    });

})();
/* ========================================
   05.3 / ПАНОРАМА 360°
======================================== */

/* ========================================
   05.3 / ПАНОРАМА 360°
======================================== */

(() => {
    const container = document.querySelector('#panorama-viewer');

    if (!container) return;

    if (typeof pannellum === 'undefined') {
        container.textContent = 'Не удалось загрузить панораму.';
        return;
    }

    pannellum.viewer('panorama-viewer', {
        type: 'equirectangular',
        panorama: 'assets/panoramas/test-360.webp',
        autoLoad: true,
        showControls: true,
        showZoomCtrl: true,
        showFullscreenCtrl: true,
        mouseZoom: false,
        draggable: true,
        compass: false,
        hfov: 100,
        minHfov: 50,
        maxHfov: 120,
        pitch: 0,
        yaw: 0,
        autoRotate: 0
    });
})();
document.addEventListener('click', event => {

    if (
        !siteMenu.hidden &&
        !siteMenu.contains(event.target) &&
        !menuToggle.contains(event.target)
    ) {
        setMenu(false);
    }

});
/* ========================================
   ОПТИМИЗАЦИЯ / ПРЕДЗАГРУЗКА ГАЛЕРЕЙ
======================================== */

(() => {
    const loaded = new Set();

    function preload(src) {
        if (!src || loaded.has(src)) return;

        if (navigator.connection?.saveData) return;

        loaded.add(src);

        const img = new Image();
        img.fetchPriority = 'low';
        img.decoding = 'async';

        img.onerror = () => loaded.delete(src);
        img.src = src;
    }

    const views = Array.from({ length: 10 }, (_, i) =>
        i === 4
            ? 'assets/variants/render-05-01.webp'
            : `assets/renders/render-${String(i + 1).padStart(2, '0')}.webp`
    );

    const variants = Array.from({ length: 5 }, (_, i) =>
        `assets/variants/render-05-${String(i + 1).padStart(2, '0')}.webp`
    );

    function getGallery(image) {
        const src = image.getAttribute('src');

        if (image.id === 'reference-image') {
            const folder = src.split('/')[2];

            return Array.from({ length: 6 }, (_, i) =>
                `assets/references/${folder}/${folder}-${String(i + 1).padStart(2, '0')}.webp`
            );
        }

        return image.id === 'viewpoints-image'
            ? views
            : variants;
    }

    function preloadNeighbors(image) {
        const gallery = getGallery(image);
        const index = gallery.indexOf(image.getAttribute('src'));

        if (index < 0) return;

        preload(gallery[(index + 1) % gallery.length]);
        preload(gallery[(index - 1 + gallery.length) % gallery.length]);
    }

    if (!('IntersectionObserver' in window)) return;

    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;

            const image = entry.target;

            preloadNeighbors(image);

            new MutationObserver(() => {
                preloadNeighbors(image);
            }).observe(image, {
                attributes: true,
                attributeFilter: ['src']
            });

            observer.unobserve(image);
        });
    }, {
        rootMargin: '200px'
    });

    document.querySelectorAll(
        '#reference-image, #viewpoints-image, #planting-image'
    ).forEach(image => observer.observe(image));
})();
/* ========================================
   05.4 / ВОСПРОИЗВЕДЕНИЕ ВИДЕО
======================================== */

(() => {
    const video = document.querySelector('#project-video');

    if (!video) return;

    video.muted = true;

    function loadVideo() {
        if (!video.hasAttribute('src')) {
            video.src = video.dataset.src;
            video.load();
        }
    }

    if (!('IntersectionObserver' in window)) {
        loadVideo();
        return;
    }

    const preloadObserver = new IntersectionObserver(entries => {
        if (entries[0].isIntersecting) {
            loadVideo();
            preloadObserver.disconnect();
        }
    }, {
        rootMargin: '600px'
    });

    preloadObserver.observe(video);

    const playbackObserver = new IntersectionObserver(entries => {
        if (entries[0].isIntersecting) {
            loadVideo();

            if (!window.matchMedia(
                '(prefers-reduced-motion: reduce)'
            ).matches) {
                video.play().catch(() => {});
            }
        } else {
            video.pause();
        }
    }, {
        threshold: 0.3
    });

    playbackObserver.observe(video);
})();