 // ============================================================
        // 1. LOAD ORDER DATA FROM localStorage
        // ============================================================
        document.addEventListener('DOMContentLoaded', function() {
            const data = JSON.parse(localStorage.getItem('xrpPurchase') || '{}');

            // Generate invoice number
            const now = new Date();
            const dateStr = now.getFullYear() +
                String(now.getMonth() + 1).padStart(2, '0') +
                String(now.getDate()).padStart(2, '0');
            const random = Math.floor(Math.random() * 1000).toString().padStart(3, '0');
            document.getElementById('invoiceNumber').textContent = `#XRP-${dateStr}-${random}`;

            // Set invoice details
            document.getElementById('invoiceDate').textContent = now.toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'long',
                day: 'numeric'
            });
            document.getElementById('invoiceEmail').textContent = data.email || 'user@example.com';
            document.getElementById('invoiceWallet').textContent = data.wallet || 'rMx... (not provided)';
            document.getElementById('invoiceTotal').textContent = data.amount ? `$${data.amount}` : '$100.00';

            // Update QR code with actual address
            const address = 'rMx... YOUR_USDT_WALLET_ADDRESS_HERE';
            const qrImg = document.getElementById('qrCodeImage');
            if (qrImg) {
                qrImg.src = `https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${encodeURIComponent(address)}`;
            }
        });

        // ============================================================
        // 2. COPY ADDRESS
        // ============================================================
        function copyAddress() {
            // 👇 Replace this with your actual USDT (BEP-20) wallet address
            const address = 'rMx... YOUR_USDT_WALLET_ADDRESS_HERE';

            if (navigator.clipboard && navigator.clipboard.writeText) {
                navigator.clipboard.writeText(address).then(() => {
                    showToast('✅ Address copied to clipboard!');
                }).catch(() => {
                    fallbackCopy(address);
                });
            } else {
                fallbackCopy(address);
            }
        }

        function fallbackCopy(text) {
            const textarea = document.createElement('textarea');
            textarea.value = text;
            textarea.style.position = 'fixed';
            textarea.style.opacity = '0';
            document.body.appendChild(textarea);
            textarea.select();
            try {
                document.execCommand('copy');
                showToast('✅ Address copied to clipboard!');
            } catch (err) {
                showToast('❌ Could not copy. Please copy manually.');
            }
            document.body.removeChild(textarea);
        }

        // ============================================================
        // 3. OPEN IN TRUST WALLET (Deep Link)
        // ============================================================
        function openTrustWallet() {
            // 👇 Replace this with your actual USDT (BEP-20) wallet address
            const address = 'rMx... YOUR_USDT_WALLET_ADDRESS_HERE';

            // Trust Wallet deeplink for sending USDT on BEP-20
            // Note: The asset format may vary, but this is a common approach
            const deeplink = `trust://send?address=${address}&asset=BEP20-USDT`;

            // Try to open the app
            window.location.href = deeplink;

            // Fallback: if the app isn't installed, show a message
            setTimeout(function() {
                showToast('📱 If Trust Wallet doesn\'t open, please copy the address manually.');
            }, 2000);
        }

        // ============================================================
        // 4. TOAST NOTIFICATION
        // ============================================================
        function showToast(message) {
            // Remove any existing toast
            const existing = document.querySelector('.toast');
            if (existing) {
                existing.remove();
            }

            const toast = document.createElement('div');
            toast.className = 'toast show';
            toast.textContent = message;
            document.body.appendChild(toast);

            setTimeout(function() {
                toast.classList.remove('show');
                setTimeout(function() {
                    if (toast.parentNode) {
                        toast.parentNode.removeChild(toast);
                    }
                }, 500);
            }, 3000);
        }