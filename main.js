document.addEventListener('DOMContentLoaded', () => {
    // 1. Mobile Navigation Logic
    const menuBtn = document.querySelector('header button.lg\\:hidden');
    const mobileMenu = document.getElementById('mobile-menu');
    const closeBtn = document.getElementById('close-mobile-menu');

    if (menuBtn && mobileMenu) {
        menuBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            mobileMenu.classList.remove('translate-x-full');
            mobileMenu.classList.add('translate-x-0');
            document.body.classList.add('overflow-hidden');
        });

        const closeMenu = () => {
            mobileMenu.classList.add('translate-x-full');
            mobileMenu.classList.remove('translate-x-0');
            document.body.classList.remove('overflow-hidden');
        };

        if (closeBtn) closeBtn.addEventListener('click', closeMenu);

        document.addEventListener('click', (e) => {
            if (mobileMenu && !mobileMenu.contains(e.target) && !menuBtn.contains(e.target)) {
                closeMenu();
            }
        });

        // Close menu on link click
        mobileMenu.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', closeMenu);
        });
    }

    // 2. Navigation Active State & Link Consistency
    const currentPath = window.location.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll('.nav-link, #mobile-menu a').forEach(link => {
        const href = link.getAttribute('href');
        if (href === currentPath) {
            link.classList.add('text-pjOrange', 'font-bold');
            link.classList.remove('text-gray-600');
        }
    });

    // 3. Product Filtering Logic (for category.html)
    const filterCheckboxes = document.querySelectorAll('aside input[type="checkbox"]');
    const productCards = document.querySelectorAll('.grid > .bg-white.rounded-xl.border');

    if (filterCheckboxes.length > 0 && productCards.length > 0) {
        filterCheckboxes.forEach(cb => {
            cb.addEventListener('change', () => {
                const activeFilters = Array.from(filterCheckboxes)
                    .filter(i => i.checked)
                    .map(i => i.nextElementSibling.textContent.toLowerCase());

                if (activeFilters.length === 0) {
                    productCards.forEach(card => card.classList.remove('hidden'));
                    return;
                }

                productCards.forEach(card => {
                    const cardText = card.textContent.toLowerCase();
                    const matches = activeFilters.some(filter => cardText.includes(filter.split(' (')[0]));
                    if (matches) {
                        card.classList.remove('hidden');
                    } else {
                        card.classList.add('hidden');
                    }
                });
            });
        });

        // Clear All Filters
        const clearBtn = document.querySelector('button.text-pjOrange.hover\\:underline');
        if (clearBtn) {
            clearBtn.addEventListener('click', () => {
                filterCheckboxes.forEach(cb => cb.checked = false);
                productCards.forEach(card => card.classList.remove('hidden'));
            });
        }
    }

    // 4. Resource Search Logic (for resources.html)
    const searchInput = document.querySelector('input[placeholder*="Search by Product Name"]');
    const resourceRows = document.querySelectorAll('tbody tr');

    if (searchInput && resourceRows.length > 0) {
        searchInput.addEventListener('input', (e) => {
            const term = e.target.value.toLowerCase();
            resourceRows.forEach(row => {
                const text = row.textContent.toLowerCase();
                if (text.includes(term)) {
                    row.style.display = '';
                } else {
                    row.style.display = 'none';
                }
            });
        });
    }

    // 5. Form Submission Mocking
    const forms = document.querySelectorAll('form');
    forms.forEach(form => {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const submitBtn = form.querySelector('button[type="submit"]');
            const originalText = submitBtn.innerHTML;

            submitBtn.disabled = true;
            submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin mr-2"></i> Processing...';

            setTimeout(() => {
                submitBtn.innerHTML = '<i class="fas fa-check mr-2"></i> Success!';
                submitBtn.classList.remove('bg-pjOrange');
                submitBtn.classList.add('bg-green-600');
                form.reset();

                setTimeout(() => {
                    submitBtn.disabled = false;
                    submitBtn.innerHTML = originalText;
                    submitBtn.classList.remove('bg-green-600');
                    submitBtn.classList.add('bg-pjOrange');
                }, 3000);
            }, 1000);
        });
    });

    // 6. Tabs Logic (for product-detail.html)
    const tabButtons = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');

    if (tabButtons.length > 0) {
        tabButtons.forEach(btn => {
            btn.addEventListener('click', () => {
                const target = btn.dataset.tab;
                tabButtons.forEach(b => b.classList.remove('border-pjOrange', 'text-pjBlue', 'font-bold'));
                btn.classList.add('border-pjOrange', 'text-pjBlue', 'font-bold');
                tabContents.forEach(content => {
                    if (content.id === target) {
                        content.classList.remove('hidden');
                    } else {
                        content.classList.add('hidden');
                    }
                });
            });
        });
    }

    // 7. Sticky Header Shrink
    const header = document.querySelector('header');
    if (header) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 50) {
                header.classList.add('py-2', 'shadow-lg');
                header.classList.remove('py-4');
            } else {
                header.classList.add('py-4');
                header.classList.remove('py-2', 'shadow-lg');
            }
        });
    }
});
