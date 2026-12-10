// pages/anomaly/anomaly.js
var store = require('../../utils/store.js');

Page({
  data: {
    list: [], showForm: false,
    devices: [], deviceNames: [], deviceIdx: 0,
    levels: ['低', '中', '高'], levelIdx: 1,
    formTitle: '', formDesc: ''
  },

  onShow: function () { this.refresh(); },

  refresh: function () {
    var list = store.getAnomalies().map(function (a) {
      var cls = a.status === '待处理' ? 'tag-wait' : (a.status === '处理中' ? 'tag-doing' : 'tag-done');
      return Object.assign({}, a, { statusClass: cls });
    });
    var devices = store.getDevices();
    var names = devices.map(function (d) { return d.name; });
    this.setData({ list: list, devices: devices, deviceNames: names });
  },

  toggleForm: function () { this.setData({ showForm: !this.data.showForm }); },
  onDeviceChange: function (e) { this.setData({ deviceIdx: parseInt(e.detail.value, 10) }); },
  onLevelChange: function (e) { this.setData({ levelIdx: parseInt(e.detail.value, 10) }); },
  onTitle: function (e) { this.setData({ formTitle: e.detail.value }); },
  onDesc: function (e) { this.setData({ formDesc: e.detail.value }); },

  create: function () {
    if (!this.data.formTitle) {
      wx.showToast({ title: '请填写异常标题', icon: 'none' });
      return;
    }
    var d = this.data.devices[this.data.deviceIdx];
    var app = getApp();
    store.addAnomaly({
      deviceId: d.id, deviceName: d.name,
      title: this.data.formTitle, desc: this.data.formDesc,
      level: this.data.levels[this.data.levelIdx],
      reporter: app.globalData.currentUser, handler: ''
    });
    wx.showToast({ title: '异常已上报', icon: 'success' });
    this.setData({ showForm: false, formTitle: '', formDesc: '' });
    this.refresh();
  },

  changeStatus: function (e) {
    var id = e.currentTarget.dataset.id;
    var status = e.currentTarget.dataset.status;
    var app = getApp();
    store.updateAnomalyStatus(id, status, status === '已关闭' ? '' : app.globalData.currentUser);
    wx.showToast({ title: '状态已更新', icon: 'none' });
    this.refresh();
  }
});
