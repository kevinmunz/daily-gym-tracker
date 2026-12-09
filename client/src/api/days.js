const BASE_URL = '/api/days';

async function request(url, options) {
  const res = await fetch(url, options);
  if (!res.ok) {
    throw new Error(`Request failed with status ${res.status}`);
  }
  return res;
}

export async function fetchMarkedDays(year) {
  const res = await request(`${BASE_URL}?year=${year}`);
  return res.json();
}

export async function markDay(dateKey) {
  await request(`${BASE_URL}/${dateKey}`, { method: 'PUT' });
}

export async function unmarkDay(dateKey) {
  await request(`${BASE_URL}/${dateKey}`, { method: 'DELETE' });
}
