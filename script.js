// Application State
let appState = {
    currentUser: null,
    users: [],
    bookings: [],
    engineers: [],
    invoices: [],
    currentService: null,
    bookingIdCounter: 1000,
    invoiceIdCounter: 5000
};

// Services Configuration
const services = [
    {
        id: 1,
        name: "Laptop Repair",
        description: "Professional laptop repair services including hardware and software issues",
        icon: "fa-laptop",
        basePrice: 300,
        additionalPrice: 150,
        category: "repair"
    },
    {
        id: 2,
        name: "Desktop Support",
        description: "Complete desktop computer setup, maintenance and troubleshooting",
        icon: "fa-desktop",
        basePrice: 300,
        additionalPrice: 100,
        category: "support"
    },
    {
        id: 3,
        name: "Network Setup",
        description: "Home and office network installation and configuration",
        icon: "fa-network-wired",
        basePrice: 300,
        additionalPrice: 200,
        category: "network"
    },
    {
        id: 4,
        name: "Printer Setup",
        description: "Printer installation, configuration and troubleshooting",
        icon: "fa-print",
        basePrice: 300,
        additionalPrice: 80,
        category: "setup"
    },
    {
        id: 5,
        name: "Software Installation",
        description: "Professional software installation and configuration",
        icon: "fa-compact-disc",
        basePrice: 300,
        additionalPrice: 120,
        category: "software"
    },
    {
        id: 6,
        name: "Data Recovery",
        description: "Professional data recovery services from damaged devices",
        icon: "fa-hdd",
        basePrice: 300,
        additionalPrice: 250,
        category: "recovery"
    },
    {
        id: 7,
        name: "Virus Removal",
        description: "Complete virus and malware removal and protection setup",
        icon: "fa-shield-alt",
        basePrice: 300,
        additionalPrice: 100,
        category: "security"
    },
    {
        id: 8,
        name: "Backup Solutions",
        description: "Setup automated backup systems and data protection",
        icon: "fa-database",
        basePrice: 300,
        additionalPrice: 150,
        category: "backup"
    }
];

// Engineers Configuration
const engineersData = [
    {
        id: 1,
        name: "Ravi Dubey",
        specialization: "Hardware Specialist",
        rating: 4.8,
        status: "available",
        experience: "5 years",
        completedJobs: 234
    },
    {
        id: 2,
        name: "Anurag Singh",
        specialization: "Network Engineer",
        rating: 4.9,
        status: "available",
        experience: "7 years",
        completedJobs: 312
    },
    {
        id: 3,
        name: "Juhi Maurya",
        specialization: "Software Expert",
        rating: 4.7,
        status: "busy",
        experience: "4 years",
        completedJobs: 189
    },
    {
        id: 4,
        name: "Ashindra Dwivedi",
        specialization: "Security Specialist",
        rating: 4.9,
        status: "available",
        experience: "6 years",
        completedJobs: 267
    }
];

// Initialize Application
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

function initializeApp() {
    console.log('Initializing app...');
    
    // Load data from localStorage
    loadFromLocalStorage();
    console.log('Loaded state:', { 
        currentUser: appState.currentUser, 
        usersCount: appState.users.length,
        engineersCount: appState.engineers.length 
    });
    
    // Get DOM elements
    const authSection = document.getElementById('authSection');
    const dashboardSection = document.getElementById('dashboardSection');
    
    // Check if user is logged in
    if (!appState.currentUser) {
        console.log('No current user, showing auth section');
        if (authSection) authSection.style.display = 'flex';
        if (dashboardSection) dashboardSection.style.display = 'none';
        
        // Show login form by default
        showLoginForm();
        return;
    }
    
    console.log('User logged in:', appState.currentUser.name);
    
    // Show dashboard
    if (authSection) authSection.style.display = 'none';
    if (dashboardSection) dashboardSection.style.display = 'block';
    
    // Initialize engineers
    if (appState.engineers.length === 0) {
        appState.engineers = engineersData;
        console.log('Initialized engineers');
    }
    
    // Update user name in header
    const currentUserNameEl = document.getElementById('currentUserName');
    if (appState.currentUser && currentUserNameEl) {
        currentUserNameEl.textContent = appState.currentUser.name;
    }
    
    // Render initial data
    renderServices();
    renderEngineers();
    updateDashboard();
    renderBookings();
    renderBilling();
    
    // Set minimum date for booking
    const today = new Date().toISOString().split('T')[0];
    const modalDate = document.getElementById('modalDate');
    if (modalDate) {
        modalDate.setAttribute('min', today);
    }
    
    console.log('App initialization complete');
}

