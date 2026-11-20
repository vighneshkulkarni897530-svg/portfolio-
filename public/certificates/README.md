# 🎓 Certificates Upload Folder (`public/certificates/`)

This directory is the dedicated location for all your certificates. Any file placed here is automatically served by Next.js under the URL path `/certificates/<filename>`.

---

## 📁 Supported File Formats

- **PDF Documents** (`.pdf`) — Embedded directly in an interactive PDF viewer with page navigation, zoom, and download controls.
- **Images** (`.png`, `.jpg`, `.jpeg`, `.webp`, `.svg`) — Displayed with high-resolution image preview, zoom, and lightbox modal.

---

## 🚀 How to Add or Replace a Certificate

### Step 1: Copy your certificate file here
Drop your certificate file into this folder:
`d:\PORTFOLIO\public\certificates\` (or `public/certificates/` in your repository).

Example filenames:
- `pearson-python.pdf` (or `pearson-python.png`)
- `aws-cloud-practitioner.pdf`
- `hackathon-winner.jpg`

---

### Step 2: Register it in `src/data/certifications.ts`
Open `src/data/certifications.ts` and add or edit your entry:

```typescript
{
  id: "pearson-python",
  title: "Introduction to Python: Learn How to Program Today with Python",
  issuer: "Pearson",
  issueDate: "2023",
  credentialId: "PEARSON-PY-74892",
  verificationUrl: "https://www.pearson.com/en-us/credentials/verify",
  
  // 👉 Just enter your filename inside public/certificates/:
  certificateFile: "pearson-python.png", // or "pearson-python.pdf"
  
  skills: ["Python", "Object-Oriented Programming", "Algorithmic Logic"],
  summary: "Comprehensive certification verifying mastery of foundational and intermediate Python syntax...",
  featured: true
}
```

The website will automatically:
1. Detect whether the file is a PDF or an Image.
2. Render a card preview with quick-view controls.
3. Open an interactive PDF reader or image lightbox when clicked.
4. Provide instant "Download Certificate" and "Open in New Tab" buttons!

