// Simple Working Version
let appState = {
    currentUser: null,
    users: [],
    bookings: [],
    engineers: [],
    invoices: []
};

const services = [
    {id: 1, name: "Laptop Repair", description: "Professional laptop repair services", icon: "fa-laptop", basePrice: 300, additionalPrice: 150},
    {id: 2, name: "Desktop Support", description: "Complete desktop computer setup", icon: "fa-desktop", basePrice: 300, additionalPrice: 100},
    {id: 3, name: "Network Setup", description: "Home and office network installation", icon: "fa-network-wired", basePrice: 300, additionalPrice: 200},
    {id: 4, name: "Printer Setup", description: "Printer installation and configuration", icon: "fa-print", basePrice: 300, additionalPrice: 80}
];

const engineersData = [
    {id: 1, name: "Ravi Dubey", specialization: "Hardware Specialist", rating: 4.8, status: "available"},
    {id: 2, name: "Anurag Singh", specialization: "Network Engineer", rating: 4.9, status: "available"},
    {id: 3, name: "Juhi Maurya", specialization: "Software Expert", rating: 4.7, status: "busy"},
    {id: 4, name: "Ashindra Dwivedi", specialization: "Security Specialist", rating: 4.9, status: "available"}
];

document.addEventListener('DOMContentLoaded', function() {
    loadFromLocalStorage();
    
    const authSection = document.getElementById('authSection');
    const dashboardSection = document.getElementById('dashboardSection');
    
    if (!appState.currentUser) {
        if (authSection) authSection.style.display = 'flex';
        if (dashboardSection) dashboardSection.style.display = 'none';
        showLoginForm();
    } else {
        if (authSection) authSection.style.display = 'none';
        if (dashboardSection) dashboardSection.style.display = 'block';
        
        document.getElementById('currentUserName').textContent = appState.currentUser.name;
        
        if (appState.engineers.length === 0) {
            appState.engineers = engineersData;
        }
        
        renderServices();
        renderEngineers();
        updateDashboard();
        renderBookings();
        renderBilling();
    }
});

function showLoginForm() {
    const loginForm = document.getElementById('loginForm');
    const registerForm = document.getElementById('registerForm');
    if (loginForm) loginForm.style.display = 'block';
    if (registerForm) registerForm.style.display = 'none';
}

function showRegisterForm() {
    const loginForm = document.getElementById('loginForm');
    const registerForm = document.getElementById('registerForm');
    if (loginForm) loginForm.style.display = 'none';
    if (registerForm) registerForm.style.display = 'block';
}

function login(event) {
    event.preventDefault();
    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;
    
    const user = appState.users.find(u => u.email === email && u.password === password);
    
    if (user) {
        appState.currentUser = user;
        saveToLocalStorage();
        showNotification('Login successful!', 'success');
        setTimeout(() => location.reload(), 1000);
    } else {
        showNotification('Invalid email or password', 'danger');
    }
}

function register(event) {
    event.preventDefault();
    const name = document.getElementById('registerName').value;
    const email = document.getElementById('registerEmail').value;
    const phone = document.getElementById('registerPhone').value;
    const password = document.getElementById('registerPassword').value;
    const confirmPassword = document.getElementById('registerConfirmPassword').value;
    
    if (password !== confirmPassword) {
        showNotification('Passwords do not match', 'danger');
        return;
    }
    
    if (appState.users.find(u => u.email === email)) {
        showNotification('Email already registered', 'danger');
        return;
    }
    
    const newUser = {
        id: Date.now(),
        name,
        email,
        phone,
        password,
        createdAt: new Date().toISOString()
    };
    
    appState.users.push(newUser);
    appState.currentUser = newUser;
    saveToLocalStorage();
    showNotification('Registration successful!', 'success');
    setTimeout(() => location.reload(), 1500);
}

function renderServices() {
    const servicesList = document.getElementById('servicesList');
    if (!servicesList) return;
    
    servicesList.innerHTML = '';
    
    services.forEach(service => {
        const div = document.createElement('div');
        div.className = 'col-md-6 col-lg-4 mb-4';
        div.innerHTML = '<div class="service-card"><h3>' + service.name + '</h3><p>' + service.description + '</p><p><strong>$' + (service.basePrice + service.additionalPrice) + '</strong></p><button class="btn btn-primary" onclick="openBookingModal(' + service.id + ')">Book Now</button></div>';
        servicesList.appendChild(div);
    });
}

function renderEngineers() {
    const engineersList = document.getElementById('engineersList');
    if (!engineersList) return;
    
    engineersList.innerHTML = '';
    
    appState.engineers.forEach(engineer => {
        const div = document.createElement('div');
        div.className = 'col-md-6 col-lg-4 mb-4';
        div.innerHTML = '<div class="engineer-card"><h4>' + engineer.name + '</h4><p>' + engineer.specialization + '</p><p>Rating: ' + engineer.rating + '</p><p class="' + engineer.status + '">' + engineer.status + '</p></div>';
        engineersList.appendChild(div);
    });
}

