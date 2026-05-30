# Hostinger Node.js Deployment Guide 🚀

Congratulations on building your production release! This deployment bundle is optimized specifically for Hostinger's Node.js environments.

## 📦 What's Inside the ZIP File?
- **`dist/`**: Contains the pre-compiled frontend static bundle alongside the fully bundled Node.js backend server (`dist/server.cjs`), eliminating the need to write or compile TypeScript on Hostinger.
- **`server.js`**: The main startup entrypoint file required by Hostinger that boots up the server under a production flag.
- **`package.json`**: Describes names, versions, and lists minimal runtime dependencies to trigger Hostinger's automatic NPM installer.
- **`users-db.json`**: An optional local account simulation persistent database pre-populated with your credentials.

---

## 🛠️ Step-by-Step Deployment Instructions

### 1. Upload to Hostinger File Manager
1. Log in to your **Hostinger hPanel**.
2. Navigate to **Websites** ➔ **Hosting Manage** ➔ **Node.js**.
3. Under the **Files** section, open the **File Manager**.
4. Upload the `hostinger-deployment.zip` file directly into your application root directory (usually `public_html` or the folder configured as your app root).
5. Extract the ZIP archive using the File Manager's "Extract" option so that all files sit directly in your app directory.

### 2. Configure Node.js in Hostinger Panel
Back in the **Node.js** management dashboard in Hostinger:
- **Node.js Version**: Select **Node.js v20** (or any 18+ version).
- **Application Route**: Set to the subdirectory or primary path (leave as `/` if deploying to the root domain).
- **Application Startup File**: Enter `server.js`.
- **Run Mode**: Select **Production**.

### 3. Install Dependencies
1. Scroll down to the **Npm packages** or **NPM scripts** section.
2. Click the **NPM Install** button. Hostinger will scan your `package.json` and download the necessary production packages (Express, Generative AI SDK, etc.) within seconds.

### 4. Setup Environment Variables
To connect your integrations and authorize your features, secure your API keys inside the **Environment Variables** manager in Hostinger hPanel:
- `PORT`: Set this optionally, though Hostinger usually manages port mapping automatically.
- `GEMINI_API_KEY`: Paste your Google Gemini API Key here (this keeps it hidden from visitors' browsers).
- `NODE_ENV`: Set to `production`.

### 5. Start / Restart your App
1. Click **Start** (or **Restart** if it is already active).
2. Open your website domain in the browser to enjoy your high-performance, polished, and fully functional production applet!
