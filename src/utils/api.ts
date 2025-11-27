import Papa from 'papaparse';
import type { Restaurant, Vote, RestaurantWithVotes } from '../types';

// Replace these with your actual Google Sheets CSV export URLs
const PLACES_SHEET_URL = 'https://docs.google.com/spreadsheets/d/1EgZBr9A2KbcLIXhSakHBWZyKZf3EdMUtLigtK6VIa_8/gviz/tq?tqx=out:csv&gid=0';
const VOTES_SHEET_URL = 'https://docs.google.com/spreadsheets/d/19J365RJnQnbzUbPzFCuEan3NslIgFByUavaaFg_Vwtw/gviz/tq?tqx=out:csv&gid=641431733';

// Fallback data for demo purposes (in case Google Sheet is not published or empty)
const FALLBACK_RESTAURANTS: Restaurant[] = [
    {
        id: 'restaurant-1',
        name: '韭菜臭豆腐',
        description: '鳳林必吃的在地美味，外酥內嫩的臭豆腐配上獨特韭菜醬，是老闆娘的家傳秘方',
        category: '台式小吃',
        mapLink: 'https://maps.app.goo.gl/htPPNsk9DEhfnnZD8',
        isOwnerChoice: true,
        lat: 23.7445,
        lng: 121.4500
    },
    {
        id: 'restaurant-2',
        name: '明新冰果店',
        description: '超過50年的老字號，招牌花生冰磚和手工粉粿是夏日消暑聖品，林懷民也愛的好味道',
        category: '冰品甜點',
        mapLink: 'https://maps.app.goo.gl/htPPNsk9DEhfnnZD8',
        isOwnerChoice: true,
        lat: 23.7460,
        lng: 121.4520
    },
    {
        id: 'restaurant-3',
        name: '滿妹豬腳',
        description: '軟嫩入味的滷豬腳配上香Q米飯，客家滷汁香氣四溢，是在地人從小吃到大的好味道',
        category: '客家料理',
        mapLink: 'https://maps.app.goo.gl/htPPNsk9DEhfnnZD8',
        isOwnerChoice: true,
        lat: 23.7430,
        lng: 121.4480
    },
    {
        id: 'restaurant-4',
        name: '美好花生',
        description: '返鄉青年打造的藝術空間，手工花生湯溫暖人心，每一顆花生都是用心挑選',
        category: '甜品飲料',
        mapLink: 'https://maps.app.goo.gl/htPPNsk9DEhfnnZD8',
        isOwnerChoice: true,
        lat: 23.7480,
        lng: 121.4550
    },
    {
        id: 'restaurant-5',
        name: '長橋米粉',
        description: '在地60年老店，現炒米粉和滷味是招牌，老闆堅持手工製作每一份餐點',
        category: '麵食小吃',
        mapLink: 'https://maps.app.goo.gl/htPPNsk9DEhfnnZD8',
        isOwnerChoice: false,
        lat: 23.7410,
        lng: 121.4450
    }
];

export async function fetchRestaurants(): Promise<Restaurant[]> {
    try {
        const response = await fetch(PLACES_SHEET_URL);
        if (!response.ok) throw new Error('Network response was not ok');
        const csvText = await response.text();

        return new Promise((resolve) => {
            Papa.parse(csvText, {
                header: true,
                skipEmptyLines: true,
                complete: (results) => {
                    const restaurants: Restaurant[] = results.data.map((row: any, index: number) => ({
                        id: row.id || `restaurant-${index}`,
                        name: row.name || row.Name || '',
                        description: row.description || row.Description || '',
                        category: row.category || row.Category || '美食',
                        mapLink: row.mapLink || row.MapLink || '',
                        isOwnerChoice: (row.isOwnerChoice || row.IsOwnerChoice || '').toUpperCase() === 'TRUE',
                        imageURL: row.imageURL || row.ImageURL || '',
                        // Default to Fenglin center if missing (should be updated in CSV)
                        lat: parseFloat(row.lat) || 23.7445 + (Math.random() * 0.02 - 0.01),
                        lng: parseFloat(row.lng) || 121.4500 + (Math.random() * 0.02 - 0.01),
                    }));

                    // If no data parsed, use fallback
                    if (restaurants.length === 0) {
                        console.warn('No restaurants found in CSV, using fallback data');
                        resolve(FALLBACK_RESTAURANTS);
                    } else {
                        resolve(restaurants);
                    }
                },
                error: (error: any) => {
                    console.error('CSV Parse Error:', error);
                    resolve(FALLBACK_RESTAURANTS);
                },
            });
        });
    } catch (error: any) {
        console.error('Error fetching restaurants:', error);
        return FALLBACK_RESTAURANTS;
    }
}

export async function fetchVotes(): Promise<Vote[]> {
    try {
        const response = await fetch(VOTES_SHEET_URL);
        const csvText = await response.text();

        return new Promise((resolve, reject) => {
            Papa.parse(csvText, {
                header: true,
                skipEmptyLines: true,
                complete: (results) => {
                    const votes: Vote[] = results.data.map((row: any) => ({
                        timestamp: row.timestamp || row.Timestamp || '',
                        restaurantName: row.restaurantName || row.RestaurantName || '',
                        voterName: row.voterName || row.VoterName || '',
                    }));
                    resolve(votes);
                },
                error: (error: any) => reject(error),
            });
        });
    } catch (error: any) {
        console.error('Error fetching votes:', error);
        return [];
    }
}

export function mergeRestaurantsWithVotes(
    restaurants: Restaurant[],
    votes: Vote[]
): RestaurantWithVotes[] {
    const voteCounts = votes.reduce((acc, vote) => {
        acc[vote.restaurantName] = (acc[vote.restaurantName] || 0) + 1;
        return acc;
    }, {} as Record<string, number>);

    return restaurants.map((restaurant) => ({
        ...restaurant,
        voteCount: voteCounts[restaurant.name] || 0,
    }));
}
