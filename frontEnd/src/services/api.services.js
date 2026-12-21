
const API_BASE =
  window.location.hostname === 'localhost' ||
  window.location.hostname === '127.0.0.1'
    ? 'http://localhost:8080'
    : 'https://resumely-ats-score.onrender.com';

// ==========================================
// COMMON API REQUEST FUNCTION
// ==========================================

async function request(path, options = {}) {
  // Normalize URL to prevent double slashes
  const url = path.startsWith('http')
    ? path
    : `${API_BASE.replace(/\/+$/, '')}/${path.replace(/^\/+/, '')}`;

  let response;

  try {
    response = await fetch(url, options);
  } catch (error) {
    console.error('Network Error:', error);

    throw new Error(
      `Unable to reach the server at ${url}. Please check your internet connection or backend server.`
    );
  }

  // ==========================================
  // HANDLE API RESPONSE
  // ==========================================

  const contentType = response.headers.get('content-type') || '';

  let data = {};

  if (response.status !== 204) {
    if (contentType.includes('application/json')) {
      try {
        data = await response.json();
      } catch (error) {
        console.error('JSON Parsing Error:', error);
        data = {};
      }
    } else {
      const message = await response.text();
      data = message ? { error: message } : {};
    }
  }

  // ==========================================
  // HANDLE API ERRORS
  // ==========================================

  if (!response.ok) {
    const error = new Error(
      data.error ||
      data.message ||
      `Request failed with status ${response.status}`
    );

    error.status = response.status;
    error.data = data;

    console.error('API Error:', {
      url,
      status: response.status,
      data
    });

    throw error;
  }

  return data;
}

// ==========================================
// AUTHENTICATION API
// ==========================================

export async function authenticateApi(mode, credentials) {
  return await request(`/api/auth/${mode}`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(credentials)
  });
}

// ==========================================
// RESUME ANALYSIS API
// ==========================================

export async function analyzeResumeApi(
  token,
  resume,
  jobDescription,
  file
) {
  const body = new FormData();

  body.append('text', resume);
  body.append('jobDescription', jobDescription);

  if (file) {
    body.append('resume', file);
  }

  return await request('/api/analyze', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${token}`
    },
    body
  });
}

// ==========================================
// GET ALL ANALYSES HISTORY
// ==========================================

export async function getAnalysesHistoryApi(token) {
  return await request('/api/analyses', {
    method: 'GET',
    headers: {
      Authorization: `Bearer ${token}`
    }
  });
}

// ==========================================
// GET SINGLE ANALYSIS BY ID
// ==========================================

export async function getAnalysisByIdApi(token, id) {
  return await request(`/api/analyses/${id}`, {
    method: 'GET',
    headers: {
      Authorization: `Bearer ${token}`
    }
  });
}
