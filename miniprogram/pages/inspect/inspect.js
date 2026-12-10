// pages/inspect/inspect.js
var store = require('../../utils/store.js');

Page({
  data: { device: null, items: [], remark: '', photoTaken: false },

  onLoad: function (options) {
    var device = store.getDevice(options.deviceId);
    if (!device) {
      wx.showToast({ title: '设备不存在', icon: 'none' });
      return;
    }
    var items = store.getTemplate(device.type).map(function (it) {
      return {
        name: it.name, type: it.type, unit: it.unit || '', normal: it.normal || '',
        value: it.type === 'toggle' ? '正常' : ''
      };
    });
    wx.setNavigationBarTitle({ title: '点检 · ' + device.name });
    this.setData({ device: device, items: items });
  },

  onToggle: function (e) {
    var idx = e.currentTarget.dataset.idx;
    var val = e.currentTarget.dataset.val;
    var items = this.data.items;
    items[idx].value = val;
    this.setData({ items: items });
  },

  onNumber: function (e) {
    var idx = e.currentTarget.dataset.idx;
    var items = this.data.items;
    items[idx].value = e.detail.value;
    this.setData({ items: items });
  },

  onRemark: function (e) { this.setData({ remark: e.detail.value }); },

  // 演示版照片为占位：真实项目用 wx.chooseMedia 拍照上传
  onPhoto: function () {
    this.setData({ photoTaken: !this.data.photoTaken });
  },

  submit: function () {
    var self = this;
    var items = this.data.items;
    for (var i = 0; i < items.length; i++) {
      if (items[i].type === 'number' && !items[i].value) {
        wx.showToast({ title: '请填写：' + items[i].name, icon: 'none' });
        return;
      }
    }
    var hasBad = items.some(function (it) { return it.value === '异常'; });
    var app = getApp();
    var rec = {
      deviceId: this.data.device.id,
      deviceName: this.data.device.name,
      inspector: app.globalData.currentUser,
      result: hasBad ? '异常' : '正常',
      remark: this.data.remark,
      photo: this.data.photoTaken ? '已拍照（演示占位）' : '',
      items: items.map(function (it) {
        return { name: it.name, type: it.type, unit: it.unit, value: it.value };
      })
    };
    var out = store.addRecord(rec);
    if (out.anomaly) {
      wx.showModal({
        title: '已提交（含异常）',
        content: '本次点检含异常项，已自动生成异常报告 ' + out.anomaly.id + '，状态：待处理。',
        confirmText: '看异常', cancelText: '返回',
        success: function (res) {
          if (res.confirm) wx.redirectTo({ url: '/pages/anomaly/anomaly' });
          else wx.navigateBack({ fail: function () { wx.switchTab({ url: '/pages/index/index' }); } });
        }
      });
    } else {
      wx.showToast({ title: '点检已提交', icon: 'success' });
      setTimeout(function () {
        wx.navigateBack({ fail: function () { wx.switchTab({ url: '/pages/index/index' }); } });
      }, 800);
    }
    self._submitted = true;
  }
});
