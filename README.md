# Vinod Raj & Deepika: Wedding Invitation

## Run on your computer (needs Node.js 20.19+ or 22.12+)
    npm install
    npm run dev       # open the address it prints
    npm run build     # creates the dist/ folder for hosting

## Put it online
Drag the `dist` folder onto https://app.netlify.com/drop (or deploy the project on Vercel).
After any edit, run `npm run build` again and re-upload `dist`.
Anyone with the link can see the home addresses on the page.

## Change things
- Text, names, dates, calendar times: `src/data.js`
- Default colour / hide the colour buttons: `settings` in `src/data.js`
- Colours: top of `src/styles.css`
- Share a particular colour: add `?theme=maroon` (or `sindoor`, `ruby`, `ivory`) to the link
- The page title and link-preview text are in `index.html`
