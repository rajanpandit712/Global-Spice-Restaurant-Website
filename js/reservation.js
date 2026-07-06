/* ==========================================================================
   Global Spice Restaurant - Reservation Booking Handlers
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    const reservationForm = document.getElementById('reservation-form');
    const loadingScreen = document.getElementById('reservation-loading');
    const successModal = document.getElementById('reservation-success');
    const countdownContainer = document.getElementById('reservation-countdown-container');
    const countdownTimer = document.getElementById('reservation-countdown');

    // 1. Process Form Submission
    if (reservationForm) {
        reservationForm.addEventListener('submit', (e) => {
            e.preventDefault();

            // Fetch form fields
            const nameEl = document.getElementById('reserve-name');
            const phoneEl = document.getElementById('reserve-phone');
            const emailEl = document.getElementById('reserve-email');
            const dateEl = document.getElementById('reserve-date');
            const timeEl = document.getElementById('reserve-time');
            const guestsEl = document.getElementById('reserve-guests');
            const occasionEl = document.getElementById('reserve-occasion');
            const messageEl = document.getElementById('reserve-message');

            // Reset field errors
            const inputs = [nameEl, phoneEl, emailEl, dateEl, timeEl, guestsEl];
            inputs.forEach(input => {
                if (input) input.style.borderColor = 'var(--border-glass)';
            });

            // Run validations
            let hasError = false;
            
            if (nameEl && !window.validateName(nameEl.value)) {
                nameEl.style.borderColor = 'var(--secondary-orange)';
                hasError = true;
            }
            if (phoneEl && !window.validatePhone(phoneEl.value)) {
                phoneEl.style.borderColor = 'var(--secondary-orange)';
                hasError = true;
            }
            if (emailEl && !window.validateEmail(emailEl.value)) {
                emailEl.style.borderColor = 'var(--secondary-orange)';
                hasError = true;
            }
            if (dateEl && !dateEl.value) {
                dateEl.style.borderColor = 'var(--secondary-orange)';
                hasError = true;
            }
            if (timeEl && !timeEl.value) {
                timeEl.style.borderColor = 'var(--secondary-orange)';
                hasError = true;
            }
            if (guestsEl && (!guestsEl.value || guestsEl.value < 1)) {
                guestsEl.style.borderColor = 'var(--secondary-orange)';
                hasError = true;
            }

            if (hasError) {
                // Shake form to indicate failure
                reservationForm.animate([
                    { transform: 'translateX(-5px)' },
                    { transform: 'translateX(5px)' },
                    { transform: 'translateX(-5px)' },
                    { transform: 'translateX(0)' }
                ], { duration: 300 });
                return;
            }

            // Sanitized outputs
            const bookingDetails = {
                id: 'GS-' + Math.floor(100000 + Math.random() * 900000),
                name: window.sanitizeInput(nameEl.value),
                phone: window.sanitizeInput(phoneEl.value),
                email: window.sanitizeInput(emailEl.value),
                date: dateEl.value,
                time: timeEl.value,
                guests: guestsEl.value,
                occasion: occasionEl.value,
                message: window.sanitizeInput(messageEl.value || '')
            };

            // Display loading screen spinner
            if (loadingScreen) {
                loadingScreen.style.display = 'flex';
            }

            // Simulating API loading lag (1.5 seconds)
            setTimeout(() => {
                // Hide spinner
                if (loadingScreen) loadingScreen.style.display = 'none';

                // Save to local storage
                localStorage.setItem('active_booking', JSON.stringify(bookingDetails));

                // Populate success modal fields
                document.getElementById('success-code').textContent = bookingDetails.id;
                document.getElementById('success-name').textContent = bookingDetails.name;
                document.getElementById('success-date').textContent = bookingDetails.date;
                document.getElementById('success-time').textContent = bookingDetails.time;
                document.getElementById('success-guests').textContent = bookingDetails.guests;

                // Show success modal overlay
                if (successModal) {
                    successModal.style.display = 'flex';
                }

                // Reset form fields
                reservationForm.reset();
                
                // Initialize countdown ticker
                startCountdownTimer();
            }, 1500);
        });
    }

    // 2. Booking Success Closer
    const successCloseBtn = document.getElementById('success-close-btn');
    if (successCloseBtn && successModal) {
        successCloseBtn.addEventListener('click', () => {
            successModal.style.display = 'none';
        });
    }

    // 3. Active Countdown Clock Ticker
    function startCountdownTimer() {
        const activeBooking = JSON.parse(localStorage.getItem('active_booking'));
        
        if (!activeBooking || !countdownContainer || !countdownTimer) {
            if (countdownContainer) countdownContainer.style.display = 'none';
            return;
        }

        // Parse date and time (format e.g.: 2026-07-20 and 19:30)
        const bookingDateTimeStr = `${activeBooking.date}T${activeBooking.time}`;
        const bookingTime = new Date(bookingDateTimeStr).getTime();

        if (isNaN(bookingTime)) {
            countdownContainer.style.display = 'none';
            return;
        }

        // Display widget
        countdownContainer.style.display = 'block';
        document.getElementById('countdown-ref-code').textContent = activeBooking.id;

        const updateClock = () => {
            const now = new Date().getTime();
            const difference = bookingTime - now;

            if (difference <= 0) {
                countdownTimer.textContent = "Your table is ready! Welcome.";
                clearInterval(intervalId);
                // Clean up booking record after slot starts
                localStorage.removeItem('active_booking');
                return;
            }

            const days = Math.floor(difference / (1000 * 60 * 60 * 24));
            const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
            const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
            const seconds = Math.floor((difference % (1000 * 60)) / 1000);

            let timeStr = "";
            if (days > 0) timeStr += `${days}d `;
            timeStr += `${hours.toString().padStart(2, '0')}h ${minutes.toString().padStart(2, '0')}m ${seconds.toString().padStart(2, '0')}s`;

            countdownTimer.textContent = timeStr;
        };

        updateClock();
        const intervalId = setInterval(updateClock, 1000);
    }

    // Init countdown on load if booking exists
    startCountdownTimer();
});
