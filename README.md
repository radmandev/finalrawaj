**Welcome to your Base44 project** 

**About**

View and Edit  your app on [Base44.com](http://Base44.com) 

This project contains everything you need to run your app locally.

**Edit the code in your local development environment**

Any change pushed to the repo will also be reflected in the Base44 Builder.

**Prerequisites:** 

1. Clone the repository using the project's Git URL 
2. Navigate to the project directory
3. Install dependencies: `npm install`
4. Create an `.env.local` file and set the right environment variables

```
VITE_BASE44_APP_ID=your_app_id
VITE_BASE44_APP_BASE_URL=your_backend_url

e.g.
VITE_BASE44_APP_ID=cbef744a8545c389ef439ea6
VITE_BASE44_APP_BASE_URL=https://my-to-do-list-81bfaad7.base44.app
```

Run the app: `npm run dev`

## Local backend functions (for migration testing)

If you migrated from Base44 and want to test the app locally without deploying serverless functions, run the local mock backend:

1. Terminal 1:

```bash
npm run dev:functions
```

2. Terminal 2:

```bash
npm run dev:local
```

This enables local implementations for these functions:

- `createPayPalOrder`
- `capturePayPalPayment`
- `connectCRM`
- `testCRMConnection`
- `syncContactsToCRM`
- `syncContactToCRM`
- `sendContactToCRM`
- `trackQRScan` (available as `http://localhost:8787/trackQRScan?slug=...`)

Optional env vars for local backend:

- `LOCAL_FUNCTIONS_PORT` (default: `8787`)
- `LOCAL_FRONTEND_URL` (default: `http://localhost:5173`)
- `VITE_LOCAL_FUNCTIONS_BASE_URL` (used by frontend, default in script: `http://localhost:8787`)

**Publish your changes**

Open [Base44.com](http://Base44.com) and click on Publish.

**Docs & Support**

Documentation: [https://docs.base44.com/Integrations/Using-GitHub](https://docs.base44.com/Integrations/Using-GitHub)

Support: [https://app.base44.com/support](https://app.base44.com/support)
