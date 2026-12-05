# 🍔 FoodieHub – Premium Restaurant Website

**FoodieHub** is a modern and responsive restaurant website that I developed using HTML5, CSS3, and JavaScript.

I created this project to improve my frontend web development skills and gain practical experience in building interactive, user-friendly websites. My goal was to design a premium restaurant website where users can explore food items, browse categories, manage their shopping cart, and enjoy a smooth browsing experience.

---

## 🌟 About My Project

FoodieHub is a restaurant website that brings together attractive design and interactive functionality.

While developing this project, I focused on creating a clean user interface, maintaining consistent styling, and implementing useful JavaScript features.

The website includes a food menu, shopping cart, food gallery, customer reviews, contact section, table reservation form, newsletter subscription, and dark/light mode.

---

## ✨ Features I Implemented

### 🏠 1. Home Page

- Designed an attractive hero section with restaurant background imagery.
- Added a welcome message and restaurant introduction.
- Created navigation links for different website sections.
- Added an Explore Our Menu button for easy navigation.
- Designed a modern and responsive layout.

### 🍽️ 2. About Section

- Added restaurant information and introduction.
- Included high-quality food imagery.
- Created a two-column layout.
- Maintained consistent typography and styling.

### 🍔 3. Interactive Food Menu

- Added 15 food items across six categories.
- Implemented category-based filtering.
- Added live food search functionality.
- Implemented price sorting:
  - Default order
  - Price: Low to High
  - Price: High to Low
- Added a dynamic menu item counter.
- Displayed food images, descriptions, prices, and ratings.
- Implemented full-star and half-star ratings.
- Added Add to Cart functionality.

**Food categories:**

- Burgers
- Pizza
- Salads
- Indian
- Desserts
- Drinks

### 🛒 4. Shopping Cart

- Implemented Add to Cart functionality.
- Added quantity increment and decrement controls.
- Implemented item removal.
- Added automatic total item calculation.
- Added automatic total price calculation.
- Used LocalStorage to preserve cart information.
- Added toast notifications when food items are added.

### 🖼️ 5. Food Gallery

- Created an attractive food image gallery.
- Implemented a responsive grid layout.
- Added consistent image styling and hover effects.

### ⭐ 6. Customer Reviews

- Created a dedicated customer reviews section.
- Added star-based review displays.
- Included customer names and feedback.
- Designed attractive review cards.

### 📅 7. Table Reservation

- Created a table reservation form.
- Implemented JavaScript form validation.
- Added input validation and feedback messages.

### 📩 8. Contact Section

- Added restaurant contact information.
- Created a contact form with:
  - Full Name
  - Email Address
  - Phone Number
  - Message
- Implemented JavaScript form validation.
- Added user-friendly validation feedback.

### 📧 9. Newsletter Subscription

- Created a newsletter subscription section.
- Added email validation.
- Used LocalStorage to store subscription information in the browser.

### 🌙 10. Dark and Light Mode

- Implemented light and dark themes.
- Added theme switching functionality.
- Used LocalStorage to remember the selected theme.
- Maintained consistent styling across website sections.

### 🎨 11. UI and UX Enhancements

- Designed a premium orange-and-dark color scheme.
- Used modern typography.
- Added smooth scrolling.
- Implemented food card hover animations.
- Added image zoom effects.
- Added button hover transitions.
- Created toast notifications.
- Added a back-to-top button.
- Designed responsive layouts for different screen sizes.
- Included reduced-motion support.

---

## 🛠️ Technologies I Used

| Technology       | How I Used It                                    |
| ---------------- | ------------------------------------------------ |
| HTML5            | Building the website structure                   |
| CSS3             | Styling, layouts, animations, and responsiveness |
| JavaScript ES6   | Implementing interactive functionality           |
| DOM Manipulation | Dynamically updating website elements            |
| LocalStorage     | Saving cart, theme, and newsletter information   |
| CSS Flexbox      | Creating flexible layouts                        |
| CSS Grid         | Building menu cards and image galleries          |
| Media Queries    | Making the website responsive                    |

---

## 📂 Project Structure

```text
FoodieHub/
│
├── index.html
│
├── style.css
│
├── script.js
│
├── README.md
│
└── screenshots/
    │
    ├── home.png
    ├── about.png
    ├── menu.png
    ├── cart.png
    ├── gallery.png
    ├── reviews.png
    └── contact.png
```

---

## 📸 Project Screenshots

### 🏠 Home and About

\<table>   \<tr>     \<th width="50%">Home Page\</th>     \<th width="50%">About Section\</th>   \</tr>   \<tr>     \<td>\<img src="screenshots/home.png" alt="FoodieHub Home Page" width="100%">\</td>     \<td>\<img src="screenshots/about.png" alt="FoodieHub About Section" width="100%">\</td>   \</tr> \</table>

### 🍔 Menu and Shopping Cart