// Authentication Functions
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
    
    try {
        const email = document.getElementById('loginEmail').value;
        const password = document.getElementById('loginPassword').value;
        
        console.log('Login attempt:', { email, users: appState.users.length });
        
        const user = appState.users.find(u => u.email === email && u.password === password);
        
        if (user) {
            appState.currentUser = user;
            saveToLocalStorage();
            console.log('Login successful:', user);
            showNotification('Login successful! Redirecting...', 'success');
            
            setTimeout(() => {
                location.reload();
            }, 1000);
        } else {
            console.log('Login failed - user not found');
            showNotification('Invalid email or password', 'danger');
        }
    } catch (error) {
        console.error('Login error:', error);
        showNotification('Login failed. Please try again.', 'danger');
    }
}

function register(event) {
    event.preventDefault();
    
    try {
        const name = document.getElementById('registerName').value;
        const email = document.getElementById('registerEmail').value;
        const phone = document.getElementById('registerPhone').value;
        const password = document.getElementById('registerPassword').value;
        const confirmPassword = document.getElementById('registerConfirmPassword').value;
        
        console.log('Registration attempt:', { name, email, phone });
        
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
        
        console.log('Registration successful:', newUser);
        showNotification('Registration successful! Redirecting...', 'success');
        
        setTimeout(() => {
            location.reload();
        }, 1500);
        
    } catch (error) {
        console.error('Registration error:', error);
        showNotification('Registration failed. Please try again.', 'danger');
    }
}

// Local Storage Functions
function saveToLocalStorage() {
    localStorage.setItem('eucAppState', JSON.stringify(appState));
}

function loadFromLocalStorage() {
    const stored = localStorage.getItem('eucAppState');
    if (stored) {
        appState = JSON.parse(stored);
    }
}

// Tab Navigation
function switchToTab(tabName) {
    const tab = document.getElementById(tabName + '-tab');
    if (tab) {
        const tabTrigger = new bootstrap.Tab(tab);
        tabTrigger.show();
    }
}

// Service Management
function renderServices() {
    const servicesList = document.getElementById('servicesList');
    if (!servicesList) return;
    
    servicesList.innerHTML = '';
    
    services.forEach(service => {
        const serviceCard = document.createElement('div');
        serviceCard.className = 'col-md-6 col-lg-4 mb-4';
        serviceCard.innerHTML = `
            <div class="service-card fade-in">
                <div class="service-icon">
                    <i class="fas ${service.icon}"></i>
                </div>
                <h5 class="service-title">${service.name}</h5>
                <p class="service-description">${service.description}</p>
                <div class="service-price">
                    $${service.basePrice + service.additionalPrice}
                    <div class="base-price">Base: $${service.basePrice} + Additional: $${service.additionalPrice}</div>
                </div>
                <button class="btn btn-primary w-100" onclick="openBookingModal(${service.id})">
                    <i class="fas fa-calendar-plus"></i> Book Now
                </button>
            </div>
        `;
        servicesList.appendChild(serviceCard);
    });
}

