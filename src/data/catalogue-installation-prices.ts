import pricing from './service-pricing.json';
import thermal from './thermal-landing-copy.json';

const glass = pricing.groups.find(group => group.id === 'decal-mo');
const plainFrosted = glass?.rows.find(([name]) => name === 'Decal mờ trơn')?.[1];
const reflectiveFilm = thermal.pricing.rows.find(([name]) => name === 'Phim phản quang phổ thông')?.[4];

export const catalogueInstallationPrices: Partial<Record<string, string>> = {
  'decal-mo-dan-kinh': plainFrosted && `Từ ${plainFrosted.split(' – ')[0]}đ/m² theo nhóm`,
  'phim-cach-nhiet': reflectiveFilm && `Từ ${reflectiveFilm.split(' – ')[0]}đ/m² theo nhóm`,
};
