# Run and build the website

## Requirements

- Node.js 18.18 or newer
- npm

## Install dependencies

From the project root (the folder containing `package.json`), install the locked dependencies:

```powershell
npm ci
```

## Run locally in development

```powershell
npm run dev
```

Open <http://localhost:3000>. Press `Ctrl+C` in the terminal to stop the development server.

## Build and run for production

Create the optimized production build:

```powershell
npm run build
```

Start the production server after the build completes:

```powershell
npm start
```

Open <http://localhost:3000>. Press `Ctrl+C` in the terminal to stop the server. Run `npm run build` again after making changes intended for production.

## Build a static `dist` folder

To generate a static site for hosting without a Node.js server:

```powershell
npm run build:dist
```

The command runs the static Next.js build and places the exported website in `dist`. It replaces any existing `dist` folder. Upload the contents of `dist` to a static web host. This mode is distinct from the Node.js production server.

### Host the static site on IIS over HTTP

The static export includes `web.config`, which tells IIS to serve `index.html` as the default document and disables directory browsing. In IIS Manager, configure the website with an HTTP binding (typically port 80), then point its physical path to the deployed `dist` folder. The configuration does not redirect HTTP to HTTPS; IIS must have an HTTP binding enabled.

To run only the Next.js static export and leave its output in `out` instead:

```powershell
npm run build:static
```
