$(document).ready(function () {
    // 1. Initialize AOS Scroll Animations
    AOS.init({
        once: true,
        offset: 60,
        duration: 750
    });

    // Hide Preloader smoothly
    setTimeout(function () {
        $('#preloader').fadeOut(400);
    }, 350);

    // 2. Apartments Database (Prices vary dynamically based on room count & district)
    const apartmentsData = [
        {
            id: 1,
            title: "Zamonaviy 2 Xonali Yevro Kvartira",
            rooms: 2,
            price: 450,
            area: "64 m²",
            floor: "4 / 9 qavat",
            address: "Toshkent sh., Chilonzor tumani, 7-mavze, Novza metrosi yaqinida",
            image: "images/2-xonali-yevro.jpg",
            roomsBreakdown: ["Keng mehmonxona", "Yotoqxona", "Oshxona studiya", "Zamonaviy sanuzel", "Balkon"],
            description: "Tabiiy yorug‘likka boy, yangi yevro remontdan chiqqan 2 xonali shinam kvartira. Barcha mebel va maishiy texnikalar bilan jihozlangan."
        },
        {
            id: 2,
            title: "Keng 3 Xonali Premium Yevro Kvartira",
            rooms: 3,
            price: 680,
            area: "92 m²",
            floor: "6 / 12 qavat",
            address: "Toshkent sh., Yunusobod tumani, 4-mavze, Mega Planet ro‘parasida",
            image: "images/3-xonali-yevro.jpg",
            roomsBreakdown: ["Katta zal", "Asosiy yotoqxona", "Bolalar/Ish xonasi", "Oshxona", "Vanna va dush"],
            description: "Oila uchun ideal 3 xonali yevro remontli xonadon. Rasmda barcha xonalarning joylashuvi va tabiiy dizayni to‘liq ko‘rsatilgan."
        },
        {
            id: 3,
            title: "Shinam 2 Xonali Yevro Studiya",
            rooms: 2,
            price: 510,
            area: "68 m²",
            floor: "5 / 9 qavat",
            address: "Toshkent sh., Mirzo Ulug‘bek tumani, Buyuk Ipak Yo‘li ko‘chasi, 42",
            image: "images/2-xonali-yevro.jpg",
            roomsBreakdown: ["Mehmonxona", "Yotoqxona", "Oshxona", "Dush kabinali sanuzel"],
            description: "Metroga 3 daqiqalik masofada joylashgan, issiq pol va zamonaviy yoritish tizimiga ega 2 xonali kvartira."
        },
        {
            id: 4,
            title: "Lyuks 3 Xonali Oilaviy Kvartira",
            rooms: 3,
            price: 750,
            area: "105 m²",
            floor: "3 / 10 qavat",
            address: "Toshkent sh., Mirobod tumani, Nukus ko‘chasi, Oybek metrosi",
            image: "images/3-xonali-yevro.jpg",
            roomsBreakdown: ["Panoramali zal", "2 ta alohida yotoqxona", "Keng oshxona", "2 ta sanuzel"],
            description: "Shahar markazida joylashgan, yuqori sifatli tabiiy materiallardan yevro remont qilingan keng 3 xonali kvartira."
        },
        {
            id: 5,
            title: "Qulay 2 Xonali Yevro Xonadon",
            rooms: 2,
            price: 470,
            area: "62 m²",
            floor: "2 / 7 qavat",
            address: "Toshkent sh., Shayxontohur tumani, Labzak dahasi, 18-uy",
            image: "images/2-xonali-yevro.jpg",
            roomsBreakdown: ["Zal", "Yotoqxona", "Oshxona", "Sanuzel", "Ochiq balkon"],
            description: "Tinch va yashil hududda joylashgan, barcha xonalari alohida va yorug‘ 2 xonali kvartira."
        },
        {
            id: 6,
            title: "Zamonaviy 3 Xonali Yevro Kvartira",
            rooms: 3,
            price: 650,
            area: "88 m²",
            floor: "7 / 9 qavat",
            address: "Toshkent sh., Yakkasaroy tumani, Shota Rustaveli ko‘chasi, 55",
            image: "images/3-xonali-yevro.jpg",
            roomsBreakdown: ["Mehmonxona", "2 ta yotoqxona", "Oshxona", "Vannaxona"],
            description: "Rivojlangan infratuzilmaga ega hududda joylashgan, oilaviy yashash uchun barcha sharoitlari tayyor 3 xonali uy."
        }
    ];

    // 3. Populate Select Dropdown in Application Form
    function populateApartmentSelect(list) {
        const $select = $('#selectedApartment');
        $select.find('option:not(:first)').remove();
        list.forEach(apt => {
            $select.append(
                `<option value="${apt.id}">${apt.rooms} xonali — $${apt.price}/oy (${apt.address})</option>`
            );
        });
    }
    populateApartmentSelect(apartmentsData);

    // 4. Render Apartments Grid
    function renderApartments(list) {
        const $grid = $('#apartmentsGrid');
        $grid.empty();

        if (list.length === 0) {
            $('#noResults').fadeIn(250);
            $('#resultsCount').text('0 ta kvartira topildi');
            return;
        }

        $('#noResults').hide();
        $('#resultsCount').text(`Jami ${list.length} ta yevro remontli kvartira topildi`);

        list.forEach((apt, index) => {
            const roomChips = apt.roomsBreakdown
                .map(r => `<span class="room-chip">${r}</span>`)
                .join('');

            const cardHtml = `
                <div class="apt-card" data-aos="fade-up" data-aos-delay="${(index % 3) * 100}">
                    <div class="apt-image-wrap view-details-trigger" data-id="${apt.id}">
                        <img src="${apt.image}" alt="${apt.title} - ${apt.rooms} xonali yevro remont">
                        <span class="room-badge rooms-${apt.rooms}">${apt.rooms} Xonali</span>
                        <span class="euro-tag"><i class="fa-solid fa-star"></i> Yevro Remont</span>
                        <span class="zoom-hint"><i class="fa-solid fa-expand"></i> Xonalarni ko‘rish</span>
                    </div>
                    <div class="apt-body">
                        <div class="apt-price-row">
                            <div class="apt-price">$${apt.price} <span>/ oyiga</span></div>
                            <span class="apt-area"><i class="fa-solid fa-vector-square"></i> ${apt.area}</span>
                        </div>
                        <h3 class="apt-title">${apt.title}</h3>
                        <p class="apt-address">
                            <i class="fa-solid fa-location-dot"></i>
                            <span>${apt.address}</span>
                        </p>
                        <div class="apt-rooms-list">
                            ${roomChips}
                        </div>
                        <div class="apt-actions">
                            <button type="button" class="btn btn-outline view-details-trigger" data-id="${apt.id}">
                                <i class="fa-solid fa-eye"></i> Batafsil
                            </button>
                            <button type="button" class="btn btn-primary book-now-trigger" data-id="${apt.id}">
                                <i class="fa-solid fa-check"></i> Ariza berish
                            </button>
                        </div>
                    </div>
                </div>
            `;
            $grid.append(cardHtml);
        });
    }

    // Initial Render
    renderApartments(apartmentsData);

    // 5. Filtering & Search Logic
    function filterAndSortApartments() {
        const query = $('#searchAddress').val().toLowerCase().trim();
        const roomFilter = $('#filterRooms').val();
        const sortOption = $('#sortPrice').val();

        // Sync tab active state
        $('.tab-btn').removeClass('active');
        $(`.tab-btn[data-room="${roomFilter}"]`).addClass('active');

        let filtered = apartmentsData.filter(apt => {
            const matchesAddress =
                apt.address.toLowerCase().includes(query) ||
                apt.title.toLowerCase().includes(query) ||
                apt.roomsBreakdown.some(r => r.toLowerCase().includes(query));

            const matchesRooms = roomFilter === 'all' || apt.rooms === parseInt(roomFilter, 10);
            return matchesAddress && matchesRooms;
        });

        if (sortOption === 'asc') {
            filtered.sort((a, b) => a.price - b.price);
        } else if (sortOption === 'desc') {
            filtered.sort((a, b) => b.price - a.price);
        }

        // Toggle Reset Button
        if (query !== '' || roomFilter !== 'all' || sortOption !== 'default') {
            $('#resetFiltersBtn').fadeIn(200);
        } else {
            $('#resetFiltersBtn').fadeOut(200);
        }

        renderApartments(filtered);
    }

    // Live Search & Filter Events
    $('#searchAddress').on('input', filterAndSortApartments);
    $('#filterRooms, #sortPrice').on('change', filterAndSortApartments);

    $('#searchBtn').on('click', function () {
        filterAndSortApartments();
        $('html, body').animate({
            scrollTop: $('#apartments').offset().top - 80
        }, 500);
    });

    // Tab buttons click
    $('.tab-btn').on('click', function () {
        const selectedRoom = $(this).data('room').toString();
        $('#filterRooms').val(selectedRoom);
        filterAndSortApartments();
    });

    // Reset Filters
    $('#resetFiltersBtn, #clearSearchEmptyBtn').on('click', function () {
        $('#searchAddress').val('');
        $('#filterRooms').val('all');
        $('#sortPrice').val('default');
        filterAndSortApartments();
    });

    // 6. Modal View for Full Floorplan Inspection
    $(document).on('click', '.view-details-trigger', function () {
        const aptId = parseInt($(this).data('id'), 10);
        const apt = apartmentsData.find(item => item.id === aptId);
        if (!apt) return;

        const roomsTags = apt.roomsBreakdown
            .map(r => `<span class="room-chip"><i class="fa-solid fa-check"></i> ${r}</span>`)
            .join('');

        const modalHtml = `
            <img src="${apt.image}" alt="${apt.title}" class="modal-img">
            <div class="modal-header-info">
                <div>
                    <span class="badge-pill" style="margin-bottom:6px;">${apt.rooms} Xonali • Yevro Remont</span>
                    <h2>${apt.title}</h2>
                </div>
                <div class="apt-price">$${apt.price} <span>/ oyiga</span></div>
            </div>
            <p class="apt-address"><i class="fa-solid fa-location-dot"></i> <strong>Manzil:</strong> ${apt.address}</p>
            <p style="margin-bottom:14px; color:#475569;">${apt.description}</p>
            <div style="margin-bottom:18px;">
                <strong>Rasmda ko‘rinib turgan xonalar:</strong>
                <div class="apt-rooms-list" style="margin-top:8px;">${roomsTags}</div>
            </div>
            <div style="display:flex; gap:12px; flex-wrap:wrap;">
                <button type="button" class="btn btn-primary book-from-modal" data-id="${apt.id}">
                    <i class="fa-solid fa-file-signature"></i> Ushbu kvartiraga ariza qoldirish
                </button>
            </div>
        `;

        $('#modalContent').html(modalHtml);
        $('#apartmentModal').fadeIn(250).css('display', 'flex');
    });

    $('#closeModalBtn, #apartmentModal').on('click', function (e) {
        if (e.target === this || $(e.target).closest('#closeModalBtn').length) {
            $('#apartmentModal').fadeOut(200);
        }
    });

    // 7. Direct Booking Button -> Scrolls to Form & Preselects Apartment
    $(document).on('click', '.book-now-trigger, .book-from-modal', function () {
        const aptId = $(this).data('id');
        $('#apartmentModal').fadeOut(200);
        $('#selectedApartment').val(aptId);
        $('#formSuccessMessage').hide();
        $('#rentalApplicationForm').show();

        $('html, body').animate({
            scrollTop: $('#application').offset().top - 80
        }, 600);
        $('#applicantName').focus();
    });

    // 8. Dynamic Price Calculator
    let calcBasePrice = 450;
    let calcRooms = 2;

    function updateCalculator() {
        const months = parseInt($('#rentalMonths').val(), 10);
        $('#monthsDisplay').text(`${months} oy`);
        $('#totalMonthsText').text(months);

        let monthly = calcBasePrice;
        if (months >= 6) {
            monthly = Math.round(calcBasePrice * 0.9); // 10% discount
        }
        const total = monthly * months;

        $('#monthlyPriceResult').text(`$${monthly}${months >= 6 ? ' (10% chegirma)' : ''}`);
        $('#totalPriceResult').text(`$${total.toLocaleString()}`);
    }

    $('.room-option').on('click', function () {
        $('.room-option').removeClass('active');
        $(this).addClass('active');
        calcRooms = parseInt($(this).data('rooms'), 10);
        calcBasePrice = parseInt($(this).data('price'), 10);
        updateCalculator();
    });

    $('#rentalMonths').on('input', updateCalculator);

    $('#applyFromCalcBtn').on('click', function () {
        const matchingApt = apartmentsData.find(a => a.rooms === calcRooms);
        if (matchingApt) {
            $('#selectedApartment').val(matchingApt.id);
        }
        const months = $('#rentalMonths').val();
        $('#applicantNote').val(`${calcRooms} xonali kvartirani ${months} oy muddatga ijaraga olmoqchiman.`);

        $('html, body').animate({
            scrollTop: $('#application').offset().top - 80
        }, 600);
        $('#applicantName').focus();
    });

    // 9. Application Form Submission
    // Set default move-in date to tomorrow
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    $('#moveInDate').val(tomorrow.toISOString().split('T')[0]);

    $('#rentalApplicationForm').on('submit', function (e) {
        e.preventDefault();

        const name = $('#applicantName').val().trim();
        const phone = $('#applicantPhone').val().trim();
        const date = $('#moveInDate').val();
        const aptText = $('#selectedApartment option:selected').text();

        $('#successDetails').html(
            `Hurmatli <strong>${name}</strong>, sizning <strong>${aptText}</strong> bo‘yicha (${date} sanasidan) arizangiz qabul qilindi. Tez orada <strong>${phone}</strong> raqamiga qo‘ng‘iroq qilamiz.`
        );

        $(this).slideUp(300, function () {
            $('#formSuccessMessage').fadeIn(300);
        });
    });

    $('#newApplicationBtn').on('click', function () {
        $('#rentalApplicationForm')[0].reset();
        $('#moveInDate').val(tomorrow.toISOString().split('T')[0]);
        $('#formSuccessMessage').fadeOut(200, function () {
            $('#rentalApplicationForm').slideDown(300);
        });
    });

    // 10. Animated Counters in Hero
    let countersStarted = false;
    function animateCounters() {
        if (countersStarted) return;
        countersStarted = true;
        $('.counter').each(function () {
            const $this = $(this);
            const target = parseInt($this.data('target'), 10);
            $({ countNum: 0 }).animate(
                { countNum: target },
                {
                    duration: 1600,
                    easing: 'swing',
                    step: function () {
                        $this.text(Math.floor(this.countNum) + '+');
                    },
                    complete: function () {
                        $this.text(target + '+');
                    }
                }
            );
        });
    }
    animateCounters();

    // 11. Sticky Navbar & Mobile Menu Toggle
    $(window).on('scroll', function () {
        if ($(this).scrollTop() > 30) {
            $('#navbar').addClass('scrolled');
        } else {
            $('#navbar').removeClass('scrolled');
        }
    });

    $('#mobileMenuBtn').on('click', function () {
        $('#navLinks').toggleClass('open');
    });

    $('.nav-links a').on('click', function () {
        $('#navLinks').removeClass('open');
    });
});
