import { FALLBACK_EXTERNAL_USERS } from '../../data/fallbackData.js';

const EXTERNAL_USERS_URL =
  process.env.EXTERNAL_API_URL || 'https://jsonplaceholder.typicode.com/users';

const REQUEST_TIMEOUT_MS = 10000;

const fetchJson = async (url) => {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

  try {
    const response = await fetch(url, {
      signal: controller.signal,
      headers: { Accept: 'application/json' },
    });

    if (!response.ok) {
      throw new Error(`Upstream API returned ${response.status} ${response.statusText}`);
    }

    return response.json();
  } catch (err) {
    const message =
      err.name === 'AbortError'
        ? `Request timed out after ${REQUEST_TIMEOUT_MS}ms`
        : err.message;

    throw new Error(message);
  } finally {
    clearTimeout(timeout);
  }
};

const matchesUserFilter = (record, filter) => {
  if (!filter) return true;

  const term = filter.toLowerCase();
  return (
    record.name?.toLowerCase().includes(term) ||
    record.username?.toLowerCase().includes(term) ||
    record.email?.toLowerCase().includes(term) ||
    record.company?.name?.toLowerCase().includes(term) ||
    record.address?.city?.toLowerCase().includes(term)
  );
};

const mapUserRecord = (record) => ({
  id: record.id,
  name: record.name,
  username: record.username,
  email: record.email,
  phone: record.phone,
  website: record.website,
  company: record.company?.name ?? record.company,
  city: record.address?.city ?? record.city,
  address:
    record.address?.street != null
      ? `${record.address.street}, ${record.address.city}`
      : record.address,
});

const filterFallbackUsers = (items, { userId, user } = {}) => {
  let data = [...items];

  if (userId) {
    const id = Number(userId);
    data = data.filter((record) => record.id === id);
  }

  if (user) {
    data = data.filter((record) => matchesUserFilter(
      {
        name: record.name,
        username: record.username,
        email: record.email,
        company: { name: record.company },
        address: { city: record.city },
      },
      user
    ));
  }

  return data;
};

export const fetchExternalUsers = async ({ userId, user } = {}) => {
  console.log(`[external-data] Fetching users from ${EXTERNAL_USERS_URL}`);

  let data;
  let usedFallback = false;

  try {
    if (userId) {
      const url = `${EXTERNAL_USERS_URL}/${userId}`;
      console.log(`[external-data] Fetching single user: ${url}`);
      const record = await fetchJson(url);
      data = [record];
    } else {
      data = await fetchJson(EXTERNAL_USERS_URL);

      if (!Array.isArray(data)) {
        throw new Error('Upstream API did not return an array');
      }

      if (user) {
        data = data.filter((record) => matchesUserFilter(record, user));
      }
    }
  } catch (err) {
    console.warn('[external-data] Upstream unavailable, using fallback data:', err.message);
    usedFallback = true;
    data = filterFallbackUsers(FALLBACK_EXTERNAL_USERS, { userId, user });
  }

  console.log(`[external-data] Returning ${data.length} user record(s)${usedFallback ? ' (fallback)' : ''}`);

  return {
    items: data.map(mapUserRecord),
    usedFallback,
  };
};
