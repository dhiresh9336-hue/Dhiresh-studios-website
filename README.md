# Dhiresh Studios website

A complete static website (HTML, CSS and plain JavaScript) for Dhiresh Studios and its game **Ball Dodge: Vexelume**.

**Status: this website has NOT been published.** It only goes live after you finish the publishing steps below and see it open at your own web address.

---

## 1. What is in this folder

```
index.html                         Home page
about/index.html                   About page
games/index.html                   List of games
games/ball-dodge-vexelume/         Page for Ball Dodge: Vexelume
privacy/index.html                 List of privacy policies
privacy/ball-dodge-vexelume/       Privacy policy for Ball Dodge: Vexelume (DRAFT, see step 5)
support/index.html                 Support page (FAQ, install help, bug reports)
contact/index.html                 Contact page
404.html                           "Page not found" page
robots.txt  sitemap.xml            For search engines
assets/css/style.css               All styling and colours
assets/js/site-config.js           YOUR email addresses (edit this)
assets/js/games-data.js            THE LIST OF YOUR GAMES (edit when you add a game)
assets/js/main.js                  Shared header, footer, game cards, hero animation
assets/images/                     Images (currently placeholders)
assets/icons/                      Favicon
templates/                         Blank pages to copy when you release a new game
```

The header and footer are written once, in `assets/js/main.js`, and appear on every page.

---

## 2. Step 1: Unzip the website

1. Open **File Explorer** and go to your **Downloads** folder.
2. Right-click `dhiresh-studios-website.zip` and choose **Extract All...**
3. Click **Browse...**, choose your **Documents** folder, then click **Select Folder**.
4. Click **Extract**.

Your website folder is now at `C:\Users\YOUR-NAME\Documents\dhiresh-studios-website`. When you open it you should see `index.html`, `README.md`, and folders such as `assets` and `games`.

Do not work from inside the zip file. Always use the extracted folder.

---

## 3. Step 2: Preview it on your PC

1. In File Explorer, open the `dhiresh-studios-website` folder.
2. Double-click `index.html`. It opens in your web browser.
3. Click through the menu: Home, Our Games, About, Support, Contact.

You will see yellow text such as `[YOUR SUPPORT EMAIL ADDRESS]`. These are placeholders. Step 3 and step 4 replace them.

---

## 4. Step 3: Add your email addresses

The website never invents an email address. You add yours in one file.

1. Open the folder `assets`, then the folder `js`.
2. Right-click `site-config.js`, choose **Open with**, then **Notepad**. (In Windows 11 you may need to click **Show more options** first.)
3. Type your address between the quotes on the lines for `general`, `support` and `privacy`. Example: `support: "help@yourdomain.com",`. You can use the same address on all three lines. Keep the quotes and keep the comma where it is.
4. Press **Ctrl + S** to save.
5. Go back to your browser and press **F5**. The yellow placeholders are replaced by your address.

Use only an address that is really yours and that you read.

---

## 5. Step 4: Replace the placeholders

| Placeholder | Where | What to do |
|---|---|---|
| Game icon | `assets/images/ball-dodge-vexelume/icon.svg` | Replace with your real icon (see "Using real images" below) |
| Feature graphic | `assets/images/ball-dodge-vexelume/feature-graphic.svg` | Replace with your real 1024 x 500 image |
| Screenshots | `assets/images/ball-dodge-vexelume/screenshot-1.svg` to `-3.svg` | Replace with real gameplay screenshots |
| Download link | `assets/js/games-data.js` | Put your real, verified `https://` link in `downloadUrl` when the game is live. While it is empty, no Download button is shown anywhere |
| Minimum Android version | `support/index.html` | Search for `Add the minimum Android version` and replace that note |
| More game features | `games/ball-dodge-vexelume/index.html` | Add only features the game really has |

