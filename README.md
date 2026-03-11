# Weight Loss Competition Website

A modern, responsive web application for tracking weight loss progress and competing with others.

## Features

- **Weight Tracking**: Easy daily weight entry and history tracking
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices
- **Admin Panel**: Manage settings, users, backups, and analytics
- **Secure Login**: Form validation with strong password requirements
- **Health Resources**: Curated articles about nutrition and fitness
- **Professional Design**: Modern UI using a navy and sky blue color scheme

## Project Structure

```
weight-loss-competition/
├── index.html              # Home page
├── add-weight.html         # Add weight entry page
├── show-weights.html       # View weight history
├── login.html              # User login page
├── admin.html              # Admin panel
├── styles.css              # Main stylesheet
├── JavaScript/
│   └── script.js           # All JavaScript functionality
├── robots.txt              # Search engine crawling rules
├── sitemap.xml             # XML sitemap for search engines
├── .htaccess               # Server configuration
├── .gitignore              # Git ignore rules
├── manifest.json           # PWA manifest
└── SEO_OPTIMIZATION_GUIDE.md  # Comprehensive SEO documentation
```

## Pages

### Home Page
- Welcoming hero section
- 70/30 column layout
- Main content with healthy meal image
- 8 health & nutrition articles sidebar

### Add Weight Page
- Simple weight entry form
- Same sidebar with health resources
- Form validation and feedback

### Show Weights Page
- Table displaying latest 10 weight entries
- Sorted by most recent date
- Weight loss tracking history

### Login Page
- Username and password validation
- Username: 2-20 characters, no numbers
- Password: Minimum 4 characters
- "Remember me" checkbox
- Sign up and forgot password links

### Admin Panel
- System settings management
- User management
- Data backup and restore
- Analytics dashboard

## Technical Specifications

### Front-End
- HTML5 semantic markup
- CSS3 with responsive design
- Vanilla JavaScript (no framework dependencies)
- Mobile-first approach

### Browser Support
- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

### Performance
- GZIP compression enabled
- Browser caching configured
- Optimized images (lazy loading ready)
- Fast load times

## SEO Optimization

The website includes comprehensive SEO optimization:

- ✓ Unique meta descriptions and titles
- ✓ Open Graph tags for social sharing
- ✓ Schema markup (Organization, Breadcrumb)
- ✓ XML sitemap and robots.txt
- ✓ Descriptive image alt text
- ✓ Mobile responsive design
- ✓ HTTPS ready configuration
- ✓ Semantic HTML structure
- ✓ Browser caching strategy

See [SEO_OPTIMIZATION_GUIDE.md](SEO_OPTIMIZATION_GUIDE.md) for detailed information.

## Installation

1. Clone or download the repository
2. Open `index.html` in your web browser
3. For production, set up a web server with HTTPS and .htaccess support

## Development

### Local Development
- No build process required
- Static files only
- Open HTML files directly in browser

### Customization
- Update theme colors in `styles.css` (root CSS variables)
- Modify banner text and images in HTML files
- Edit article links in sidebars on pages

### Adding New Features
1. Create new HTML file with proper SEO meta tags
2. Add event listeners in `JavaScript/script.js`
3. Add styles to `styles.css`
4. Update sitemap.xml
5. Update robots.txt if needed

## Security

### Implemented
- HTTPS enforcement (.htaccess)
- Sensitive file protection
- Validation on client-side
- Admin page noindex directive

### Recommendations
- Implement server-side validation
- Use secure password hashing
- Add CSRF protection for forms
- Regular security audits
- Keep dependencies updated

## Performance Optimization

### Implemented
- GZIP compression
- Browser caching (1 month for CSS/JS, 1 year for images)
- Optimized meta tags
- Reduced CSS/JS payload

### Recommendations for Production
- Minify CSS and JavaScript
- Use CSS preprocessor (SASS/LESS)
- Implement lazy loading
- Use WebP image format
- Set up CDN
- Implement service worker

## Responsive Breakpoints

- Mobile: 480px and below
- Tablet: 768px
- Desktop: 1024px+
- Large Desktop: 1440px (max-width)

## Styling

### Color Scheme
- Primary: Navy Blue (#1a3a52)
- Accent: Sky Blue (#00a4ef)
- Background: Light Gray-Blue (#f5f7fa)
- Text: Dark (#333333)

### Typography
- Font Family: Segoe UI, Tahoma, Geneva, Verdana, sans-serif
- Base Size: 1rem (16px)
- Line Height: 1.6

## Browser DevTools Recommendations

### Testing
- Chrome DevTools for responsive design testing
- Lighthouse for SEO and performance audits
- Network tab for performance monitoring
- Console for JavaScript debugging

### SEO Tools
- Google Search Console
- Google PageSpeed Insights
- SEMrush
- Ahrefs
- Moz

## Contact & Support

For bugs, features, or questions, please create an issue or contact the development team.

## License

This project is provided as-is for educational and commercial use.

---

**Last Updated**: March 11, 2026
**Version**: 1.0.0
**Status**: Production Ready
