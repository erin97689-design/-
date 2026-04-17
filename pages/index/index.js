const { recommendedTopics } = require('../../data/exhibitions');

Page({
  data: {
    quickEntries: [
      { title: '进入数字展厅', route: '/pages/exhibition/exhibition' },
      { title: '查看地图导览', route: '/pages/map/map' },
      { title: '浏览报刊档案', route: '/pages/newspaper/newspaper' },
      { title: '打开今昔对照', route: '/pages/hall-compare/hall-compare' }
    ],
    recommendedTopics
  },
  goPage(e) {
    wx.navigateTo({ url: e.currentTarget.dataset.route });
  }
});