\<table>   \<tr>     \<th width="50%">Food Menu\</th>     \<th width="50%">Shopping Cart\</th>   \</tr>   \<tr>     \<td>\<img src="screenshots/menu.png" alt="FoodieHub Menu" width="100%">\</td>     \<td>\<img src="screenshots/cart.png" alt="FoodieHub Shopping Cart" width="100%">\</td>   \</tr> \</table>

### 🖼️ Gallery and Customer Reviews

\<table>
&#x20; \<tr>
&#x20;   \<th width="50%">Food Gallery\</th>
&#x20;   \<th width="50%">Customer Reviews\</th>
&#x20; \</tr>
&#x20; \<tr>
&#x20;   \<td>\<img src="screenshots/gallery.png" alt="FoodieHub Gallery" width="100%">\</td>
&#x20;   \<td>\<img src="screenshots/reviews.png" alt="FoodieHub Customer Reviews" width="100%">\</td>
&#x20; \</tr>
\</table>

### 📩 Contact Section

\<table>
&#x20; \<tr>
&#x20;   \<th width="100%">Contact Section\</th>
&#x20; \</tr>
&#x20; \<tr>
&#x20;   \<td>\<img src="screenshots/contact.png" alt="FoodieHub Contact Section" width="100%">\</td>
&#x20; \</tr>
\</table>

---

## 🚀 How to Run My Project

You can run FoodieHub on your local machine by following these steps.

### Prerequisites

- Google Chrome or any modern web browser.
- Visual Studio Code or another code editor.
- Live Server extension (recommended).

### Step 1: Clone My Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

### Step 2: Open the Project Folder

```bash
cd FoodieHub
```

### Step 3: Open in Visual Studio Code

Open the FoodieHub project folder in Visual Studio Code.

### Step 4: Run the Website

Open `index.html` directly in your browser or right-click the file and select **Open with Live Server**.

You can now explore the FoodieHub website.

---

## ⚙️ Key Functionalities

| Functionality     | Implementation                |
| ----------------- | ----------------------------- |
| Food filtering    | JavaScript category filtering |
| Live search       | Dynamic JavaScript search     |
| Price sorting     | JavaScript array sorting      |
| Menu counter      | DOM manipulation              |
| Star ratings      | JavaScript-generated stars    |
| Shopping cart     | JavaScript cart management    |
| Quantity controls | Increment and decrement       |
| Cart persistence  | LocalStorage                  |
| Theme switching   | CSS classes and LocalStorage  |
| Form validation   | JavaScript validation         |
| Newsletter        | LocalStorage-based demo       |
| Notifications     | Dynamic toast messages        |

---

## 💾 LocalStorage Implementation

One of the important parts of my project was learning how to use browser LocalStorage.

I used LocalStorage to preserve:

- Shopping cart information.
- Light and dark theme preference.
- Newsletter subscription information.

This allows the selected information to remain available even after refreshing the browser.

---

## 📱 Responsive Design

I designed FoodieHub to work across different screen sizes.

For responsiveness, I used:

- CSS Flexbox.
- CSS Grid.
- CSS Media Queries.
- Flexible layouts and spacing.
- Responsive navigation.
- Adaptable food cards and gallery images.

My aim was to provide a consistent browsing experience on desktop, tablet, and mobile devices.

---

## 🔒 Current Project Limitations

FoodieHub is currently a frontend demonstration project.

- No backend server or database is connected.
- Shopping cart information is stored locally in the browser.
- Real payment processing and order management are not implemented.
- Contact and reservation forms perform frontend validation but do not send information to a server.
- Newsletter subscriptions are stored in browser LocalStorage.
- Food ratings and customer reviews are sample demonstration content.

---

## 🎯 What I Learned From This Project

Developing FoodieHub helped me gain practical experience in frontend web development.

Through this project, I improved my understanding of:

- Writing structured HTML5 code.
- Designing modern interfaces using CSS3.
- Creating responsive layouts with Flexbox and Grid.
- Implementing JavaScript event handling.
- Working with DOM manipulation.
- Building search, filtering, and sorting functionality.
- Managing shopping cart data.
- Using LocalStorage for data persistence.
- Implementing form validation.
- Improving website usability through animations and interactive elements.

I also learned how different frontend technologies work together to create a complete website experience.

---

## 👨‍💻 About Me

Hi! I'm **Sunil J S**, a Computer Science and Engineering graduate interested in software development and web technologies.

I enjoy learning new technologies, building practical projects, and improving my programming skills through hands-on development.

I developed FoodieHub as part of my journey to strengthen my frontend development skills and build real-world web development projects.

**Connect with me:**

- GitHub: [Sunilgowda2003](https://github.com/Sunilgowda2003)

---

## ⭐ Show Your Support

Thank you for taking the time to explore my project!

If you find FoodieHub interesting, feel free to explore the repository and leave a ⭐ on GitHub.

**Built with ❤️ by Sunil J S.**
