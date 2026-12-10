// app.js
var store = require('./utils/store.js');

App({
  onLaunch: function () {
    var data = store.getAll();
    this.globalData.factory = data.factory;
    this.globalData.currentUser = data.currentUser;
  },
  globalData: {
    factory: '恒丰精密（演示）',
    currentUser: '张伟（演示）'
  }
});
