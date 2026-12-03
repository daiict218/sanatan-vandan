# सनातन वंदन — website

Static one-page site for the [Sanatan Vandan](https://www.youtube.com/@sanatan_vandan) YouTube channel.
Hosted on GitHub Pages. No build step, no backend, no database.
Visits and WhatsApp/call clicks are counted by Google Analytics when `CONFIG.ga` is set.
The yatra interest form posts to a Google Form (`CONFIG.yatraForm`); without it, it opens WhatsApp.

## Services listed

| Service | Price | Delivery |
|---|---|---|
| सुंदरकांड पाठ | ₹11,000 | Live online, 3–4 hrs (Zoom / Google Meet) |
| संकल्प कथा | ₹501 | Personalised video on WhatsApp, 48 hrs |
| कथा समर्पण | ₹1,100 | Dedication on a public channel video |

## How leads arrive

There is **no payment gateway and no server**. The booking form composes a
pre-filled WhatsApp message in the visitor's own WhatsApp. Nothing is stored
anywhere. Every enquiry lands in the WhatsApp inbox of the number configured below.

## The one thing you must edit

`assets/app.js`, top of the file:

```js
var CONFIG = {
  phone: "919999999999",   // <- real WhatsApp number, country code, digits only
  channel: "https://www.youtube.com/@sanatan_vandan"
};
```

Change `phone` and push. That is the whole configuration.

## Files

```
index.html          all page content
assets/styles.css   styles (mobile-first)
assets/app.js       config + WhatsApp links + tabs + video embeds
.nojekyll           tells GitHub Pages to serve files as-is
```

## Local preview

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000

## Custom domain (later)

Add a file named `CNAME` containing the domain (e.g. `sanatanvandan.in`),
then point the domain's DNS at GitHub Pages.
