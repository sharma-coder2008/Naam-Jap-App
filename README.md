# 🕉️ Naam Jap App

A simple, interactive counter web app to help you keep track of your Naam Jap (chanting) count — no more losing count mid-recitation!

**🔗 Live Demo:** [naam-jap-app.codedex.me](https://naam-jap-app.codedex.me/)

## 🙏 About

Ever lost track of your count while doing Naam Jap? This app solves that exact problem. Enter your name, click the count button every time you recite, and the app tracks it for you — right up to 108, the traditional count for a full mala.

## ✨ Features

- **Personalized greeting** — enter your name and get a custom welcome message
- **Live click counter** — counting updates instantly on every button press
- **108 completion detection** — automatically shows a congratulatory message once you hit 108
- **Post-session mood tracker** — rate how you feel after your session using an emoji meter (😔 to 😊)
- **Dynamic styling** — sections get styled on the fly using JS as you progress through the app
- **Simple reset flow** — refresh the page to start a new session

## 🛠️ Built With

- **HTML** — structure and semantic layout
- **CSS** — custom styling, gradients, and responsive form elements
- **JavaScript (Vanilla)** — DOM manipulation, event listeners, and dynamic content updates

## 📁 Project Structure

```
├── Counter.html   # Main HTML structure
├── Counter.css    # Styling
└── Counter.js     # App logic (counter, validation, mood tracker)
```

## 🚀 How to Use

1. Clone the repo:
   ```bash
   git clone https://github.com/sharma-coder2008/naam-jap-app.git
   ```
2. Open `Counter.html` in your browser
3. Enter your name and hit **Submit**
4. Click **Count** every time you recite the name
5. On reaching 108, rate your mood using the emoji meter 😊

## 📚 What I Learned

This project helped me practice:
- DOM manipulation (`getElementById`, `innerText`, dynamic styling via JS)
- Event listeners and conditional logic
- Building reusable functions (`design()` for consistent section styling)
- Basic form validation

## 🔮 Future Improvements

- [ ] Add a dedicated Reset button (without needing a page refresh)
- [ ] Save progress using `localStorage` so refresh doesn't lose count
- [ ] Refactor emoji button logic using an array + loop for cleaner code
- [ ] Add sound/vibration feedback on each count

## 📄 License

This project is open source and available for anyone to use and learn from.

---
Built with 💛 as part of my C++/JS learning journey on [Codédex](https://codedex.io)
