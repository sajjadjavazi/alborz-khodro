<?php
// Copy this file to config.php (same folder) and edit. config.php is git-ignored.
// If config.php is missing, contact.php falls back to this file (values below are placeholders).

// Public site address WITHOUT a trailing slash (used for the Origin check and redirects).
define('SITE_URL', 'https://alborzkhodro.example');

// Where requests are emailed.
define('CONTACT_TO', 'info@alborzkhodro.example');

// Sender. Use an address on your own domain (many hosts reject mail with foreign senders).
define('MAIL_FROM', 'no-reply@alborzkhodro.example');

// Folder for leads.csv and the rate limit files. Best: a folder OUTSIDE public_html, e.g. '/home/USER/private-data'.
// Leave commented to use ../../private-data next to the site folder.
// define('PRIVATE_DIR', '/home/USER/private-data');
