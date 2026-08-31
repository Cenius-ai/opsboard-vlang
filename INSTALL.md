# Installation

## 1. Prerequisites

- Node.js 20 or later
- npm (included with Node.js)

## 2. Clone the Repository

```bash
git clone <repository-url>
cd opsboard
```

## 3. Install Dependencies

```bash
npm install
```

## 4. Environment Variables

Copy the example file and fill in the required values:

```bash
cp .env.example .env
```

Essential variables:

- `NEXTAUTH_SECRET`: a random string used to encrypt cookies. Generate one with `openssl rand -base64 32`.
- `NEXTAUTH_URL`: the base URL of your app, usually `http://localhost:3000`.

Other variables (`OSTYPE`, `SECRET`) can be left as-is unless your deployment requires them.

## 5. Running the Development Server

Start the app in development mode with hot reload:

```bash
npm run dev
```

The server listens on all network interfaces (`0.0.0.0`) and defaults to port 3000. Open [http://localhost:3000](http://localhost:3000) in your browser.

## 6. Building for Production

To create an optimized production build:

```bash
npm run build
```

Then start the production server:

```bash
npm run start
```

## 7. Linting

Run ESLint to check code quality:

```bash
npm run lint
```

## 8. Troubleshooting

- **Authentication errors**: Verify that `NEXTAUTH_SECRET` and `NEXTAUTH_URL` are correctly set in `.env`. The secret must be a strong random value.
- **Port already in use**: Edit `dev` or `start` scripts in `package.json` to add `-p <port>` before the `-H` flag, or set the `PORT` environment variable.
- **Missing dependencies**: If you see module resolution errors, run `npm install` again to ensure all packages are present.