// Booking Management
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
        id: appState.bookingIdCounter++,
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
    
    // Create invoice
    const invoice = {
        id: appState.invoiceIdCounter++,
        bookingId: booking.id,
        serviceName: service.name,
        date: new Date().toISOString().split('T')[0],
        amount: totalPrice,
        status: 'pending',
        dueDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0]
    };
    
    appState.invoices.push(invoice);
    
    saveToLocalStorage();
    updateDashboard();
    renderBookings();
    renderBilling();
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
    
    bookingsTable.innerHTML = '';
    
    // Fiter bookings for current user
    const useBookings = appState.bookings.fiter(booking => 
        booking.userId === ppState.currentUser.id
    );
    
    if userBookings.length === 0) {
        bookingsTable.innerHTML = '<tr><td colspan="7" class="text-center text-muted">No bookings found</td></tr>';
        return;
    }
    
    userBookings.forEach(booking => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>#${booking.id}</td>
            <td>${booking.serviceName}</td>
            <td>${new Date(booking.date).toLocaleDateString()}</td>
            <td><span class="badge bg-${getStatusColor(booking.status)}">${booking.status}</span></td>
            <td>${booking.engineerName}</td>
            <td>$${booking.cost}</td>
            <td>
                <button class="btn btn-sm btn-outline-primary" onclick="viewBookingDetails(${booking.id})">
                    <i class="fas fa-eye"></i>
                </button>
                ${booking.status === 'pending' ? `
                    <button class="btn btn-sm btn-outline-danger" onclick="cancelBooking(${booking.id})">
                        <i class="fas fa-times"></i>
                    </button>
                ` : ''}
            </td>
        `;
        bookingsTable.appendChild(row);
    });
}

function viewBookingDetails(bookingId) {
    const booking = appState.bookings.find(b => b.id === bookingId);
    if (!booking) return;
    
    const details = `
        Booking ID: #${booking.id}
        Service: ${booking.serviceName}
        Description: ${booking.description || 'N/A'}
        Date: ${new Date(booking.date).toLocaleDateString()}
        Time: ${booking.time}
        Address: ${booking.address || 'N/A'}
        Contact: ${booking.contact || 'N/A'}
        Engineer: ${booking.engineerName}
        Status: ${booking.status}
        Cost: $${booking.cost}
    `;
    
    showNotification(details, 'info');
}

function cancelBooking(bookingId) {
    if (confirm('Are you sure you want to cancel this booking?')) {
        const bookingIndex = appState.bookings.findIndex(b => b.id === bookingId);
        if (bookingIndex === -1) return;
        
        const booking = appState.bookings[bookingIndex];
        
        // Update engineer status
        const engineerIndex = appState.engineers.findIndex(e => e.id === booking.engineerId);
        if (engineerIndex !== -1) {
            appState.engineers[engineerIndex].status = 'available';
        }
        
        // Update booking status
        appState.bookings[bookingIndex].status = 'cancelled';
        
        // Update invoice
        const invoiceIndex = appState.invoices.findIndex(inv => inv.bookingId === bookingId);
        if (invoiceIndex !== -1) {
            appState.invoices[invoiceIndex].status = 'cancelled';
        }
        
        saveToLocalStorage();
        renderBookings();
        renderBilling();
        renderEngineers();
        updateDashboard();
        
        showNotification('Booking cancelled successfully', 'warning');
    }
}

// Engineer Management
function renderEngineers() {
    const engineersList = document.getElementById('engineersList');
    if (!engineersList) return;
    
    engineersList.innerHTML = '';
    
    appState.engineers.forEach(engineer => {
        const engineerCard = document.createElement('div');
        engineerCard.className = 'col-md-6 col-lg-4 mb-4';
        engineerCard.innerHTML = `
            <div class="engineer-card fade-in">
                <div class="engineer-avatar">
                    <i class="fas fa-user"></i>
                </div>
                <h5 class="engineer-name">${engineer.name}</h5>
                <p class="engineer-specialization">${engineer.specialization}</p>
                <div class="engineer-rating">
                    <i class="fas fa-star"></i>
                    <i class="fas fa-star"></i>
                    <i class="fas fa-star"></i>
                    <i class="fas fa-star"></i>
                    <i class="fas fa-star-half-alt"></i>
                    ${engineer.rating}
                </div>
                <p class="text-muted small">
                    <i class="fas fa-briefcase"></i> ${engineer.experience}<br>
                    <i class="fas fa-check-circle"></i> ${engineer.completedJobs} jobs completed
                </p>
                <span class="engineer-status ${engineer.status}">
                    ${engineer.status === 'available' ? 'Available' : 'Busy'}
                </span>
            </div>
        `;
        engineersList.appendChild(engineerCard);
    });
}

// Billing Management
function renderBilling() {
    const billingTable = document.getElementById('billingTable');
    if (!billingTable) return;
    
    billingTable.innerHTML = '';
    
    // Filter invoices for current user
    const userInvoices = appState.invoices.filter(invoice => {
        const booking = appState.bookings.find(b => b.id === invoice.bookingId);
        return booking && booking.userId === appState.currentUser.id;
    });
    
    if (userInvoices.length === 0) {
        billingTable.innerHTML = '<tr><td colspan="7" class="text-center text-muted">No billing records found</td></tr>';
        return;
    }
    
    userInvoices.forEach(invoice => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>#${invoice.id}</td>
            <td>#${invoice.bookingId}</td>
            <td>${invoice.serviceName}</td>
            <td>${new Date(invoice.date).toLocaleDateString()}</td>
            <td>$${invoice.amount}</td>
            <td><span class="badge bg-${getInvoiceStatusColor(invoice.status)}">${invoice.status}</span></td>
            <td>
                <button class="btn btn-sm btn-outline-primary" onclick="viewInvoice(${invoice.id})">
                    <i class="fas fa-file-invoice"></i>
                </button>
                ${invoice.status === 'pending' ? `
                    <button class="btn btn-sm btn-outline-success" onclick="payInvoice(${invoice.id})">
                        <i class="fas fa-credit-card"></i>
                    </button>
                ` : ''}
            </td>
        `;
        billingTable.appendChild(row);
    });
}

