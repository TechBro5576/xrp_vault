   function toggleFaq(element) {
            const item = element.closest('.faq-item');
            if (!item) return;

            const isOpen = item.classList.contains('open');

            if (isOpen) {
                item.classList.remove('open');
            } else {
                item.classList.add('open');
            }
        }

        // ============================================================
        // 2. SEARCH / FILTER
        // ============================================================
        document.addEventListener('DOMContentLoaded', function() {
            const searchInput = document.getElementById('faqSearch');
            const faqItems = document.querySelectorAll('.faq-item');
            const noResults = document.getElementById('noResults');
            const categories = document.querySelectorAll('.faq-category');

            if (!searchInput) return;

            searchInput.addEventListener('input', function() {
                const query = this.value.toLowerCase().trim();
                let visibleCount = 0;

                faqItems.forEach(function(item) {
                    const question = item.querySelector('.faq-question span')?.textContent?.toLowerCase() || '';
                    const answer = item.querySelector('.faq-answer .inner')?.textContent?.toLowerCase() || '';

                    const matches = !query || question.includes(query) || answer.includes(query);

                    if (matches) {
                        item.style.display = '';
                        visibleCount++;
                    } else {
                        item.style.display = 'none';
                    }
                });

                categories.forEach(function(category) {
                    const hiddenItems = category.querySelectorAll('.faq-item[style*="display: none"]');
                    const totalItems = category.querySelectorAll('.faq-item').length;
                    if (hiddenItems.length === totalItems && query) {
                        category.style.display = 'none';
                    } else {
                        category.style.display = '';
                    }
                });

                if (visibleCount === 0 && query) {
                    noResults.classList.add('show');
                } else {
                    noResults.classList.remove('show');
                }
            });
        });

        // ============================================================
        // 3. OPTIONAL: Open FAQ from URL hash
        // ============================================================
        document.addEventListener('DOMContentLoaded', function() {
            if (window.location.hash) {
                const targetId = window.location.hash.replace('#', '');
                const targetItem = document.querySelector(`.faq-item[data-id="${targetId}"]`);
                if (targetItem) {
                    targetItem.classList.add('open');
                    setTimeout(function() {
                        targetItem.scrollIntoView({ behavior: 'smooth', block: 'center' });
                    }, 300);
                }
            }
        });