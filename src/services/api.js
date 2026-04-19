const BASE_URL = 'https://api.tvmaze.com';
export const SHOW_IDS = { dexter: 161 };

// 1. Show Bilgisi (HomePage için)
export const fetchShowInfo = async (showId) => {
  const response = await fetch(`${BASE_URL}/shows/${showId}`);
  if (!response.ok) throw new Error('Failed to fetch show info');
  return response.json();
};

// 2. Sezon Listesi (SeasonsPage ve EpisodesPage için)
export const fetchSeasons = async (showId) => {
  const response = await fetch(`${BASE_URL}/shows/${showId}/seasons`);
  if (!response.ok) throw new Error('Failed to fetch seasons');
  return response.json();
};

// 3. Belirli Bir Sezonun Bölümleri (EpisodesPage için)
export const fetchEpisodesBySeason = async (seasonId) => {
  const response = await fetch(`${BASE_URL}/seasons/${seasonId}/episodes`);
  if (!response.ok) throw new Error('Failed to fetch episodes for this season');
  return response.json();
};

// 4. Tüm Bölümler (SearchPage için)
export const fetchAllEpisodes = async (showId) => {
  const response = await fetch(`${BASE_URL}/shows/${showId}/episodes`);
  if (!response.ok) throw new Error('Failed to fetch all episodes');
  return response.json();
};

// 5. Tek Bir Bölüm Detayı (EpisodeDetailPage için)
export const fetchEpisodeById = async (id) => {
  const response = await fetch(`${BASE_URL}/episodes/${id}`);
  if (!response.ok) throw new Error('Failed to fetch episode details');
  return response.json();
};

// 6. Oyuncu Kadrosu (CastPage için)
export const fetchCast = async (showId) => {
  const response = await fetch(`${BASE_URL}/shows/${showId}/cast`);
  if (!response.ok) throw new Error('Failed to fetch cast');
  return response.json();
};

// 7. HTML Temizleyici (Kartlar ve Detaylar için)
export const stripHtml = (html) => {
  if (!html) return 'No description available.';
  return html.replace(/<[^>]*>?/gm, '');
};