# Prompts Used for E-Commerce Website Generation (Diligent Build Your Own)

## Project Summary

This MERN-stack project delivers a responsive e-commerce experience. The Express/MongoDB backend exposes product and cart APIs with seeded catalog data, while the React frontend (Vite + Tailwind) provides product browsing, filtering, detailed views, and cart management with persistent session storage.

## Prompt 1 – Full Project Generation

Goal: Build a fully functional E-commerce Website using the MERN stack (React.js, Node.js, Express.js, MongoDB Atlas).



Requirements:



Frontend:



Use React.js with React Router for navigation (Home, Products, Product Details, Cart).



Design a clean, modern, and fully responsive UI using Tailwind CSS or a minimal CSS framework.



Display a list of products on the homepage fetched from the backend.



Enable users to:



Browse products



View product details (name, price, image, description)



Add or remove items from the shopping cart



Implement basic state management for cart functionality (React Context API or Redux Toolkit — lightweight preferred).



Show total price and number of items in the cart.



Backend:



Use Node.js with Express.js to create a RESTful API.



Connect to MongoDB Atlas for storing product data and (optionally) user/cart data.



Create routes for:



GET /products – fetch all products



GET /products/:id – fetch a single product by ID



POST /cart – add product to cart



DELETE /cart/:id – remove product from cart



Use proper error handling and validation (Express middleware).



Integration:



Frontend should fetch products from the backend API (not from local JSON).



Cart state should persist during session (via localStorage or MongoDB).



Additional Notes:



Keep the code clean, modular, and well-commented.



Use .env for environment variables (e.g., MongoDB URI, PORT).



Folder structure:



/client   → React frontend  

/server   → Node + Express backend  



Stretch Goals (Optional):



Implement product search and category filters



Add simple user authentication (login/register)



Include checkout or order summary page



Deliverable:

Generate a working full-stack project scaffold (frontend + backend) with example products, functioning cart logic, and responsive UI.

## Prompt 2 – Documentation Request

.If the above thing you have build completelly thn tell me first how to run , and Generate a documentation file that lists all prompts used during this project’s development (including the main build prompt and documentation prompts).



Instructions:



Create a new Markdown file:

/docs/prompts_used.md



Include:

Title: “Prompts Used for E-Commerce Website Generation (Diligent Build Your Own)”

Project Summary: A short paragraph summarizing what the project does.

Prompt History Section:

Include the original project generation prompt (the one you used first).

Include any additional prompts used for documentation, fixes, or enhancements (like this one).

Format Example:

## Prompt 1 – Full Project Generation

[Paste the full prompt you used for code generation here]

## Prompt 2 – Architecture Documentation

[Paste this documentation prompt here]

## Prompt 3 – (Any other you used)

...



Deliverable:

A clear, formatted Markdown file /docs/prompts_used.md listing all your prompts — ready to submit as part of your Diligent assignment.



After generating both files, ask Cursor:

“Generate a README.md summarizing setup steps, dependencies, and folder structure for this E-Commerce MERN project.”

