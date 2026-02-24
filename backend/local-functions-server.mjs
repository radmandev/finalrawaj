import http from 'node:http';
import { URL } from 'node:url';

const port = Number(process.env.LOCAL_FUNCTIONS_PORT || 8787);
const frontendUrl = process.env.LOCAL_FRONTEND_URL || 'http://localhost:5173';

const sendJson = (res, status, body) => {
  res.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET,POST,OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type, Authorization'
  });
  res.end(JSON.stringify(body));
};

const sendRedirect = (res, location) => {
  res.writeHead(302, {
    Location: location,
    'Access-Control-Allow-Origin': '*'
  });
  res.end();
};

const readJsonBody = (req) => new Promise((resolve, reject) => {
  let raw = '';
  req.on('data', (chunk) => {
    raw += chunk;
  });
  req.on('end', () => {
    if (!raw) {
      resolve({});
      return;
    }

    try {
      resolve(JSON.parse(raw));
    } catch {
      reject(new Error('Invalid JSON body'));
    }
  });
  req.on('error', reject);
});

const handlers = {
  async createPayPalOrder(req, res, body) {
    const amount = Number(body.amount || 0);
    const orderId = `LOCAL-PP-${Date.now().toString(36).toUpperCase()}`;
    const origin = req.headers.origin || frontendUrl;

    sendJson(res, 200, {
      orderId,
      approvalUrl: `${origin}/checkout-success?token=${encodeURIComponent(orderId)}`,
      amount,
      mode: 'local-mock'
    });
  },

  async capturePayPalPayment(_req, res) {
    const orderNumber = `ORD-${Date.now().toString(36).toUpperCase()}`;

    sendJson(res, 200, {
      success: true,
      order_number: orderNumber,
      paypal_transaction_id: `LOCAL-TXN-${Date.now().toString(36).toUpperCase()}`,
      mode: 'local-mock'
    });
  },

  async connectCRM(req, res, body) {
    const crmType = body.crm_type || 'crm';
    const origin = req.headers.origin || frontendUrl;

    sendJson(res, 200, {
      success: true,
      auth_url: `${origin}/CRMSettings?local_crm_connected=${encodeURIComponent(crmType)}`,
      message: `Local mock CRM auth for ${crmType}`,
      mode: 'local-mock'
    });
  },

  async testCRMConnection(_req, res, body) {
    sendJson(res, 200, {
      success: true,
      message: `Local connection test successful for ${body.crm_type || 'CRM'}`,
      mode: 'local-mock'
    });
  },

  async syncContactsToCRM(_req, res) {
    sendJson(res, 200, {
      success: true,
      message: 'Local sync completed',
      synced_count: 3,
      failed_count: 0,
      mode: 'local-mock'
    });
  },

  async syncContactToCRM(_req, res) {
    sendJson(res, 200, {
      success: true,
      message: 'Local single-contact sync completed',
      crm_record_id: `LOCAL-CRM-${Date.now().toString(36).toUpperCase()}`,
      mode: 'local-mock'
    });
  },

  async sendContactToCRM(_req, res) {
    sendJson(res, 200, {
      success: true,
      message: 'Local CRM webhook accepted',
      mode: 'local-mock'
    });
  }
};

const server = http.createServer(async (req, res) => {
  try {
    if (req.method === 'OPTIONS') {
      res.writeHead(204, {
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Methods': 'GET,POST,OPTIONS',
        'Access-Control-Allow-Headers': 'Content-Type, Authorization'
      });
      res.end();
      return;
    }

    const url = new URL(req.url, `http://${req.headers.host}`);

    if (url.pathname === '/health') {
      sendJson(res, 200, { ok: true, service: 'local-functions-server' });
      return;
    }

    if (url.pathname === '/trackQRScan') {
      const slug = url.searchParams.get('slug');
      const destination = slug
        ? `${frontendUrl}/PublicCard?slug=${encodeURIComponent(slug)}`
        : frontendUrl;

      sendRedirect(res, destination);
      return;
    }

    if (url.pathname.startsWith('/functions/')) {
      const functionName = url.pathname.replace('/functions/', '');
      const handler = handlers[functionName];

      if (!handler) {
        sendJson(res, 404, { error: `Function not found: ${functionName}` });
        return;
      }

      const body = req.method === 'POST' ? await readJsonBody(req) : {};
      await handler(req, res, body);
      return;
    }

    sendJson(res, 404, { error: 'Not found' });
  } catch (error) {
    sendJson(res, 500, { error: error.message || 'Internal server error' });
  }
});

server.listen(port, () => {
  console.log(`Local functions server running on http://localhost:${port}`);
});
