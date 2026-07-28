
    // ============================================================
    // 1. CANCEL MESSAGE — show if user cancelled payment
    // ============================================================
    (function checkCancel() {
        const urlParams = new URLSearchParams(window.location.search);
        if (urlParams.get('canceled') === 'true') {
            const el = document.getElementById('cancelMessage');
            if (el) el.classList.add('show');
            if (window.history && window.history.replaceState) {
                const cleanUrl = window.location.pathname + window.location.hash;
                window.history.replaceState({}, document.title, cleanUrl);
            }
        }
    })();

    // ============================================================
    // 2. LIVE PRICE UPDATE FUNCTION
    // ============================================================
    function updatePrices() {
        const priceEl = document.getElementById('xrpPrice');
        const youPayEl = document.getElementById('youPay');
        const youReceiveEl = document.getElementById('youReceive');
        const changeEl = document.getElementById('priceChange');

        if (!priceEl) return;

        let currentPrice = parseFloat(priceEl.textContent.replace('$', '')) || 0.48;
        const changePercent = (Math.random() - 0.5) * 0.01;
        let newPrice = currentPrice * (1 + changePercent);
        newPrice = Math.max(0.01, newPrice);

        priceEl.textContent = '$' + newPrice.toFixed(4);

        if (changeEl) {
            const changeValue = (newPrice - currentPrice) / currentPrice;
            const percent = (changeValue * 100).toFixed(1);
            changeEl.textContent = (changeValue >= 0 ? '+' : '') + percent + '%';
            changeEl.className = 'price-change ' + (changeValue >= 0 ? 'positive' : 'negative');
        }

        if (youPayEl) {
            youPayEl.textContent = '$100.00';
        }

        if (youReceiveEl) {
            const amountInput = document.getElementById('amount');
            const amount = amountInput ? parseFloat(amountInput.value) || 100 : 100;
            const xrpAmount = (amount / newPrice).toFixed(2);
            youReceiveEl.textContent = xrpAmount + ' XRP';
        }
    }

    // ============================================================
    // 3. ALL DOM-RELATED CODE — RUN AFTER PAGE LOADS
    // ============================================================
    document.addEventListener('DOMContentLoaded', function() {

        // ---- 3a: Price ticker updates ----
        const amountInput = document.getElementById('amount');
        if (amountInput) {
            amountInput.addEventListener('input', function() {
                updatePrices();
            });
        }

        // Update price every 6 seconds
        setInterval(updatePrices, 6000);

        // ---- 3b: Buy form submission ----
        const form = document.getElementById('buyForm');
        if (form) {
            form.addEventListener('submit', function(e) {
                e.preventDefault();

                const wallet = document.getElementById('wallet').value.trim();
                const email = document.getElementById('email').value.trim();
                const amount = document.getElementById('amount').value;

                if (!wallet || wallet.length < 10) {
                    alert('Please enter a valid XRP wallet address.');
                    return;
                }

                if (!email || !email.includes('@')) {
                    alert('Please enter a valid email address.');
                    return;
                }

                localStorage.setItem('xrpPurchase', JSON.stringify({
                    amount: amount,
                    wallet: wallet,
                    email: email,
                    timestamp: new Date().toISOString()
                }));

                window.location.href = 'invoice.html';
            });
        }

        // ---- 3c: Wallet warning (show only while typing) ----
        const walletInput = document.getElementById('wallet');
        const walletWarning = document.getElementById('walletWarning');

        if (walletInput && walletWarning) {
            walletInput.addEventListener('input', function() {
                if (this.value.length > 0) {
                    walletWarning.style.display = 'block';
                    // Trigger fade-in
                    requestAnimationFrame(function() {
                        walletWarning.classList.add('show');
                    });
                } else {
                    walletWarning.classList.remove('show');
                    // Hide after animation completes
                    setTimeout(function() {
                        if (!walletWarning.classList.contains('show')) {
                            walletWarning.style.display = 'none';
                        }
                    }, 300);
                }
            });

            walletInput.addEventListener('blur', function() {
                if (this.value.length === 0) {
                    walletWarning.classList.remove('show');
                    setTimeout(function() {
                        if (!walletWarning.classList.contains('show')) {
                            walletWarning.style.display = 'none';
                        }
                    }, 300);
                }
            });
        }

        // ---- 3d: Initial price update ----
        updatePrices();
    });

    // ============================================================
    // 4. XRP PRICE FETCH (optional — from CoinGecko)
    // ============================================================
    async function fetchRealXRPPrice() {
        try {
            const response = await fetch(
                'https://api.coingecko.com/api/v3/simple/price?ids=ripple&vs_currencies=usd'
            );
            const data = await response.json();
            if (data && data.ripple && data.ripple.usd) {
                const price = data.ripple.usd;
                const priceEl = document.getElementById('xrpPrice');
                if (priceEl) {
                    priceEl.textContent = '$' + price.toFixed(4);
                }
                updatePrices();
            }
        } catch (error) {
            // Silent fallback — simulated price continues
            console.log('Using simulated price');
        }
    }

    // Fetch real price after DOM is ready
    document.addEventListener('DOMContentLoaded', function() {
        fetchRealXRPPrice();
    });
