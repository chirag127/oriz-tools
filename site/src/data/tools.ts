// Generated from oriz-plan/prd/tools-rebuild-plan.md section 2. Edit when a sub adds a tool.
export interface Tool { name: string; slug: string; path: string }
export interface Sub { id: string; name: string; about: string; path: string; repo: string; tools: Tool[] }
export const subs: Sub[] = [
  {
    "id": "files",
    "name": "Files and PDF",
    "about": "Merge, split, sign and edit PDFs. Invoices and resumes.",
    "path": "/tools/files/",
    "repo": "oriz-tools-files",
    "tools": [
      {
        "name": "Merge PDF",
        "slug": "merge-pdf",
        "path": "/tools/files/merge-pdf/"
      },
      {
        "name": "Split PDF",
        "slug": "split-pdf",
        "path": "/tools/files/split-pdf/"
      },
      {
        "name": "Compress PDF",
        "slug": "compress-pdf",
        "path": "/tools/files/compress-pdf/"
      },
      {
        "name": "Rotate PDF",
        "slug": "rotate-pdf",
        "path": "/tools/files/rotate-pdf/"
      },
      {
        "name": "Reorder and delete pages",
        "slug": "organize-pdf",
        "path": "/tools/files/organize-pdf/"
      },
      {
        "name": "Sign PDF",
        "slug": "sign-pdf",
        "path": "/tools/files/sign-pdf/"
      },
      {
        "name": "Watermark PDF",
        "slug": "watermark-pdf",
        "path": "/tools/files/watermark-pdf/"
      },
      {
        "name": "Page numbers",
        "slug": "page-numbers",
        "path": "/tools/files/page-numbers/"
      },
      {
        "name": "Protect PDF",
        "slug": "protect-pdf",
        "path": "/tools/files/protect-pdf/"
      },
      {
        "name": "Unlock PDF",
        "slug": "unlock-pdf",
        "path": "/tools/files/unlock-pdf/"
      },
      {
        "name": "Redact PDF",
        "slug": "redact-pdf",
        "path": "/tools/files/redact-pdf/"
      },
      {
        "name": "Fill PDF form",
        "slug": "fill-pdf",
        "path": "/tools/files/fill-pdf/"
      },
      {
        "name": "Edit PDF metadata",
        "slug": "pdf-metadata",
        "path": "/tools/files/pdf-metadata/"
      },
      {
        "name": "PDF to text",
        "slug": "pdf-to-text",
        "path": "/tools/files/pdf-to-text/"
      },
      {
        "name": "PDF to images",
        "slug": "pdf-to-images",
        "path": "/tools/files/pdf-to-images/"
      },
      {
        "name": "Images to PDF",
        "slug": "images-to-pdf",
        "path": "/tools/files/images-to-pdf/"
      },
      {
        "name": "OCR PDF",
        "slug": "ocr-pdf",
        "path": "/tools/files/ocr-pdf/"
      },
      {
        "name": "GST invoice maker",
        "slug": "invoice",
        "path": "/tools/files/invoice/"
      },
      {
        "name": "Resume builder",
        "slug": "resume",
        "path": "/tools/files/resume/"
      }
    ]
  },
  {
    "id": "images",
    "name": "Images",
    "about": "Compress, resize, crop, convert and clean images. QR and favicons.",
    "path": "/tools/images/",
    "repo": "oriz-tools-images",
    "tools": [
      {
        "name": "Compress image",
        "slug": "compress",
        "path": "/tools/images/compress/"
      },
      {
        "name": "Compress to size (KB)",
        "slug": "compress-to-kb",
        "path": "/tools/images/compress-to-kb/"
      },
      {
        "name": "Resize image",
        "slug": "resize",
        "path": "/tools/images/resize/"
      },
      {
        "name": "Crop image",
        "slug": "crop",
        "path": "/tools/images/crop/"
      },
      {
        "name": "Convert image (JPG, PNG, WebP, AVIF, HEIC)",
        "slug": "convert",
        "path": "/tools/images/convert/"
      },
      {
        "name": "Passport photo",
        "slug": "passport-photo",
        "path": "/tools/images/passport-photo/"
      },
      {
        "name": "Remove background",
        "slug": "remove-background",
        "path": "/tools/images/remove-background/"
      },
      {
        "name": "Remove EXIF data",
        "slug": "exif",
        "path": "/tools/images/exif/"
      },
      {
        "name": "Image to text (OCR)",
        "slug": "ocr",
        "path": "/tools/images/ocr/"
      },
      {
        "name": "Rotate and flip",
        "slug": "rotate",
        "path": "/tools/images/rotate/"
      },
      {
        "name": "Meme and text on image",
        "slug": "add-text",
        "path": "/tools/images/add-text/"
      },
      {
        "name": "QR code maker and scanner",
        "slug": "qr",
        "path": "/tools/images/qr/"
      },
      {
        "name": "Favicon maker",
        "slug": "favicon",
        "path": "/tools/images/favicon/"
      }
    ]
  },
  {
    "id": "video",
    "name": "Video",
    "about": "Compress, trim, convert video and record your screen.",
    "path": "/tools/video/",
    "repo": "oriz-tools-video",
    "tools": [
      {
        "name": "Compress video",
        "slug": "compress",
        "path": "/tools/video/compress/"
      },
      {
        "name": "Trim video",
        "slug": "trim",
        "path": "/tools/video/trim/"
      },
      {
        "name": "Convert video",
        "slug": "convert",
        "path": "/tools/video/convert/"
      },
      {
        "name": "Video to GIF",
        "slug": "to-gif",
        "path": "/tools/video/to-gif/"
      },
      {
        "name": "Extract audio",
        "slug": "extract-audio",
        "path": "/tools/video/extract-audio/"
      },
      {
        "name": "Screen recorder",
        "slug": "screen-recorder",
        "path": "/tools/video/screen-recorder/"
      }
    ]
  },
  {
    "id": "audio",
    "name": "Audio",
    "about": "Text to speech, convert, trim and record audio.",
    "path": "/tools/audio/",
    "repo": "oriz-tools-audio",
    "tools": [
      {
        "name": "Text to speech",
        "slug": "text-to-speech",
        "path": "/tools/audio/text-to-speech/"
      },
      {
        "name": "Convert audio",
        "slug": "convert",
        "path": "/tools/audio/convert/"
      },
      {
        "name": "Trim audio",
        "slug": "trim",
        "path": "/tools/audio/trim/"
      },
      {
        "name": "Voice recorder",
        "slug": "voice-recorder",
        "path": "/tools/audio/voice-recorder/"
      },
      {
        "name": "Speech to text",
        "slug": "speech-to-text",
        "path": "/tools/audio/speech-to-text/"
      }
    ]
  },
  {
    "id": "text",
    "name": "Text",
    "about": "Count, compare, convert and clean text.",
    "path": "/tools/text/",
    "repo": "oriz-tools-text",
    "tools": [
      {
        "name": "Word and character counter",
        "slug": "word-counter",
        "path": "/tools/text/word-counter/"
      },
      {
        "name": "Case converter",
        "slug": "case-converter",
        "path": "/tools/text/case-converter/"
      },
      {
        "name": "Text diff",
        "slug": "diff",
        "path": "/tools/text/diff/"
      },
      {
        "name": "Markdown editor",
        "slug": "markdown-editor",
        "path": "/tools/text/markdown-editor/"
      },
      {
        "name": "Readability score",
        "slug": "readability",
        "path": "/tools/text/readability/"
      },
      {
        "name": "Indic transliterate",
        "slug": "transliterate",
        "path": "/tools/text/transliterate/"
      },
      {
        "name": "Remove duplicates and sort lines",
        "slug": "lines",
        "path": "/tools/text/lines/"
      },
      {
        "name": "Find and replace",
        "slug": "find-replace",
        "path": "/tools/text/find-replace/"
      },
      {
        "name": "Lorem ipsum",
        "slug": "lorem-ipsum",
        "path": "/tools/text/lorem-ipsum/"
      },
      {
        "name": "Name generator",
        "slug": "name-generator",
        "path": "/tools/text/name-generator/"
      }
    ]
  },
  {
    "id": "dev",
    "name": "Developer",
    "about": "JSON, regex, JWT, Base64, cron, SQL and more.",
    "path": "/tools/dev/",
    "repo": "oriz-tools-dev",
    "tools": [
      {
        "name": "JSON formatter and viewer",
        "slug": "json",
        "path": "/tools/dev/json/"
      },
      {
        "name": "Regex tester",
        "slug": "regex",
        "path": "/tools/dev/regex/"
      },
      {
        "name": "JWT decoder",
        "slug": "jwt",
        "path": "/tools/dev/jwt/"
      },
      {
        "name": "Base64",
        "slug": "base64",
        "path": "/tools/dev/base64/"
      },
      {
        "name": "URL encode and decode",
        "slug": "url-encode",
        "path": "/tools/dev/url-encode/"
      },
      {
        "name": "Cron builder",
        "slug": "cron",
        "path": "/tools/dev/cron/"
      },
      {
        "name": "SQL formatter",
        "slug": "sql",
        "path": "/tools/dev/sql/"
      },
      {
        "name": "Subnet calculator",
        "slug": "subnet",
        "path": "/tools/dev/subnet/"
      },
      {
        "name": "Code diff",
        "slug": "diff",
        "path": "/tools/dev/diff/"
      },
      {
        "name": "Diagram (Mermaid)",
        "slug": "diagram",
        "path": "/tools/dev/diagram/"
      },
      {
        "name": "Timestamp converter",
        "slug": "timestamp",
        "path": "/tools/dev/timestamp/"
      },
      {
        "name": "UUID generator",
        "slug": "uuid",
        "path": "/tools/dev/uuid/"
      }
    ]
  },
  {
    "id": "design",
    "name": "Design",
    "about": "Colors, palettes, gradients, contrast and type.",
    "path": "/tools/design/",
    "repo": "oriz-tools-design",
    "tools": [
      {
        "name": "Color picker and converter",
        "slug": "color",
        "path": "/tools/design/color/"
      },
      {
        "name": "Palette generator",
        "slug": "palette",
        "path": "/tools/design/palette/"
      },
      {
        "name": "Palette from image",
        "slug": "image-palette",
        "path": "/tools/design/image-palette/"
      },
      {
        "name": "Gradient maker",
        "slug": "gradient",
        "path": "/tools/design/gradient/"
      },
      {
        "name": "Contrast checker",
        "slug": "contrast",
        "path": "/tools/design/contrast/"
      },
      {
        "name": "Color-blind preview",
        "slug": "color-blind",
        "path": "/tools/design/color-blind/"
      },
      {
        "name": "Type scale",
        "slug": "type-scale",
        "path": "/tools/design/type-scale/"
      },
      {
        "name": "Font pairs",
        "slug": "font-pairs",
        "path": "/tools/design/font-pairs/"
      },
      {
        "name": "Brand kit (AI)",
        "slug": "brand-kit",
        "path": "/tools/design/brand-kit/"
      }
    ]
  },
  {
    "id": "convert",
    "name": "Convert",
    "about": "Convert data formats, units, number bases and time zones.",
    "path": "/tools/convert/",
    "repo": "oriz-tools-convert",
    "tools": [
      {
        "name": "CSV, JSON, YAML, XML",
        "slug": "data",
        "path": "/tools/convert/data/"
      },
      {
        "name": "Unit converter",
        "slug": "units",
        "path": "/tools/convert/units/"
      },
      {
        "name": "Number base",
        "slug": "number-base",
        "path": "/tools/convert/number-base/"
      },
      {
        "name": "Time zone converter",
        "slug": "time-zone",
        "path": "/tools/convert/time-zone/"
      },
      {
        "name": "Excel and CSV viewer",
        "slug": "spreadsheet",
        "path": "/tools/convert/spreadsheet/"
      },
      {
        "name": "Markdown, HTML",
        "slug": "markdown-html",
        "path": "/tools/convert/markdown-html/"
      }
    ]
  },
  {
    "id": "calc",
    "name": "Calculators",
    "about": "Percentage, age, date, BMI, scientific and more.",
    "path": "/tools/calc/",
    "repo": "oriz-tools-calc",
    "tools": [
      {
        "name": "Percentage",
        "slug": "percentage",
        "path": "/tools/calc/percentage/"
      },
      {
        "name": "Age",
        "slug": "age",
        "path": "/tools/calc/age/"
      },
      {
        "name": "Date difference",
        "slug": "date-difference",
        "path": "/tools/calc/date-difference/"
      },
      {
        "name": "BMI",
        "slug": "bmi",
        "path": "/tools/calc/bmi/"
      },
      {
        "name": "Scientific calculator",
        "slug": "scientific",
        "path": "/tools/calc/scientific/"
      },
      {
        "name": "GPA and CGPA to percent",
        "slug": "cgpa",
        "path": "/tools/calc/cgpa/"
      },
      {
        "name": "Fuel cost",
        "slug": "fuel-cost",
        "path": "/tools/calc/fuel-cost/"
      }
    ]
  },
  {
    "id": "security",
    "name": "Security",
    "about": "Passwords, hashes, encryption and 2FA codes.",
    "path": "/tools/security/",
    "repo": "oriz-tools-security",
    "tools": [
      {
        "name": "Password generator",
        "slug": "password",
        "path": "/tools/security/password/"
      },
      {
        "name": "Password strength",
        "slug": "password-strength",
        "path": "/tools/security/password-strength/"
      },
      {
        "name": "Hash (SHA, MD5, HMAC)",
        "slug": "hash",
        "path": "/tools/security/hash/"
      },
      {
        "name": "Encrypt text and files (AES)",
        "slug": "encrypt",
        "path": "/tools/security/encrypt/"
      },
      {
        "name": "2FA code (TOTP)",
        "slug": "totp",
        "path": "/tools/security/totp/"
      }
    ]
  },
  {
    "id": "ai",
    "name": "AI",
    "about": "Rewrite, summarize, translate and generate with AI.",
    "path": "/tools/ai/",
    "repo": "oriz-tools-ai",
    "tools": [
      {
        "name": "AI rewrite and paraphrase",
        "slug": "rewrite",
        "path": "/tools/ai/rewrite/"
      },
      {
        "name": "AI summarize",
        "slug": "summarize",
        "path": "/tools/ai/summarize/"
      },
      {
        "name": "AI grammar fix",
        "slug": "grammar",
        "path": "/tools/ai/grammar/"
      },
      {
        "name": "AI image alt text",
        "slug": "alt-text",
        "path": "/tools/ai/alt-text/"
      },
      {
        "name": "AI image generate",
        "slug": "image-generate",
        "path": "/tools/ai/image-generate/"
      },
      {
        "name": "AI translate",
        "slug": "translate",
        "path": "/tools/ai/translate/"
      }
    ]
  },
  {
    "id": "web",
    "name": "Web and SEO",
    "about": "Meta tags, Open Graph, robots.txt, sitemap, UTM and schema.",
    "path": "/tools/web/",
    "repo": "oriz-tools-web",
    "tools": [
      {
        "name": "Meta tag generator",
        "slug": "meta-tags",
        "path": "/tools/web/meta-tags/"
      },
      {
        "name": "Open Graph preview",
        "slug": "og-preview",
        "path": "/tools/web/og-preview/"
      },
      {
        "name": "robots.txt generator",
        "slug": "robots-txt",
        "path": "/tools/web/robots-txt/"
      },
      {
        "name": "Sitemap generator (from a URL list)",
        "slug": "sitemap",
        "path": "/tools/web/sitemap/"
      },
      {
        "name": "UTM builder",
        "slug": "utm",
        "path": "/tools/web/utm/"
      },
      {
        "name": "Schema JSON-LD generator",
        "slug": "schema",
        "path": "/tools/web/schema/"
      }
    ]
  }
];
export const allTools = subs.flatMap((s) => s.tools.map((t) => ({ ...t, sub: s.id, subName: s.name })));
