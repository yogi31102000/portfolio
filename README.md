# Yogeshwaran S - Premium DevOps Portfolio Website

This is a premium, modern, responsive portfolio website built with high-fidelity dark-mode layouts, neon glowing accents, glassmorphism, dynamic statistical counters, and an interactive DevOps terminal simulation.

## Features Included:
- **Responsive Layout**: Pixel-perfect scaling on mobile, tablet, and widescreen layouts.
- **Glassmorphism Theme**: Obsidian backgrounds blended with frosted-glass containers.
- **Interactive DevOps Terminal**: Users and recruiters can execute actions like `skills`, `certifications`, `uptime`, and even trigger a simulated multi-stage CI/CD `deploy` pipeline to see a mockup of Yogeshwaran's workflow.
- **Dynamic Stats**: Numerical meters for deployment velocity, AWS cost reductions, container launch speeds, and production uptime count up smoothly upon scroll entry.
- **Collapsible Case Studies**: Integrates deep-dive engineering details including problem statement, solution metrics, tech stacks, and GitOps state-locking solutions.
- **Scrollspy Navigation**: Automatically keeps track of current sections during scroll to highlight navigation menu links.

## Files Created:
1. `index.html` - Semantic DOM layouts with inline SVG engineering icons.
2. `styles.css` - CSS Variables-driven design system with glow shaders and layout parameters.
3. `script.js` - Dynamic UI transitions, viewport counting, terminal actions, and contact form handling.

## Running Locally:
To view the site locally, simply double-click the `index.html` file in your browser, or spin up a local development server using:
```bash
# Using VS Code Live Server extension, or Python's built-in HTTP server:
python -m http.server 8000
```
Then navigate to `http://localhost:8000`.

## Suggested Cloud Deployment (AWS-native):
As an AWS specialist, hosting this on AWS is a great way to showcase your DevOps skills:
1. **S3 Bucket**: Host static files in an S3 bucket configured for static web hosting.
2. **CloudFront**: Configure a CloudFront CDN distribution pointing to S3 with HTTPS enabled.
3. **Route 53**: Map a custom domain name to the CloudFront distribution using ALIAS records.
4. **GitHub Actions**: Automate deployment so that every push to the repo syncs the files to S3 and invalidates CloudFront's cache.
