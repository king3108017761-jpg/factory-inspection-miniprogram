// pages/records/records.js
var store = require('../../utils/store.js');

Page({
  data: { records: [], all: [], devices: [], deviceNames: ['全部设备'], deviceIdx: 0, dateVal: '' },

  onShow: function () {
    var all = store.getRecords();
    var devices = store.getDevices();
    var names = ['全部设备'];
    devices.forEach(function (d) { names.push(d.name); });
    this.setData({ all: all, devices: devices, deviceNames: names });
    this.applyFilter();
  },

  onDeviceChange: function (e) {
    this.setData({ deviceIdx: parseInt(e.detail.value, 10) });
    this.applyFilter();
  },

  onDateChange: function (e) {
    this.setData({ dateVal: e.detail.value });
    this.applyFilter();
  },

  clearFilter: function () {
    this.setData({ deviceIdx: 0, dateVal: '' });
    this.applyFilter();
  },

  applyFilter: function () {
    var idx = this.data.deviceIdx;
    var dateVal = this.data.dateVal;
    var deviceId = idx > 0 ? this.data.devices[idx - 1].id : '';
    var list = this.data.all.filter(function (r) {
      if (deviceId && r.deviceId !== deviceId) return false;
      if (dateVal && r.date !== dateVal) return false;
      return true;
    });
    this.setData({ records: list });
  },

  goDetail: function (e) {
    wx.navigateTo({ url: '/pages/record-detail/record-detail?id=' + e.currentTarget.dataset.id });
  }
});
