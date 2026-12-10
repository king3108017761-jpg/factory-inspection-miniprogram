// pages/index/index.js
var store = require('../../utils/store.js');

Page({
  data: { factory: '', stats: {}, tasks: [], devices: [] },

  onShow: function () { this.refresh(); },

  refresh: function () {
    var stats = store.getStats();
    var tasks = store.getTodayTasks().map(function (t) {
      return {
        id: t.device.id, name: t.device.name, workshop: t.device.workshop,
        location: t.device.location, status: t.device.status, done: t.done,
        result: t.record ? t.record.result : ''
      };
    });
    var devices = store.getDevices().map(function (d) {
      return {
        id: d.id, name: d.name, workshop: d.workshop, status: d.status,
        statusClass: d.status === '运行' ? 'tag-run' : (d.status === '维修' ? 'tag-fix' : 'tag-idle')
      };
    });
    this.setData({ factory: store.getAll().factory, stats: stats, tasks: tasks, devices: devices });
  },

  goInspect: function (e) {
    var id = e.currentTarget.dataset.id;
    var done = e.currentTarget.dataset.done;
    if (done) {
      wx.showToast({ title: '今日已点检', icon: 'none' });
      return;
    }
    wx.navigateTo({ url: '/pages/inspect/inspect?deviceId=' + id });
  },

  goScan: function () { wx.switchTab({ url: '/pages/scan/scan' }); },
  goAnomaly: function () { wx.navigateTo({ url: '/pages/anomaly/anomaly' }); },
  goAdmin: function () { wx.navigateTo({ url: '/pages/admin/admin' }); }
});
