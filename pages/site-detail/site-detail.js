const { sites } = require('../../data/sites');

Page({
  data: {
    detail: null
  },
  onLoad(options) {
    const detail = sites.find((item) => item.id === options.id) || sites[0];
    this.setData({ detail });
    wx.setNavigationBarTitle({
      title: `${detail.name}｜历史点位详情`
    });
  }
});
