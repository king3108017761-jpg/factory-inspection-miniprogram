// pages/mine/mine.js
var store = require('../../utils/store.js');

Page({
  data: { factory: '', user: '', stats: {} },

  onShow: function () {
    var data = store.getAll();
    this.setData({ factory: data.factory, user: data.currentUser, stats: store.getStats() });
  },

  goAnomaly: function () { wx.navigateTo({ url: '/pages/anomaly/anomaly' }); },
  goAdmin: function () { wx.navigateTo({ url: '/pages/admin/admin' }); },
  goRecords: function () { wx.switchTab({ url: '/pages/records/records' }); },

  reset: function () {
    wx.showModal({
      title: '重置演示数据',
      content: '将清空本机缓存并恢复初始演示数据，确定吗？',
      success: function (res) {
        if (res.confirm) {
          store.resetDemo();
          wx.showToast({ title: '已重置', icon: 'success' });
        }
      }
    });
  }
});
