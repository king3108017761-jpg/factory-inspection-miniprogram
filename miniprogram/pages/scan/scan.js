// pages/scan/scan.js
// 演示版用「模拟扫码」：真实项目里此处调用 wx.scanCode 扫设备铭牌二维码，
// 扫到设备编号后直达点检表单；演示环境无法调摄像头，改为点选设备模拟扫码结果。
var store = require('../../utils/store.js');

Page({
  data: { devices: [] },

  onShow: function () {
    var doneMap = {};
    store.getTodayTasks().forEach(function (t) { doneMap[t.device.id] = t.done; });
    var devices = store.getDevices().map(function (d) {
      return {
        id: d.id, name: d.name, type: d.type, workshop: d.workshop,
        location: d.location, done: !!doneMap[d.id]
      };
    });
    this.setData({ devices: devices });
  },

  pick: function (e) {
    var id = e.currentTarget.dataset.id;
    wx.showToast({ title: '模拟扫码成功：' + id, icon: 'none', duration: 800 });
    setTimeout(function () {
      wx.navigateTo({ url: '/pages/inspect/inspect?deviceId=' + id });
    }, 500);
  }
});
