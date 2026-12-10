// pages/admin/admin.js
var store = require('../../utils/store.js');

Page({
  data: {
    stats: {}, devices: [], showForm: false,
    types: ['注塑机', '空压机', '数控车床', '数控铣床', '起重机', '冷却塔', '打标机', '通用'],
    typeIdx: 0, statuses: ['运行', '待机', '维修'], statusIdx: 0,
    fName: '', fWorkshop: '', fLocation: '', fModel: ''
  },

  onShow: function () { this.refresh(); },

  refresh: function () {
    var devices = store.getDevices().map(function (d) {
      return Object.assign({}, d, {
        statusClass: d.status === '运行' ? 'tag-run' : (d.status === '维修' ? 'tag-fix' : 'tag-idle')
      });
    });
    this.setData({ stats: store.getStats(), devices: devices });
  },

  toggleForm: function () { this.setData({ showForm: !this.data.showForm }); },
  onType: function (e) { this.setData({ typeIdx: parseInt(e.detail.value, 10) }); },
  onStatus: function (e) { this.setData({ statusIdx: parseInt(e.detail.value, 10) }); },
  onFName: function (e) { this.setData({ fName: e.detail.value }); },
  onFWorkshop: function (e) { this.setData({ fWorkshop: e.detail.value }); },
  onFLocation: function (e) { this.setData({ fLocation: e.detail.value }); },
  onFModel: function (e) { this.setData({ fModel: e.detail.value }); },

  addDevice: function () {
    if (!this.data.fName || !this.data.fWorkshop) {
      wx.showToast({ title: '请填写设备名称和车间', icon: 'none' });
      return;
    }
    var d = store.addDevice({
      name: this.data.fName,
      type: this.data.types[this.data.typeIdx],
      workshop: this.data.fWorkshop,
      location: this.data.fLocation || '未填写',
      status: this.data.statuses[this.data.statusIdx],
      model: this.data.fModel || '—',
      maker: store.getAll().factory,
      installDate: store.todayStr(0)
    });
    wx.showToast({ title: '已添加 ' + d.id, icon: 'success' });
    this.setData({ showForm: false, fName: '', fWorkshop: '', fLocation: '', fModel: '' });
    this.refresh();
  }
});
