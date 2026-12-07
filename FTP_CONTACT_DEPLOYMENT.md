# FTP contact-form deployment

The website remains a static React site. Only `api/contact.php` runs on the server; the contact page itself is **not** converted to PHP.

## Upload

1. Run `npm run build`.
2. Upload the contents of `dist/` to the same FTP directory as `index.html`. This puts the endpoint at `api/contact.php`.
3. Copy `deployment/contact-config.php.example` to `contact-config.php` **one folder above** that public directory. For a typical cPanel site, if `index.html` is in `public_html`, place the real config at `/home/ACCOUNT_NAME/contact-config.php`.
   - If FTP exposes only the public web root, create `private/contact-config.php` within that root instead. The supplied `.htaccess` blocks all HTTP access to `private/`, while PHP can still read the configuration.
4. Put the real Turnstile secret and Resend API key in that config file. Never upload the config file into `public_html` or `dist`.

The PHP endpoint requires PHP 8.1+ with `curl` and `mbstring` enabled.

## `.htaccess`

Put this rule **before** the SPA fallback rule that rewrites unknown paths to `index.html`:

```apache
# Never serve the PHP configuration file over HTTP.
RewriteRule ^private(?:/|$) - [F,L]

# Preserve the existing Cloudflare Pages route and route it to PHP on this FTP host.
RewriteRule ^api/contact$ api/contact.php [L]
```

Keep your existing `!-f` and `!-d` checks in the SPA fallback. The rest of the contact form continues using `/api/contact`, so no React form code changes are needed.

Example complete ordering:

```apache
RewriteEngine On

RewriteRule ^private(?:/|$) - [F,L]
RewriteRule ^api/contact$ api/contact.php [L]

RewriteCond %{REQUEST_FILENAME} !-f
RewriteCond %{REQUEST_FILENAME} !-d
RewriteRule ^ index.html [L]
```

## Verify

Open the browser developer tools and submit a genuine form. `POST /api/contact` should have `Content-Type: application/json` and return `{"ok":true}`. A response beginning with `<!doctype html>` means the API rule is still below the SPA fallback or has not been uploaded.
