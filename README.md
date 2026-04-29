# 🛍️ Oxivos E-Commerce Master Template

**শুধু `config.js` edit করুন। বাকি সব automatically বদলাবে।**

---

## 📁 File Structure

```
template/
├── index.html      ← Page structure (এটা edit করবেন না)
├── config.js       ← ✅ শুধু এই file টা edit করুন
├── style.css       ← CSS (এটা edit করবেন না)
├── main.js         ← Logic (এটা edit করবেন না)
└── assets/
    └── images/     ← আপনার সব image এখানে রাখুন
```

---

## ⚙️ config.js এ কী কী বদলাবেন

### Brand
```js
brandName: "আপনার Brand Name",
tagline:   "আপনার Tagline",
logo:      "assets/images/logo.png",  // logo image path
```

### Colors (hex code দিন)
```js
primaryColor:   "#0f0f0f",   // main dark color
secondaryColor: "#e8ff00",   // accent / highlight
accentColor:    "#ff3c3c",   // badge, sale color
bgColor:        "#fafafa",   // page background
```

### Fonts (Google Fonts নাম দিন)
```js
fontHeading: "Bebas Neue",
fontBody:    "DM Sans",
fontAccent:  "Playfair Display",
```

### Products, Categories, Testimonials
Config file এর array গুলো edit করুন। Images না থাকলে placeholder emoji দেখাবে।

---

## 🚀 GitHub Pages এ Deploy করবেন যেভাবে

1. GitHub এ নতুন repository বানান
2. সব files upload করুন
3. Settings → Pages → Source: main branch → Save
4. আপনার URL: `https://username.github.io/repo-name`

---

## 🎨 তিনটা Demo Store Example

| Store | primaryColor | secondaryColor | fontHeading |
|-------|-------------|----------------|-------------|
| UrbanThread BD | `#0f0f0f` | `#e8ff00` | `Bebas Neue` |
| Ruposhi | `#1a0a00` | `#c9a84c` | `Playfair Display` |
| Noir Luxe | `#0d0d0d` | `#c0a882` | `Cormorant Garamond` |

---

Built with ❤️ by **Oxivos**
