export const INITIAL_SAVE_DATA = {
  user: {
    id: 'usr_momtook_01',
    name: 'Momtook',
    handle: '@mayormomtook',
    townName: 'Cedar Hollow',
    bio: 'Cooking Math',
    avatarId: 'avatar_base',
    joinedAt: 'Nov 2026',
    coins: 2500,
    todaySteps: 0,
    dailyGoal: 8000,
    totalSteps: 21400,
    streakDays: 2
  },
  inventory: [
    { instanceId: 'inv_1', itemId: 'bed_single_A' },
    { instanceId: 'inv_2', itemId: 'rug_oval_A' },
    { instanceId: 'inv_3', itemId: 'cactus_medium_A' },
    { instanceId: 'inv_4', itemId: 'couch_pillows' },
    { instanceId: 'inv_5', itemId: 'table_low' }
  ],
  wishlist: ['lamp_standing', 'bed_double_A'],
  placedItems: [],
  friends: [
    {
      id: 'usr_hana_02',
      name: 'Hana',
      handle: '@hanawalks',
      townName: 'Mossy Creek',
      bio: 'Chasing 10k steps & matcha',
      avatarId: 'avatar_f1',
      joinedAt: 'Oct 2026',
      stats: { totalSteps: 64200, streakDays: 9, roomsVisited: 14, itemsOwned: 12 },
      roomLayout: []
    },
    {
      id: 'usr_leo_03',
      name: 'Leo',
      handle: '@leostrolls',
      townName: 'Sunlit Pier',
      bio: 'Morning bus commuter',
      avatarId: 'avatar_f2',
      joinedAt: 'Nov 2026',
      stats: { totalSteps: 38900, streakDays: 4, roomsVisited: 7, itemsOwned: 8 },
      roomLayout: []
    },
    {
      id: 'usr_sora_04',
      name: 'Sora',
      handle: '@sorasteps',
      townName: 'Cloudberry Hill',
      bio: 'Collecting every plant',
      avatarId: 'avatar_f3',
      joinedAt: 'Nov 2026',
      stats: { totalSteps: 51300, streakDays: 6, roomsVisited: 11, itemsOwned: 10 },
      roomLayout: []
    }
  ],
  stationVisitors: [
    {
      visitorId: 'vis_kaito_01',
      name: 'Kaito',
      handle: '@kaitodrift',
      townName: 'Breeze Station',
      bio: 'Walking between lectures',
      avatarId: 'avatar_f2',
      source: 'Nearby Crossing',
      metAt: Date.now() - 1000 * 60 * 45,
      expiresAt: Date.now() + 1000 * 60 * 60 * 23,
      roomLayout: []
    },
    {
      visitorId: 'vis_mira_02',
      name: 'Mira',
      handle: '@miratrail',
      townName: 'Pebble Brook',
      bio: 'Evening park loops',
      avatarId: 'avatar_f1',
      source: 'Geohash Cell',
      metAt: Date.now() - 1000 * 60 * 180,
      expiresAt: Date.now() + 1000 * 60 * 60 * 21,
      roomLayout: []
    }
  ]
};