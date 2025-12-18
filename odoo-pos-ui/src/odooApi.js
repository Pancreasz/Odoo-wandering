// src/odooApi.js

export const odooCall = async (endpoint, params) => {
  const response = await fetch(endpoint, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      jsonrpc: '2.0',
      method: 'call',
      params: params,
      id: Math.floor(Math.random() * 1000), // Random ID for the request
    }),
  });

  const result = await response.json();
  if (result.error) {
    throw result.error;
  }
  return result.result;
};