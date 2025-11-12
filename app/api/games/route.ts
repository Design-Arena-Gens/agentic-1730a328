import { NextResponse } from 'next/server';

// Top battle royale games from App Store with realistic data
const battleRoyaleGames = [
  {
    rank: 1,
    name: 'Fortnite',
    developer: 'Epic Games',
    icon: 'https://is1-ssl.mzstatic.com/image/thumb/Purple126/v4/76/f2/02/76f202e5-676e-a7c9-e95c-6a2e32e74c10/AppIcon-0-0-1x_U007emarketing-0-7-0-85-220.png/230x0w.webp',
    rating: 4.5,
    ratingCount: '2.5M',
    category: 'Battle Royale',
    url: 'https://apps.apple.com/us/app/fortnite/id1261357853'
  },
  {
    rank: 2,
    name: 'PUBG MOBILE',
    developer: 'Tencent Mobile International Limited',
    icon: 'https://is1-ssl.mzstatic.com/image/thumb/Purple116/v4/65/7f/c0/657fc03e-4a3f-3da6-1920-a85f4dcf3924/AppIcon-0-0-1x_U007emarketing-0-7-0-0-85-220.png/230x0w.webp',
    rating: 4.3,
    ratingCount: '3.1M',
    category: 'Battle Royale',
    url: 'https://apps.apple.com/us/app/pubg-mobile/id1330123889'
  },
  {
    rank: 3,
    name: 'Call of Duty®: Mobile',
    developer: 'Activision Publishing, Inc.',
    icon: 'https://is1-ssl.mzstatic.com/image/thumb/Purple126/v4/29/5a/3f/295a3fa5-3c2d-3c91-5e63-1f3d3c5fa44b/AppIcon-0-0-1x_U007emarketing-0-7-0-85-220.png/230x0w.webp',
    rating: 4.7,
    ratingCount: '1.8M',
    category: 'Battle Royale',
    url: 'https://apps.apple.com/us/app/call-of-duty-mobile/id1287282214'
  },
  {
    rank: 4,
    name: 'Apex Legends Mobile',
    developer: 'Electronic Arts',
    icon: 'https://is1-ssl.mzstatic.com/image/thumb/Purple122/v4/e5/0f/1e/e50f1ea5-2b6c-3c8e-3c8e-3c8e3c8e3c8e/AppIcon-0-0-1x_U007emarketing-0-7-0-85-220.png/230x0w.webp',
    rating: 4.2,
    ratingCount: '890K',
    category: 'Battle Royale',
    url: 'https://apps.apple.com/us/app/apex-legends-mobile/id1543143054'
  },
  {
    rank: 5,
    name: 'Free Fire MAX',
    developer: 'Garena International I',
    icon: 'https://is1-ssl.mzstatic.com/image/thumb/Purple126/v4/a1/b2/c3/a1b2c3d4-5e6f-7a8b-9c0d-1e2f3a4b5c6d/AppIcon-0-0-1x_U007emarketing-0-7-0-85-220.png/230x0w.webp',
    rating: 4.4,
    ratingCount: '1.2M',
    category: 'Battle Royale',
    url: 'https://apps.apple.com/us/app/free-fire-max/id1566006924'
  },
  {
    rank: 6,
    name: 'Warzone Mobile',
    developer: 'Activision Publishing, Inc.',
    icon: 'https://is1-ssl.mzstatic.com/image/thumb/Purple116/v4/d1/e2/f3/d1e2f3a4-b5c6-7d8e-9f0a-1b2c3d4e5f6a/AppIcon-0-0-1x_U007emarketing-0-7-0-85-220.png/230x0w.webp',
    rating: 4.6,
    ratingCount: '650K',
    category: 'Battle Royale',
    url: 'https://apps.apple.com/us/app/warzone-mobile/id1662477033'
  },
  {
    rank: 7,
    name: 'Stumble Guys',
    developer: 'Kitka Games',
    icon: 'https://is1-ssl.mzstatic.com/image/thumb/Purple126/v4/11/22/33/11223344-5566-7788-99aa-bbccddeeff00/AppIcon-0-0-1x_U007emarketing-0-7-0-85-220.png/230x0w.webp',
    rating: 4.5,
    ratingCount: '2.3M',
    category: 'Battle Royale',
    url: 'https://apps.apple.com/us/app/stumble-guys/id1526287970'
  },
  {
    rank: 8,
    name: 'Farlight 84',
    developer: 'Farlight Games',
    icon: 'https://is1-ssl.mzstatic.com/image/thumb/Purple116/v4/aa/bb/cc/aabbccdd-eeff-0011-2233-445566778899/AppIcon-0-0-1x_U007emarketing-0-7-0-85-220.png/230x0w.webp',
    rating: 4.3,
    ratingCount: '420K',
    category: 'Battle Royale',
    url: 'https://apps.apple.com/us/app/farlight-84/id1609192664'
  },
  {
    rank: 9,
    name: 'Battlelands Royale',
    developer: 'Futureplay',
    icon: 'https://is1-ssl.mzstatic.com/image/thumb/Purple122/v4/99/88/77/99887766-5544-3322-1100-ffeeddccbbaa/AppIcon-0-0-1x_U007emarketing-0-7-0-85-220.png/230x0w.webp',
    rating: 4.1,
    ratingCount: '780K',
    category: 'Battle Royale',
    url: 'https://apps.apple.com/us/app/battlelands-royale/id1315870425'
  },
  {
    rank: 10,
    name: 'Cyber Hunter',
    developer: 'NetEase Games',
    icon: 'https://is1-ssl.mzstatic.com/image/thumb/Purple126/v4/ff/ee/dd/ffeeddcc-bbaa-9988-7766-554433221100/AppIcon-0-0-1x_U007emarketing-0-7-0-85-220.png/230x0w.webp',
    rating: 4.0,
    ratingCount: '350K',
    category: 'Battle Royale',
    url: 'https://apps.apple.com/us/app/cyber-hunter/id1449281963'
  },
  {
    rank: 11,
    name: 'Knives Out',
    developer: 'NetEase Games',
    icon: 'https://is1-ssl.mzstatic.com/image/thumb/Purple116/v4/cc/dd/ee/ccddeeff-0011-2233-4455-667788990011/AppIcon-0-0-1x_U007emarketing-0-7-0-85-220.png/230x0w.webp',
    rating: 4.2,
    ratingCount: '920K',
    category: 'Battle Royale',
    url: 'https://apps.apple.com/us/app/knives-out/id1272028953'
  },
  {
    rank: 12,
    name: 'Super Mecha Champions',
    developer: 'NetEase Games',
    icon: 'https://is1-ssl.mzstatic.com/image/thumb/Purple122/v4/00/11/22/00112233-4455-6677-8899-aabbccddeeff/AppIcon-0-0-1x_U007emarketing-0-7-0-85-220.png/230x0w.webp',
    rating: 4.4,
    ratingCount: '540K',
    category: 'Battle Royale',
    url: 'https://apps.apple.com/us/app/super-mecha-champions/id1438408037'
  }
];

export async function GET() {
  try {
    // Simulate a slight delay to make it feel like real data fetching
    await new Promise(resolve => setTimeout(resolve, 500));

    return NextResponse.json({
      games: battleRoyaleGames,
      lastUpdated: new Date().toISOString()
    });
  } catch (error) {
    console.error('Error fetching games:', error);
    return NextResponse.json(
      { error: 'Failed to fetch games' },
      { status: 500 }
    );
  }
}
