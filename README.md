# 🛍️ Ariv's Store

A sleek, modern e-commerce product page built with vanilla HTML, CSS & JavaScript. No frameworks, no dependencies — just clean code and beautiful design.

![Made with Love](https://img.shields.io/badge/Made%20with-❤️-red)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)

---

## ✨ What's Inside

This is a fully functional product listing page that I built to practice my front-end skills. It features:

- **20 handpicked products** across 4 categories
- **Smart sorting** — by price, name, or rating (ascending/descending)
- **Category filtering** — quickly find what you're looking for
- **Beautiful dark theme** with glassmorphism effects
- **Smooth animations** that make everything feel alive
- **Fully responsive** — looks great on any device

## 🎯 Features

### Sorting Options
| Option | Description |
|--------|-------------|
| Price ↑↓ | Sort by price (low to high or high to low) |
| Name A-Z | Alphabetical sorting |
| Rating ⭐ | Sort by customer ratings |

### Categories
- 📱 **Electronics** — Headphones, monitors, keyboards & more
- 👕 **Fashion** — Jackets, hoodies, sneakers & more  
- 🏠 **Home & Living** — Lamps, candles, decor & more
- 👜 **Accessories** — Watches, wallets, bags & more

## 🚀 Getting Started

1. **Clone this repo**
   ```bash
   git clone https://github.com/yourusername/arivs-store.git
   cd arivs-store
   ```

2. **Open in browser**
   
   Just double-click `index.html` or run a local server:
   ```bash
   python3 -m http.server 8080
   ```
   Then visit `http://localhost:8080`

That's it. No `npm install`, no build steps. Simple.

## 📁 Project Structure

```
arivs-store/
├── index.html    # Main HTML structure
├── styles.css    # All the styling magic
├── app.js        # Product data + functionality
└── README.md     # You're here!
```

## 🎨 Design Highlights

I spent quite a bit of time on the design. Here's what makes it pop:

- **Dark theme** with subtle gradient backgrounds
- **Glassmorphism** effects on cards and controls
- **Hover animations** that feel premium
- **Indian Rupee pricing** (₹) with proper formatting
- **Custom dropdown styling** that matches the theme
- **Staggered card animations** on load

## 💡 What I Learned

Building this project taught me:
- CSS custom properties are incredibly powerful
- Vanilla JS is more capable than I thought
- Good design is in the details (micro-animations, hover states, etc.)
- Responsive design doesn't have to be complicated

## 🔧 Customization

Want to add your own products? Easy! Just edit the `products` array in `app.js`:

```javascript
{
    id: 21,
    name: "Your Product Name",
    price: 9999,  // Price in Rupees
    rating: 5,    // 1-5 stars
    category: "electronics",  // or fashion, home, accessories
    image: "your-image-url.jpg",
    badge: "new"  // or "sale" or null
}
```

## 📝 License

Feel free to use this however you want. If you do something cool with it, I'd love to see it!

---

<p align="center">
  Built with ☕ and curiosity by <strong>Ariv</strong>
</p>