function updateDashboard() {
    const userBookings = appState.bookings.filter(booking => booking.userId === appState.currentUser.id);
    const totalBookings = userBookings.length;
    const completedBookings = userBookings.filter(b => b.status === 'completed').length;
    const pendingBookings = userBookings.filter(b => b.status === 'pending').length;
    
    const totalBookingsEl = document.getElementById('totalBookings');
    const completedBookingsEl = document.getElementById('completedBookings');
    const pendingBookingsEl = document.getElementById('pendingBookings');
    
    if (totalBookingsEl) totalBookingsEl.textContent = totalBookings;
    if (completedBookingsEl) completedBookingsEl.textContent = completedBookings;
    if (pendingBookingsEl) pendingBookingsEl.textContent = pendingBookings;
}

function confirmBooking() {
    const form = document.getElementById('bookingForm');
    if (!form || !appState.currentService) return;
    
    if (!form.checkValidity()) {
        form.reportValidity();
        return;
    }
    
    const service = appState.currentService;
    const totalPrice = service.basePrice + service.additionalPrice;
    
    // Find available engineer
    const availableEngineer = appState.engineers.find(e => e.status === 'available');
    const assignedEngineer = availableEngineer || appState.engineers[0];
    
    const booking = {
        id: Date.now(),
        userId: appState.currentUser.id,
        serviceId: service.id,
        serviceName: service.name,
        description: document.getElementById('modalDescription').value,
        date: document.getElementById('modalDate').value,
        time: document.getElementById('modalTime').value,
        address: document.getElementById('modalAddress').value,
        contact: document.getElementById('modalContact').value,
        engineerId: assignedEngineer.id,
        engineerName: assignedEngineer.name,
        status: 'pending',
        cost: totalPrice,
        createdAt: new Date().toISOString()
    };
    
    appState.bookings.push(booking);
    
    // Update engineer status
    if (availableEngineer) {
        const engineerIndex = appState.engineers.findIndex(e => e.id === availableEngineer.id);
        if (engineerIndex !== -1) {
            appState.engineers[engineerIndex].status = 'busy';
        }
    }
    
    saveToLocalStorage();
    updateDashboard();
    renderBookings();
    renderEngineers();
    
    // Close modal
    const modalElement = document.getElementById('bookingModal');
    if (modalElement) {
        const modalInstance = bootstrap.Modal.getInstance(modalElement);
        if (modalInstance) {
            modalInstance.hide();
        }
    }
    
    // Show success message
    showNotification('Service booked successfully! Booking ID: #' + booking.id, 'success');
}

function renderBookings() {
    const bookingsTable = document.getElementById('bookingsTable');
    if (!bookingsTable) return;
    
    const userBookings = appState.bookings.filter(booking => booking.userId === appState.currentUser.id);
    
    if (userBookings.length === 0) {
        bookingsTable.innerHTML = '<tr><td colspan="7" class="text-center">No bookings found</td></tr>';
        return;
    }
    
    bookingsTable.innerHTML = '';
    userBookings.forEach(booking => {
        const row = bookingsTable.insertRow();
        row.innerHTML = '<td>#' + booking.id + '</td><td>' + booking.serviceName + '</td><td>' + new Date(booking.date).toLocaleDateString() + '</td><td>' + booking.status + '</td><td>' + (booking.engineerName || 'N/A') + '</td><td>$' + booking.cost + '</td><td><button class="btn btn-sm btn-primary" onclick="viewBookingDetails(' + booking.id + ')">View</button></td>';
    });
}

function renderBilling() {
    const billingTable = document.getElementById('billingTable');
    if (!billingTable) return;
    
    billingTable.innerHTML = '<tr><td colspan="7" class="text-center">No billing records found</td></tr>';
}

function openBookingModal(serviceId) {
    const service = services.find(s => s.id === serviceId);
    if (!service) return;
    
    appState.currentService = service;
    
    const modalServiceType = document.getElementById('modalServiceType');
    const bookingForm = document.getElementById('bookingForm');
    
    if (modalServiceType) modalServiceType.value = service.name;
    if (bookingForm) bookingForm.reset();
    if (modalServiceType) modalServiceType.value = service.name;
    
    const modal = document.getElementById('bookingModal');
    if (modal) {
        const bootstrapModal = new bootstrap.Modal(modal);
        bootstrapModal.show();
    }
}

function viewBookingDetails(bookingId) {
    const booking = appState.bookings.find(b => b.id === bookingId);
    if (booking) {
        showNotification('Booking: ' + booking.serviceName + ' - Status: ' + booking.status, 'info');
    }
}

function showNotification(message, type) {
    const notification = document.createElement('div');
    notification.style.cssText = 'position: fixed; top: 20px; right: 20px; z-index: 10000; padding: 15px; background: ' + (type === 'success' ? '#27ae60' : type === 'danger' ? '#e74c3c' : '#3498db') + '; color: white; border-radius: 5px;';
    notification.textContent = message;
    document.body.appendChild(notification);
    
    setTimeout(() => {
        if (notification.parentElement) {
            notification.remove();
        }
    }, 3000);
}

function saveToLocalStorage() {
    localStorage.setItem('eucAppState', JSON.stringify(appState));
}

function loadFromLocalStorage() {
    const stored = localStorage.getItem('eucAppState');
    if (stored) {
        appState = JSON.parse(stored);
    }
}

function logout() {
    if (confirm('Are you sure you want to logout?')) {
        appState.currentUser = null;
        saveToLocalStorage();
        location.reload();
    }
}
