# SVG Meta Injector

**100% Free &bull; 100% Private &bull; No API &bull; Browser Only**

Upload any SVG file, automatically generate SEO-optimized metadata, and download the SVG with metadata **embedded directly inside the file**.

## How It Works

1. **Upload** your SVG file
2. **Auto-generate** title, description, and keywords based on filename + smart rules
3. **Edit** the metadata if needed
4. **Download** the SVG with Dublin Core + XMP metadata injected

## What Gets Injected

The following metadata is embedded inside the SVG file using the standard Dublin Core RDF format:

- `<dc:title>` — SEO optimized title
- `<dc:description>` — Human-readable description
- `<dc:subject>` — Keywords as RDF Bag list
- `<dc:creator>` — Creator name
- `<dc:rights>` — Copyright notice
- `<dc:date>` — Creation date
- `<dc:format>` — image/svg+xml
- `<dc:type>` — Still Image

## Stock Platform Compatibility

| Platform | Compatible | Notes |
|----------|-----------|-------|
| **Adobe Stock** | Yes | Reads XMP/Dublin Core metadata |
| **Shutterstock** | Yes | Reads embedded metadata |
| **Freepik** | Yes | Reads SVG metadata |
| **Getty Images** | Yes | Full XMP support |
| **Dreamstime** | Yes | Reads embedded metadata |
| **Alamy** | Yes | Reads embedded metadata |
| **Vecteezy** | Yes | Reads SVG metadata |

## Why This Is Bulletproof

- **No API calls** — everything runs in your browser
- **No external dependencies** — pure JavaScript
- **Standard format** — Dublin Core RDF is the universal metadata standard
- **No IP issues** — only describes YOUR uploaded file
- **Works forever** — no API keys to expire or break

## File Structure

```
repo/
├── index.html    # UI interface
├── app.js        # Metadata engine + injector
└── README.md     # This file
```

## Deploy to GitHub Pages

1. Create a new GitHub repository
2. Upload these 3 files
3. Go to Settings > Pages > Deploy from branch (main)
4. Your site is live at `https://yourusername.github.io/repo-name/`

## Pro Tips

- **Name your SVG files descriptively** before uploading: `floral-watercolor-wedding-invitation.svg` generates much better metadata than `image1.svg`
- **Select the correct platform** — each has different title/description/keyword limits
- **Add custom keywords** for trending terms
- **The downloaded file** has `_meta` appended to the filename so you don't overwrite your original