### Using real images
1. Save your images as **PNG** or **WebP** (WebP is smaller). Aim for under 200 KB each so the site loads quickly. A free tool for shrinking images is https://squoosh.app
2. Put them in `assets/images/ball-dodge-vexelume/`, for example `icon.png`, `feature-graphic.png`, `screenshot-1.png`.
3. Open `assets/js/games-data.js` in Notepad and change `icon.svg` to `icon.png` and `feature-graphic.svg` to `feature-graphic.png`. Save.
4. Open `games/ball-dodge-vexelume/index.html` in Notepad. Press **Ctrl + H** (Replace). In "Find what" type `.svg`, in "Replace with" type `.png` (use the extension you chose), then click **Replace All**. Save.
5. If your screenshots are not 540 wide by 960 tall, change the `width="540" height="960"` numbers on those image lines to your real image size. This stops the page from jumping while it loads.

---

## 6. Step 5: Finish the privacy policy (do not skip)

The policy in `privacy/ball-dodge-vexelume/index.html` is a **draft** written from the facts you gave. It is not ready to publish until you finish it.

1. Open the file in Notepad. Press **Ctrl + F** and search for `VERIFY`.
2. Every `[VERIFY: ...]` note tells you what to confirm, complete or delete. Check each against the real, final version of the game (its libraries, permissions and ad settings).
3. In section 8 (Children's privacy) keep **only one** option, A or B, and delete the other. This must match the target audience you choose in Google Play Console. If children are part of the audience, Google Play's Families Policy and AdMob's child-directed rules apply; check the current rules before choosing option B.
4. In section 7, describe exactly what the game does about ad consent and personalisation. Do not say it uses only non-personalised ads unless that is set up and tested.
5. Fill in the effective date and last updated date.
6. Delete the yellow "Draft for your review" box at the top.
7. Make sure the policy matches your Google Play **Data safety** form.

This is not legal advice. Consider asking a qualified professional to review it.

---

## 7. Step 6: Publish free with GitHub Pages

### A. Choose names first
- Pick a **repository name**, for example `dhiresh-studios-website` (lowercase, hyphens, no spaces).
- Your future address will be: `https://YOUR-USERNAME.github.io/YOUR-REPOSITORY/`

### B. Put your real address into the files
Every page, `sitemap.xml` and `robots.txt` contain the placeholder `https://YOUR-USERNAME.github.io/YOUR-REPOSITORY/`. Replace it everywhere at once:

1. Install the free editor **Visual Studio Code** from https://code.visualstudio.com
2. Open it. Click **File**, then **Open Folder...**, choose `dhiresh-studios-website`, click **Select Folder**.
3. Press **Ctrl + Shift + H** (Replace in Files).
4. In the first box type: `https://YOUR-USERNAME.github.io/YOUR-REPOSITORY/`
5. In the second box type your real address, ending with a slash, for example `https://janedoe.github.io/dhiresh-studios-website/`
6. Click the **Replace All** button at the right of the second box, then confirm.

### C. Set up the 404 page
1. Open `404.html` in Notepad and find the line `var SITE_BASE = "/";`
2. If your address is `https://USERNAME.github.io/REPOSITORY/`, change it to `var SITE_BASE = "/REPOSITORY/";` (keep both slashes).
3. If your address is `https://USERNAME.github.io/` (a repository named exactly `USERNAME.github.io`) or your own domain, leave it as `"/"`.
4. Save.

### D. Create a GitHub account and repository
1. Go to https://github.com and click **Sign up**. Follow the steps and verify your email.
2. Click the **+** at the top right, then **New repository**.
3. Type your repository name. Choose **Public**. Leave the other options alone. Click **Create repository**.

### E. Upload the files
1. On the new empty repository page, click the link **uploading an existing file**.
2. In File Explorer, open `dhiresh-studios-website`, press **Ctrl + A** to select everything inside it (not the folder itself), and drag it into the browser window.
3. Wait until every file and folder is listed, then click the green **Commit changes** button at the bottom.
4. Check that `index.html` is listed at the top level of the repository, not inside another folder.

### F. Turn on GitHub Pages
1. In your repository, click **Settings** (top row of tabs).
2. In the left menu click **Pages**.
3. Under **Build and deployment**, set **Source** to **Deploy from a branch**.
4. Under **Branch**, choose **main** and the folder **/ (root)**, then click **Save**.
5. Wait one to three minutes and refresh the page. A box appears saying your site is live and showing the address. Click **Visit site**.

Your website is live only after you can open that address in your browser.

### G. Check the live site
- Open every page from the menu and the footer.
- Open a page that does not exist, for example `YOUR-ADDRESS/abc/`. You should see the custom 404 page with styling.
- On your phone, open the address and try the menu button.

Note: search engines read `robots.txt` only from the root of a domain. If your address has a repository name in it, `robots.txt` has no effect until you use your own domain or a `USERNAME.github.io` repository. The site works either way.

---

## 8. Custom domain later (optional)

1. Buy a domain from a domain seller of your choice.
2. In your repository open **Settings**, then **Pages**, and type the domain in **Custom domain**, then **Save**.
3. Add the DNS records at your domain seller. GitHub lists the current values here: https://docs.github.com/pages (search "custom domain").
4. When GitHub allows it, tick **Enforce HTTPS**.
5. Repeat step 6B (replace your old address with the new one in all files) and set `SITE_BASE` in `404.html` to `"/"`. Upload the changed files.

---

## 9. Updating the website after it is published

For small text changes:
1. In your repository click the file, then the pencil icon (**Edit this file**).
2. Make the change and click **Commit changes**.

For bigger changes:
1. Edit the files on your PC and check them by double-clicking `index.html`.
2. In the repository click **Add file**, then **Upload files**.
3. Drag the changed files in (to change a file inside a folder, drag in the folder that contains it so the path stays the same). Click **Commit changes**.
4. Wait one to three minutes, then refresh your live site (press **Ctrl + F5**).

---

## 10. Adding a new game later

Follow these steps in order. Replace `my-new-game` with a short name made of lowercase letters, numbers and hyphens.

1. **Images.** Make the folder `assets/images/my-new-game/` and put in `icon.png`, `feature-graphic.png` and your screenshots.
2. **Game page.** Make the folder `games/my-new-game/`. Copy `templates/game-page.template.html` into it and rename the copy to `index.html`. Open it in Notepad and replace every word in CAPITAL LETTERS (`GAME_NAME`, `GAME_SLUG`, `PACKAGE_NAME`, `CATEGORY`, and the descriptions). Update the image names. Delete the line `<meta name="robots" content="noindex, nofollow">`.
3. **Privacy policy.** Make the folder `privacy/my-new-game/`. Copy `templates/privacy-policy.template.html` into it as `index.html`. Fill it in using what THIS game really does. Do not copy Ball Dodge's policy unless the new game truly uses the same services. Delete the `noindex` line, the instruction boxes and all `[VERIFY]` notes when done.
4. **Game list.** Open `assets/js/games-data.js`. Copy the block shown in `templates/games-data-entry.txt` after the last game (with a comma between blocks) and fill in name, package name, description, icon path, feature graphic path and download link (leave `""` until verified). The Home, Games, Support and Privacy pages and the footer update automatically.
5. **Sitemap.** Add the two new lines shown in `templates/games-data-entry.txt` to `sitemap.xml`.
6. **Support.** Each game page has its own Support section. Edit it in the new game's `index.html`. The Support page links to it automatically.
7. **Upload** the new and changed files as in section 9.

---

## 11. Things this site deliberately does not contain

No fake reviews, ratings, download counts, testimonials, addresses, phone numbers, social accounts or email addresses. There is no contact form, because a form needs a real email service behind it. Visitors contact you by email.

The site loads no outside fonts, scripts or trackers.
