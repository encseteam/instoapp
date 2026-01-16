# End User Computing Services Dashboard

A comprehensive, interactive web application for managing end-user computing services with booking, engineer assignment, and billing functionality.

## Features

### 🎯 Core Functionality
- **Service Booking**: Customers can browse and book various IT services
- **Engineer Assignment**: Automatic assignment of available engineers to bookings
- **Billing System**: Integrated invoicing and payment tracking
- **Real-time Updates**: Simulated real-time status updates for bookings

### 📊 Dashboard Components
- **Overview Dashboard**: Statistics and recent bookings
- **Service Catalog**: 8 different IT services with transparent pricing
- **Booking Management**: View, track, and manage service bookings
- **Engineer Directory**: Available engineers with specializations and ratings
- **Billing History**: Complete invoice and payment tracking

### 💰 Pricing Structure
- **Base Charge**: $300 for all services
- **Additional Charges**: Varies by service type ($80-$250)
- **Total Price**: Base + Additional charges

### 🛠 Available Services
1. **Laptop Repair** - $450 total
2. **Desktop Support** - $400 total
3. **Network Setup** - $500 total
4. **Printer Setup** - $380 total
5. **Software Installation** - $420 total
6. **Data Recovery** - $550 total
7. **Virus Removal** - $400 total
8. **Backup Solutions** - $450 total

### 👥 Engineer Team
- 6 skilled engineers with different specializations
- Real-time availability status
- Performance ratings and experience levels
- Automatic assignment based on availability

## Technology Stack

### Frontend
- **HTML5**: Semantic markup and structure
- **CSS3**: Modern styling with animations and transitions
- **JavaScript (ES6+)**: Interactive functionality and state management
- **Bootstrap 5**: Responsive UI framework
- **Font Awesome**: Icon library

### Features
- **Responsive Design**: Works on desktop, tablet, and mobile
- **Local Storage**: Persistent data storage
- **Real-time Simulation**: Automatic status updates
- **Modern UI/UX**: Clean, professional interface

## Getting Started

### Prerequisites
- Modern web browser (Chrome, Firefox, Safari, Edge)
- Local web server (optional, for development)

### Installation
1. Clone or download the project files
2. Open `index.html` in your web browser
3. Start using the application immediately

### Running with Local Server
For development purposes, you can use a local web server:

```bash
# Using Python 3
python -m http.server 8000

# Using Node.js
npx serve -s . -l 8000

# Using PHP
php -S localhost:8000
```

Then open `http://localhost:8000` in your browser.

## Usage Guide

### For Customers
1. **Browse Services**: View available services with pricing
2. **Book Service**: Click "Book Now" and fill in the booking form
3. **Track Bookings**: Monitor booking status in the "My Bookings" tab
4. **View Engineers**: See available engineers and their specializations
5. **Manage Billing**: View invoices and make payments

### Booking Process
1. Select a service from the catalog
2. Fill in booking details (date, time, address, contact)
3. Confirm booking - engineer is automatically assigned
4. Track progress through the booking status
5. Receive invoice and make payment

### Status Flow
- **Pending** → **Confirmed** (after payment) → **Completed** (after service)
- **Cancelled** (if cancelled by customer)

## Data Management

### Local Storage
All application data is stored in browser's local storage:
- Bookings and their details
- Engineer assignments and availability
- Invoice and billing information
- Application state

### Data Persistence
- Data persists across browser sessions
- Clear local storage to reset the application
- Export functionality can be added for data backup

## Customization

### Adding New Services
Edit the `services` array in `script.js`:

```javascript
{
    id: 9,
    name: "New Service",
    description: "Service description",
    icon: "fa-icon-name",
    basePrice: 300,
    additionalPrice: 100,
    category: "category-name"
}
```

### Adding Engineers
Edit the `engineersData` array in `script.js`:

```javascript
{
    id: 7,
    name: "Engineer Name",
    specialization: "Specialization",
    rating: 4.8,
    status: "available",
    experience: "5 years",
    completedJobs: 200
}
```

### Customizing Styling
- Modify `styles.css` for visual changes
- Bootstrap classes can be customized
- Color scheme defined in CSS variables

## Browser Compatibility

- **Chrome**: Full support
- **Firefox**: Full support
- **Safari**: Full support
- **Edge**: Full support
- **Mobile Browsers**: Responsive design supported

## Security Considerations

- Client-side data storage (not for sensitive information)
- No server-side processing
- Suitable for demonstration and prototyping
- For production, implement proper backend and database

## Future Enhancements

### Planned Features
- User authentication system
- Real-time notifications
- Email/SMS alerts
- Payment gateway integration
- Advanced reporting
- Mobile app version
- Admin dashboard
- Service scheduling calendar
- Customer reviews and ratings

### Technical Improvements
- Backend API integration
- Database implementation
- Enhanced security
- Performance optimization
- Testing suite
- CI/CD pipeline

## Support

For issues, questions, or feature requests:
1. Check the browser console for errors
2. Ensure all files are in the same directory
3. Test in different browsers if needed
4. Clear browser cache and local storage if experiencing issues

## License

This project is open source and available under the MIT License.

---

**Note**: This is a demonstration application showcasing frontend development capabilities. For production use, implement proper backend services, security measures, and data validation.
