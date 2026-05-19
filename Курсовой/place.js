// --- Navigation Logic ---
        function showRepertoire() {
            document.getElementById('repertoire-view').classList.add('active');
            document.getElementById('booking-view').classList.remove('active');
            window.scrollTo(0, 0);
        }

        function showBooking() {
            document.getElementById('repertoire-view').classList.remove('active');
            document.getElementById('booking-view').classList.add('active');
            window.scrollTo(0, 0);
        }

        // --- Data & State ---
        let currentPrice = 50; // Default price
        let selectedSeats = [];

        const rowsConfig = [
            { row: 1, seats: 18, side: true },
            { row: 2, seats: 19, side: true },
            { row: 3, seats: 20, side: true },
            { row: 4, seats: 21, side: true },
            { row: 5, seats: 22, side: true }
        ];

        const seatingArea = document.getElementById('seatingArea');
        const cartItemsContainer = document.getElementById('cartItems');
        const cartCountSpan = document.getElementById('cartCount');
        const totalPriceDiv = document.getElementById('totalPrice');
        const emptyMsg = document.querySelector('.empty-cart-msg');

        // --- Functions ---

        function selectShow(title, date, price) {
            // Update Header Info
            document.getElementById('booking-title').textContent = title;
            document.getElementById('booking-date').textContent = date;
            
            // Update Price State
            currentPrice = parseInt(price);

            // Reset Cart
            selectedSeats = [];
            updateCart();
            
            // Re-render seats to clear selections
            initSeatingChart();

            // Switch View
            showBooking();
        }

        function initSeatingChart() {
            seatingArea.innerHTML = '<div class="stage"></div>'; // Clear existing but keep stage
            
            rowsConfig.forEach(config => {
                const rowContainer = document.createElement('div');
                rowContainer.className = 'row-container';

                // Left Side Seat
                if (config.side) {
                    const sideSeatLeft = createSeatElement(config.row, 'L', 'side');
                    rowContainer.appendChild(sideSeatLeft);
                }

                // Main Seats
                const seatsGrid = document.createElement('div');
                seatsGrid.className = 'seats-grid';

                for (let i = 1; i <= config.seats; i++) {
                    const seat = createSeatElement(config.row, i, 'main');
                    seatsGrid.appendChild(seat);
                }
                rowContainer.appendChild(seatsGrid);

                // Right Side Seat
                if (config.side) {
                    const sideSeatRight = createSeatElement(config.row, 'R', 'side');
                    rowContainer.appendChild(sideSeatRight);
                }

                seatingArea.appendChild(rowContainer);
            });
        }

        function createSeatElement(row, seatNum, type) {
            const seat = document.createElement('div');
            seat.className = type === 'side' ? 'side-seat' : 'seat';
            seat.textContent = seatNum;
            seat.dataset.row = row;
            seat.dataset.seat = seatNum;
            seat.dataset.type = type;

            seat.addEventListener('click', () => toggleSeat(seat));
            return seat;
        }

        function toggleSeat(seatElement) {
            if (seatElement.classList.contains('occupied')) return;

            const row = seatElement.dataset.row;
            const seatNum = seatElement.dataset.seat;
            const id = `${row}-${seatNum}`;

            if (seatElement.classList.contains('selected')) {
                // Deselect
                seatElement.classList.remove('selected');
                selectedSeats = selectedSeats.filter(s => s.id !== id);
            } else {
                // Select
                seatElement.classList.add('selected');
                selectedSeats.push({
                    id: id,
                    row: row,
                    seat: seatNum,
                    price: currentPrice
                });
            }

            updateCart();
        }

        function updateCart() {
            // Update Count
            cartCountSpan.textContent = `всего ${selectedSeats.length}`;

            // Update List
            cartItemsContainer.innerHTML = '';

            if (selectedSeats.length === 0) {
                cartItemsContainer.appendChild(emptyMsg);
                emptyMsg.style.display = 'block';
                totalPriceDiv.style.display = 'none';
            } else {
                emptyMsg.style.display = 'none';
                totalPriceDiv.style.display = 'block';

                selectedSeats.forEach(item => {
                    const itemDiv = document.createElement('div');
                    itemDiv.className = 'cart-item';

                    const label = item.seat === 'L' || item.seat === 'R'
                        ? `Ряд ${item.row}, Место (боковое)`
                        : `Ряд ${item.row}, Место ${item.seat}`;

                    itemDiv.innerHTML = `
                    <span>${label}</span>
                    <span>${item.price} BYN</span>
                `;
                    cartItemsContainer.appendChild(itemDiv);
                });

                // Update Total Price
                const total = selectedSeats.reduce((sum, item) => sum + item.price, 0);
                totalPriceDiv.textContent = `Итого: ${total} BYN`;
            }
        }
