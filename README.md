# ELORA Boutique

A modern, minimal landing page for **ELORA Boutique**, an online women's clothing store. Products are shown with images and prices, and every item has an **Order Now** button that opens a pre-filled WhatsApp message.

## Features

- Single-page design with smooth scrolling and a sticky navigation bar
- Responsive layout for mobile, tablet and desktop
- Arabic content with RTL support
- Warm palette of beige, off-white and brown, with automatic dark mode
- Product cards generated from a simple JavaScript data array
- WhatsApp ordering with the product name and price included in the message

## Sections

1. Home
2. About Us
3. New Collection
4. Best Sellers
5. Why Choose Us
6. Customer Reviews
7. Contact Us

## Tech Stack

- HTML5
- CSS3 (custom properties, Grid, Flexbox)
- Vanilla JavaScript

## Getting Started

## Live Demo

🔗 [View on Vercel](https://elora-boutique-five.vercel.app)

## Getting Started

```bash
git clone https://github.com/GhofranMohamed2006/ELORA-Boutique.git
cd ELORA-Boutique
```

Then open `index.html` in your browser. No build step or dependencies are needed.

## Customization

**WhatsApp number**

In the `<script>` section, change:

```js
const WA = "201000000000"; // international format, no + or leading zeros
```

**Products**

Each product is one entry in the `items` object:

```js
["Product name", price, "#colorHex", "shape", "images/photo.jpg"]
```

Add the image path as the last value to show a photo instead of the default illustration.

**Colors**

Edit the CSS variables at the top of the `<style>` block (`--bg`, `--brown`, `--beige`, and so on).

## Project Structure

```
├── index.html
├── images/
└── README.md
```

## Author

Built by **Ghofran**.
