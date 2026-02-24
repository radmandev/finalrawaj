import { createClient } from '@base44/sdk';
import { appParams } from '@/lib/app-params';

const { appId, token, functionsVersion, appBaseUrl } = appParams;
const localFunctionsBaseUrl = import.meta.env.VITE_LOCAL_FUNCTIONS_BASE_URL;

//Create a client with authentication required
const client = createClient({
  appId,
  token,
  functionsVersion,
  serverUrl: '',
  requiresAuth: false,
  appBaseUrl
});

const invokeLocalFunction = async (name, payload = {}) => {
  const response = await fetch(`${localFunctionsBaseUrl}/functions/${name}`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(payload)
  });

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    const error = new Error(data.error || `Local function failed: ${name}`);
    error.status = response.status;
    error.data = data;
    throw error;
  }

  return { data };
};

export const base44 = localFunctionsBaseUrl
  ? {
      ...client,
      functions: {
        ...client.functions,
        invoke: invokeLocalFunction
      }
    }
  : client;
