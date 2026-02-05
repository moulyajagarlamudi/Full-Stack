const axios = require('axios');
const cheerio = require('cheerio');

/**
 * Fetches the title from a given URL
 * @param {string} url - The URL to fetch the title from
 * @returns {Promise<string>} - The page title or the URL if fetching fails
 */
async function fetchPageTitle(url) {
    try {
        const response = await axios.get(url, {
            timeout: 5000,
            headers: {
                'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'
            }
        });

        const $ = cheerio.load(response.data);
        const title = $('title').text().trim();

        return title || url;
    } catch (error) {
        console.error('Error fetching page title:', error.message);
        return url;
    }
}

module.exports = { fetchPageTitle };
