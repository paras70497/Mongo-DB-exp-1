# Product CRUD Application

A visually stunning CRUD (Create, Read, Update, Delete) application for managing products using Node.js, Express, MongoDB, and Mongoose.

## Features

- ✨ **Modern UI/UX**: Beautiful, responsive design with smooth animations
- 🔍 **Advanced Search**: Real-time search functionality
- 🏷️ **Category Filtering**: Filter products by category
- 📊 **Multiple Sort Options**: Sort by name, price, date created
- 🎨 **Grid/List Views**: Toggle between different view modes
- 📱 **Fully Responsive**: Works perfectly on all devices
- ⚡ **Real-time Updates**: Live product statistics
- 🔔 **Toast Notifications**: User-friendly feedback messages
- ✅ **Data Validation**: Comprehensive client and server-side validation
- 🎭 **Loading States**: Smooth loading animations

## Tech Stack

- **Backend**: Node.js, Express.js
- **Database**: MongoDB with Mongoose ODM
- **Frontend**: Vanilla JavaScript, HTML5, CSS3
- **Styling**: Modern CSS with gradients, animations, and glassmorphism
- **Icons**: Font Awesome
- **Fonts**: Google Fonts (Inter)

## Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd product-crud-app
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   - Copy `.env.example` to `.env`
   - Update the MongoDB connection string if needed:
   ```
   MONGODB_URI=mongodb://localhost:27017/productdb
   PORT=3000
   NODE_ENV=development
   ```

4. **Start MongoDB**
   Make sure MongoDB is running on your system.

5. **Run the application**
   ```bash
   # Development mode with auto-restart
   npm run dev
   
   # Production mode
   npm start
   ```

6. **Access the application**
   Open your browser and navigate to `http://localhost:3000`

## API Endpoints

### Products

- `GET /api/products` - Get all products with optional filtering and sorting
  - Query parameters:
    - `category`: Filter by category
    - `search`: Search in name and description
    - `sortBy`: Sort field (name, price, createdAt)
    - `order`: Sort order (asc, desc)

- `GET /api/products/:id` - Get a single product by ID

- `POST /api/products` - Create a new product
  - Body: `{ name, price, category, description?, imageUrl?, inStock? }`

- `PUT /api/products/:id` - Update a product by ID
  - Body: `{ name, price, category, description?, imageUrl?, inStock? }`

- `DELETE /api/products/:id` - Delete a product by ID

## Data Model

### Product Schema

```javascript
{
  name: String (required, 2-100 characters),
  price: Number (required, > 0),
  category: String (required, enum),
  description: String (optional, max 500 characters),
  inStock: Boolean (default: true),
  imageUrl: String (optional, valid URL),
  createdAt: Date (auto-generated),
  updatedAt: Date (auto-updated)
}
```

### Available Categories

- Electronics
- Clothing
- Books
- Home & Garden
- Sports
- Beauty
- Food & Beverages
- Other

## Project Structure

```
product-crud-app/
├── models/
│   └── Product.js          # Mongoose product model
├── routes/
│   └── products.js         # Product API routes
├── public/
│   ├── css/
│   │   └── styles.css      # Comprehensive styling
│   ├── js/
│   │   └── app.js          # Frontend JavaScript
│   └── index.html          # Main HTML file
├── server.js               # Express server setup
├── package.json            # Dependencies and scripts
├── .env                    # Environment variables
└── README.md              # Project documentation
```

## Features in Detail

### 🎨 Visual Design
- **Glassmorphism Effects**: Modern glass-like UI elements
- **Gradient Backgrounds**: Beautiful color gradients
- **Smooth Animations**: CSS transitions and keyframe animations
- **Floating Elements**: Animated background circles
- **Modern Typography**: Clean, readable fonts

### 🔍 Search & Filter
- **Real-time Search**: Search as you type
- **Category Filtering**: Filter by product categories
- **Advanced Sorting**: Multiple sort options
- **Debounced Queries**: Optimized search performance

### 📱 Responsive Design
- **Mobile-first Approach**: Optimized for mobile devices
- **Flexible Grid System**: Adapts to any screen size
- **Touch-friendly UI**: Large buttons and touch targets
- **Optimized Performance**: Fast loading and smooth interactions

### 🔔 User Experience
- **Toast Notifications**: Success, error, and info messages
- **Loading States**: Visual feedback during operations
- **Form Validation**: Real-time validation with error messages
- **Confirmation Dialogs**: Safe delete operations
- **Empty States**: Helpful messages when no data

## Development

### Available Scripts

- `npm start` - Start the production server
- `npm run dev` - Start the development server with nodemon
- `npm test` - Run tests (placeholder)

### Environment Variables

```bash
MONGODB_URI=mongodb://localhost:27017/productdb
PORT=3000
NODE_ENV=development
```

## Error Handling

The application includes comprehensive error handling:

- **Server-side Validation**: Mongoose schema validation
- **Client-side Validation**: Form validation with real-time feedback
- **API Error Responses**: Structured error messages
- **User-friendly Messages**: Clear error notifications

## Performance Optimizations

- **Debounced Search**: Prevents excessive API calls
- **Optimized Queries**: Efficient MongoDB queries
- **Lazy Loading**: Images load on demand
- **Minified Assets**: Optimized CSS and JavaScript
- **Caching Headers**: Browser caching for static assets

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

This project is licensed under the MIT License.

## Screenshots

The application features:
- Modern dashboard with product statistics
- Beautiful product cards with hover effects
- Responsive modal forms
- Smooth animations and transitions
- Professional color scheme and typography

## Support

For support, please open an issue in the repository or contact the development team.