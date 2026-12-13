/* ==========================================================================
   games-data.js  -  THE LIST OF YOUR GAMES

   The Home page, the Games page, the Support page and the Privacy page all
   read this list. To add a new game, copy one whole block { ... }, paste it
   after the last one (do not forget the comma between blocks), and change
   the values. The README explains every step.

   Field guide
   slug           The folder name used in the web address. Lowercase letters,
                  numbers and hyphens only. Example: "my-new-game"
   name           The game's public name.
   packageName    The Android package name.
   category       A short category label, e.g. "Casual arcade".
   description    One or two sentences shown on the cards.
   icon           Path to the icon image, starting from the website's main folder.
   featureGraphic Path to the wide feature graphic image.
   downloadUrl    LEAVE AS "" until you have a REAL, VERIFIED link
                  (for example your Google Play page). While it is empty the
                  website shows no Download button. It must start with https://
   downloadLabel  The text on the Download button.
   featured       true for the game shown big on the Home page
                  (only the first featured game is shown).
   ========================================================================== */
window.DHIRESH_GAMES = [
  {
    slug: "ball-dodge-vexelume",
    name: "Ball Dodge: Vexelume",
    packageName: "com.dhireshstudios.balldodge",
    category: "Casual arcade",
    description: "A casual arcade game where players dodge obstacles, survive longer and aim for a higher score.",
    icon: "assets/images/ball-dodge-vexelume/icon.svg",
    featureGraphic: "assets/images/ball-dodge-vexelume/feature-graphic.svg",
    downloadUrl: "",
    downloadLabel: "Download",
    featured: true
  }
];