function viewInvoice(invoiceId) {
    const invoice = appState.invoices.find(inv => inv.id === invoiceId);
    if (!invoice) return;
    
    const details = `
        Invoice ID: #${invoice.id}
        Booking ID: #${invoice.bookingId}
        Service: ${invoice.serviceName}
        Date: ${new Date(invoice.date).toLocaleDateString()}
        Due Date: ${new Date(invoice.dueDate).toLocaleDateString()}
        Amount: $${invoice.amount}
        Status: ${invoice.status}
    `;
    
    showNotification(details, 'info');
}

function payInvoice(invoiceId) {
    if (confirm('Confirm payment for this invoice?')) {
        const invoiceIndex = appState.invoices.findIndex(inv => inv.id === invoiceId);
        if (invoiceIndex === -1) return;
        
        appState.invoices[invoiceIndex].status = 'paid';
        
        // Update booking status
        const booking = appState.bookings.find(b => b.id === appState.invoices[invoiceIndex].bookingId);
        if (booking && booking.status === 'pending') {
            booking.status = 'confirmed';
        }
        
        saveToLocalStorage();
        renderBilling();
        renderBookings();
        updateDashboard();
        
        showNotification('Payment processed successfully', 'success');
    }
}

// Dashboard Update
function updateDashboard() {
    // Filter bookings for current user
    const userBookings = appState.bookings.filter(booking => 
        booking.userId === appState.currentUser.id
    );
    
    const totalBookings = userBookings.length;
    const completedBookings = userBookings.filter(b => b.status === 'completed').length;
    const pendingBookings = userBookings.filter(b => b.status === 'pending' || b.status === 'confirmed').length;
    
    // Calculate total spent for current user
    const userInvoices = appState.invoices.filter(invoice => {
        const booking = appState.bookings.find(b => b.id === invoice.bookingId);
        return booking && booking.userId === appState.currentUser.id && invoice.status === 'paid';
    });
    const totalSpent = userInvoices.reduce((sum, inv) => sum + inv.amount, 0);
    
    const totalBookingsEl = document.getElementById('totalBookings');
    const completedBookingsEl = document.getElementById('completedBookings');
    const pendingBookingsEl = document.getElementById('pendingBookings');
    const totalSpentEl = document.getElementById('totalSpent');
    
    if (totalBookingsEl) totalBookingsEl.textContent = totalBookings;
    if (completedBookingsEl) completedBookingsEl.textContent = completedBookings;
    if (pendingBookingsEl) pendingBookingsEl.textContent = pendingBookings;
    if (totalSpentEl) totalSpentEl.textContent = `$${totalSpent}`;
    
    // Update recent bookings for current user
    const recentBookingsList = document.getElementById('recentBookingsList');
    if (!recentBookingsList) return;
    
    const recentBookings = userBookings
        .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
        .slice(0, 5);
    
    if (recentBookings.length === 0) {
        recentBookingsList.innerHTML = '<p class="text-muted">No recent bookings</p>';
    } else {
        recentBookingsList.innerHTML = recentBookings.map(booking => `
            <div class="d-flex justify-content-between align-items-center mb-2 p-2 border-bottom">
                <div>
                    <strong>#${booking.id}</strong> - ${booking.serviceName}
                    <br><small class="text-muted">${new Date(booking.date).toLocaleDateString()}</small>
                </div>
                <span class="badge bg-${getStatusColor(booking.status)}">${booking.status}</span>
            </div>
        `).join('');
    }
}

// Utility Functions
function getStatusColor(status) {
    switch(status) {
        case 'completed': return 'success';
        case 'confirmed': return 'info';
        case 'pending': return 'warning';
        case 'cancelled': return 'danger';
        default: return 'secondary';
    }
}

function getInvoiceStatusColor(status) {
    switch(status) {
        case 'paid': return 'success';
        case 'pending': return 'warning';
        case 'cancelled': return 'danger';
        default: return 'secondary';
    }
}

function showNotification(message, type = 'info') {
    // Create a simple notification that doesn't rely on Bootstrap
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        z-index: 10000;
        min-width: 300px;
        padding: 15px;
        background: ${type === 'success' ? '#27ae60' : type === 'danger' ? '#e74c3c' : type === 'warning' ? '#f39c12' : '#3498db'};
        color: white;
        border-radius: 5px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.15);
        font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
        animation: slideIn 0.3s ease-out;
    `;
    notification.innerHTML = `
        ${message}
        <button onclick="this.parentElement.remove()" style="
            background: none;
            border: none;
            color: white;
            float: right;
            font-size: 16px;
            cursor: pointer;
            margin-left: 10px;
        ">×</button>
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        if (notification.parentElement) {
            notification.remove();
        }
    }, 5000);
}

function logout() {
    if (confirm('Are you sure you want to logout?')) {
        appState.currentUser = null;
        saveToLocalStorage();
        location.reload();
    }
}
