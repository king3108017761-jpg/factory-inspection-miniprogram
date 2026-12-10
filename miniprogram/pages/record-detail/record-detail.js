// pages/record-detail/record-detail.js
var store = require('../../utils/store.js');

Page({
  data: { record: null },

  onLoad: function (options) {
    var rec = store.getRecord(options.id);
    this.setData({ record: rec });
    if (rec) wx.setNavigationBarTitle({ title: '记录 · ' + rec.deviceName });
  }
});
