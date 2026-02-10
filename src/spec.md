# Specification

## Summary
**Goal:** Build a full festive, multi-page e-commerce website for “Sivakasi Sri Lakshmi Fireworks” (with cart and checkout flows), backed by a Motoko canister for products, orders, and contact submissions—explicitly omitting all email-based features.

**Planned changes:**
- Create site-wide responsive layout with header/navigation (active-link highlighting + mobile-friendly menu) and footer; implement routes/pages: Home, Products/Menu, Cart, Checkout, About Us, Customer Service/Support, Contact Us, Safety & Legal.
- Apply a cohesive festive theme (red/yellow/gold palette) with consistent typography, spacing, components, and full mobile responsiveness.
- Home page: festive hero banner, exact welcome message text, highlight bullets, CTA buttons (Shop Now, View Crackers List, Contact Us), Diwali offer banner section, customer reviews section, and WhatsApp/Instagram links.
- Products/Menu page: categorized listings (Flower Pots, Sparklers, Chakkars, Rockets, Bombs, Fancy Crackers, Kids Crackers, Gift Boxes, New Arrivals) with product image, name, description, price, quantity selector, and Add to Cart; product data fetched from backend canister.
- Cart page: item list with quantity controls, total calculation, coupon input with simple deterministic apply/remove behavior, and Proceed to Checkout navigation preserving cart contents.
- Checkout page: required customer details form (Name, Phone, Address, Pincode) with validation, delivery option selection, payment option selection UI (COD/UPI/Card), submit to create backend order and show confirmation with returned order id/receipt (no payment integration).
- About Us page: render provided business description content (minor formatting only).
- Customer Service/Support page: phone display (placeholder if needed), WhatsApp chat button (placeholder link if needed), and FAQ with the four specified questions; no email support UI.
- Contact Us page: show address exactly “Sivakasi, Tamil Nadu”, phone placeholder, embedded Google Map for Sivakasi, and a contact form persisted to backend canister; no email field/sending.
- Safety & Legal page: safety tips, government regulations disclaimer, and include the exact statement “Fireworks should be used responsibly under adult supervision”.
- SEO: set meta title and meta description as provided; ensure keyword usage (“Sivakasi crackers”, “buy crackers online”, “fireworks Sivakasi”) appears naturally at least on Home and Products pages.
- Backend canister (single Motoko actor): stable storage + APIs for product catalog retrieval, order creation (with items, totals, customer details, delivery/payment selections, timestamp), and contact form submission storage + retrieval.
- Ensure all email-based features are omitted site-wide (no newsletter signup, no email support, no email integrations).
- Add and reference generated static images from `frontend/public/assets/generated` for the home hero and product/category visuals.

**User-visible outcome:** Users can browse festive product categories with images, add items to a cart, apply a coupon, complete a checkout form to place an order (confirmation shown), view About/Support/Contact/Safety pages, and submit contact inquiries—without any email features present.
