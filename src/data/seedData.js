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
    { instanceId: 'inv_1', itemId: 'Bed_Blue' },
    { instanceId: 'inv_2', itemId: 'Shoe_Rack' },
    { instanceId: 'inv_3', itemId: 'Table_Round' },
    { instanceId: 'inv_4', itemId: 'Cushioned_chair' },
    { instanceId: 'inv_5', itemId: 'Lamp_big' }
  ],
  wishlist: ['Cozy_Table', 'Shoe_Rack_Withpot'],
  placedItems: [],
  friends: [
    {
      id: 'usr_tom_nook',
      name: 'Tom nook',
      handle: '@tomnook',
      townName: 'Nook Meadow',
      bio: 'Always counting bells & steps',
      avatarId: 'avatar_f1',
      joinedAt: 'Oct 2026',
      stats: { totalSteps: 64200, streakDays: 9, roomsVisited: 14, itemsOwned: 12 },
      roomLayout: [
        { instanceId: 'tn_1', itemId: 'Bed_Blue', rotation: 0, col: 1, row: 0 },
        { instanceId: 'tn_2', itemId: 'Shoe_Rack_Withpot', rotation: 0, col: 6, row: 0 },
        { instanceId: 'tn_3', itemId: 'Lamp_big', rotation: 0, col: 0, row: 4 },
        { instanceId: 'tn_4', itemId: 'Cozy_Table', rotation: 0, col: 4, row: 4 },
        { instanceId: 'tn_5', itemId: 'Cushioned_chair', rotation: 0, col: 7, row: 4 }
      ]
    },
    {
      id: 'usr_jason_todd',
      name: 'Jason todd',
      handle: '@jasontodd',
      townName: 'Red Hood Ridge',
      bio: 'Late night city patrols',
      avatarId: 'avatar_f2',
      joinedAt: 'Nov 2026',
      stats: { totalSteps: 52800, streakDays: 7, roomsVisited: 9, itemsOwned: 10 },
      roomLayout: [
        { instanceId: 'jt_1', itemId: 'Bed_Blue', rotation: 1, col: 0, row: 1 },
        { instanceId: 'jt_2', itemId: 'Shoe_Rack', rotation: 0, col: 4, row: 0 },
        { instanceId: 'jt_3', itemId: 'Table_Round', rotation: 0, col: 5, row: 4 },
        { instanceId: 'jt_4', itemId: 'Cushioned_chair', rotation: 0, col: 8, row: 4 },
        { instanceId: 'jt_5', itemId: 'Lamp_big', rotation: 0, col: 0, row: 6 }
      ]
    },
    {
      id: 'usr_isabelle',
      name: 'Isabelle',
      handle: '@isabelle',
      townName: 'Sunlit Square',
      bio: 'Morning announcements & tea',
      avatarId: 'avatar_f3',
      joinedAt: 'Oct 2026',
      stats: { totalSteps: 71300, streakDays: 12, roomsVisited: 16, itemsOwned: 14 },
      roomLayout: [
        { instanceId: 'is_1', itemId: 'Lamp_big', rotation: 0, col: 0, row: 0 },
        { instanceId: 'is_2', itemId: 'Bed_Blue', rotation: 0, col: 2, row: 0 },
        { instanceId: 'is_3', itemId: 'Shoe_Rack_Withpot', rotation: 0, col: 7, row: 0 },
        { instanceId: 'is_4', itemId: 'Cozy_Table', rotation: 0, col: 3, row: 5 },
        { instanceId: 'is_5', itemId: 'Cushioned_chair', rotation: 0, col: 6, row: 5 },
        { instanceId: 'is_6', itemId: 'Cushioned_chair', rotation: 0, col: 3, row: 8 }
      ]
    },
    
    {
      id: 'usr_dick_grayson',
      name: 'Dick Grayson',
      handle: '@nightwing',
      townName: 'Bludhaven Pier',
      bio: 'Rooftop cardio every dawn',
      avatarId: 'avatar_f2',
      joinedAt: 'Nov 2026',
      stats: { totalSteps: 59400, streakDays: 8, roomsVisited: 11, itemsOwned: 9 },
      roomLayout: [
        { instanceId: 'dg_1', itemId: 'Bed_Blue', rotation: 1, col: 0, row: 2 },
        { instanceId: 'dg_2', itemId: 'Shoe_Rack', rotation: 0, col: 4, row: 0 },
        { instanceId: 'dg_3', itemId: 'Lamp_big', rotation: 0, col: 8, row: 0 },
        { instanceId: 'dg_4', itemId: 'Table_Round', rotation: 0, col: 5, row: 4 }
      ]
    },
    {
      id: 'usr_harvey',
      name: 'Harvey',
      handle: '@harvey',
      townName: 'Willow Cabin',
      bio: 'Two sides to every trail',
      avatarId: 'avatar_f1',
      joinedAt: 'Nov 2026',
      stats: { totalSteps: 41200, streakDays: 5, roomsVisited: 6, itemsOwned: 8 },
      roomLayout: [
        { instanceId: 'hv_1', itemId: 'Bed_Blue', rotation: 0, col: 1, row: 1 },
        { instanceId: 'hv_2', itemId: 'Lamp_big', rotation: 0, col: 6, row: 1 },
        { instanceId: 'hv_3', itemId: 'Shoe_Rack_Withpot', rotation: 1, col: 0, row: 5 },
        { instanceId: 'hv_4', itemId: 'Cozy_Table', rotation: 0, col: 5, row: 5 },
        { instanceId: 'hv_5', itemId: 'Cushioned_chair', rotation: 0, col: 8, row: 5 }
      ]
    },
    {
      id: 'usr_bane',
      name: 'Bane',
      handle: '@bane',
      townName: 'Iron Peak',
      bio: 'Heavy steps only',
      avatarId: 'avatar_f2',
      joinedAt: 'Nov 2026',
      stats: { totalSteps: 48600, streakDays: 6, roomsVisited: 4, itemsOwned: 7 },
      roomLayout: [
        { instanceId: 'bn_1', itemId: 'Bed_Blue', rotation: 0, col: 0, row: 0 },
        { instanceId: 'bn_2', itemId: 'Shoe_Rack', rotation: 0, col: 5, row: 0 },
        { instanceId: 'bn_3', itemId: 'Lamp_big', rotation: 0, col: 9, row: 0 },
        { instanceId: 'bn_4', itemId: 'Table_Round', rotation: 0, col: 4, row: 5 }
      ]
    },
    {
      id: 'usr_daisy',
      name: 'Daisy',
      handle: '@daisy',
      townName: 'Petal Brook',
      bio: 'Wildflower walks & cozy corners',
      avatarId: 'avatar_f3',
      joinedAt: 'Oct 2026',
      stats: { totalSteps: 55100, streakDays: 10, roomsVisited: 13, itemsOwned: 11 },
      roomLayout: [
        { instanceId: 'ds_1', itemId: 'Bed_Blue', rotation: 1, col: 0, row: 0 },
        { instanceId: 'ds_2', itemId: 'Shoe_Rack_Withpot', rotation: 0, col: 4, row: 0 },
        { instanceId: 'ds_3', itemId: 'Cozy_Table', rotation: 0, col: 4, row: 4 },
        { instanceId: 'ds_4', itemId: 'Cushioned_chair', rotation: 0, col: 7, row: 4 },
        { instanceId: 'ds_5', itemId: 'Lamp_big', rotation: 0, col: 0, row: 5 }
      ]
    },
    {
      id: 'usr_wei_wu',
      name: 'Wei Wu',
      handle: '@weiwu',
      townName: 'Cloud Recess',
      bio: 'Evening flute & bamboo paths',
      avatarId: 'avatar_f1',
      joinedAt: 'Nov 2026',
      stats: { totalSteps: 61900, streakDays: 8, roomsVisited: 12, itemsOwned: 10 },
      roomLayout: [
        { instanceId: 'ww_1', itemId: 'Bed_Blue', rotation: 0, col: 1, row: 0 },
        { instanceId: 'ww_2', itemId: 'Shoe_Rack_Withpot', rotation: 0, col: 6, row: 0 },
        { instanceId: 'ww_3', itemId: 'Table_Round', rotation: 0, col: 2, row: 5 },
        { instanceId: 'ww_4', itemId: 'Cushioned_chair', rotation: 0, col: 5, row: 5 },
        { instanceId: 'ww_5', itemId: 'Lamp_big', rotation: 0, col: 8, row: 4 }
      ]
    },
    {
      id: 'usr_fred',
      name: 'Fred',
      handle: '@fred',
      townName: 'Maple Crossing',
      bio: 'Mystery walks with friends',
      avatarId: 'avatar_f2',
      joinedAt: 'Nov 2026',
      stats: { totalSteps: 37400, streakDays: 3, roomsVisited: 8, itemsOwned: 9 },
      roomLayout: [
        { instanceId: 'fr_1', itemId: 'Bed_Blue', rotation: 1, col: 0, row: 1 },
        { instanceId: 'fr_2', itemId: 'Lamp_big', rotation: 0, col: 4, row: 0 },
        { instanceId: 'fr_3', itemId: 'Shoe_Rack', rotation: 1, col: 0, row: 6 },
        { instanceId: 'fr_4', itemId: 'Cozy_Table', rotation: 0, col: 5, row: 3 },
        { instanceId: 'fr_5', itemId: 'Cushioned_chair', rotation: 0, col: 5, row: 6 }
      ]
    },
    {
      id: 'usr_arthur_doyle',
      name: 'Arthur Doyle',
      handle: '@arthurdoyle',
      townName: 'Baker Street',
      bio: 'Observing every detail on foot',
      avatarId: 'avatar_f1',
      joinedAt: 'Oct 2026',
      stats: { totalSteps: 44700, streakDays: 5, roomsVisited: 10, itemsOwned: 11 },
      roomLayout: [
        { instanceId: 'ad_1', itemId: 'Lamp_big', rotation: 0, col: 0, row: 0 },
        { instanceId: 'ad_2', itemId: 'Bed_Blue', rotation: 0, col: 2, row: 0 },
        { instanceId: 'ad_3', itemId: 'Shoe_Rack', rotation: 0, col: 7, row: 0 },
        { instanceId: 'ad_4', itemId: 'Table_Round', rotation: 0, col: 3, row: 4 },
        { instanceId: 'ad_5', itemId: 'Cushioned_chair', rotation: 0, col: 6, row: 4 }
      ]
    }
  ],
  stationVisitors: []
};
