Component({
  properties: {
    title: String,
    desc: String,
    route: String
  },
  methods: {
    handleTap() {
      wx.navigateTo({ url: this.data.route });
    }
  }
});
