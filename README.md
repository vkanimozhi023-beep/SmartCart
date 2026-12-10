# E-Commerce Web Application

A simple e-commerce web application built with **React** and **Vite**. The project retrieves product information from the Fake Store API and provides pages for browsing products, viewing product details, filtering products by category, and viewing the shopping cart.

## Features

- Displays products from the Fake Store API.
- Shows a limited list of products on the home page.
- Loads product categories and provides category-based navigation.
- Filters products according to the selected category.
- Displays individual product details, including image, title, description, price, and rating.
- Includes a cart page with columns for product ID, title, price, and quantity.
- Uses React Router for navigation between pages.

> **Current implementation note:** The `addTocart` function in `src/components/productDetails.jsx` is currently empty. Therefore, the Add to Cart button does not yet add products to the cart. The cart page is present, but cart functionality needs to be completed.

## Technologies Used

- React 19
- JavaScript (ES Modules)
- HTML
- CSS
- React Router DOM
- Vite
- Fake Store API

## API Used

This project uses the [Fake Store API](https://fakestoreapi.com/) to retrieve product data.

| Purpose | API endpoint |
|---|---|
| Get product categories | `https://fakestoreapi.com/products/categories` |
| Get products for the home page | `https://fakestoreapi.com/products?limit=6&sort=desc` |
| Get products by category | `https://fakestoreapi.com/products/category/{category}` |
| Get one product by ID | `https://fakestoreapi.com/products/{id}` |

An internet connection is required to load product data from the API.

## Project Structure

```text
milestone2/
├── public/
├── src/
│   ├── assets/
│   ├── components/
│   │   ├── cart.jsx
│   │   ├── productDetails.jsx
│   │   └── productListing.jsx
│   ├── App.css
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
└── README.md
```

## Installation and Setup

### 1. Install Node.js

Install Node.js and npm on your computer if they are not already installed.

### 2. Open the project folder

Open the `milestone2` folder in Visual Studio Code or a terminal.

### 3. Install dependencies

Run the following command:

```bash
npm install
```

### 4. Start the development server

Run:

```bash
npm run dev
```

Open the local URL shown in the terminal (usually `http://localhost:5173/`) in your browser.

## Available Commands

| Command | Description |
|---|---|
| `npm run dev` | Starts the Vite development server. |
| `npm run build` | Creates the production build. |
| `npm run preview` | Previews the production build locally. |
| `npm run lint` | Runs ESLint checks. |

## Application Routes

| Route | Page |
|---|---|
| `/` | Product listing page |
| `/categories/:category` | Products filtered by category |
| `/product/:id` | Product details page |
| `/cart` | Shopping cart page |

## How It Works

1. When the application starts, it requests the available product categories from the Fake Store API.
2. The home page requests and displays up to six products.
3. Selecting a category loads products belonging to that category.
4. Selecting **View Details** opens the product details page for that product.
5. The Cart link opens the cart page. The add-to-cart logic still needs to be implemented for products to appear there.

## Future Improvements

- Complete the Add to Cart function.
- Add quantity increase and decrease controls.
- Add product removal from the cart.
- Calculate and display the total cart price.
- Add loading indicators and error handling for API requests.
- Improve responsive layout for mobile and tablet screens.

## Author

Developed as a React milestone project.