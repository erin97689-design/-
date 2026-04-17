const { sites } = require('../../data/sites');

Page({
  data: {
    sites,
    fakeMarks: [
      { left: '18%', top: '38%', text: 'A' },
      { left: '50%', top: '52%', text: 'B' },
      { left: '72%', top: '34%', text: 'C' },
      { left: '38%', top: '70%', text: 'D' }
    ]
  },
  goDetail(e) {
    wx.navigateTo({
      url: `/pages/site-detail/site-detail?id=${e.currentTarget.dataset.id}`
    });
  }
});
