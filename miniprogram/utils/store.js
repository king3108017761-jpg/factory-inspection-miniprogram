// utils/store.js
// 本地数据层：全部数据存于微信本地缓存（wx.setStorageSync），首次启动时写入演示种子数据。
// 所有工厂、设备、人员均为虚构，仅用于作品演示。

var KEY = 'dianjian_store_v1';

function todayStr(offset) {
  var d = new Date();
  if (offset) d.setDate(d.getDate() + offset);
  var m = d.getMonth() + 1;
  var day = d.getDate();
  return d.getFullYear() + '-' + (m < 10 ? '0' + m : m) + '-' + (day < 10 ? '0' + day : day);
}

function nowTime() {
  var d = new Date();
  var h = d.getHours();
  var mi = d.getMinutes();
  return (h < 10 ? '0' + h : h) + ':' + (mi < 10 ? '0' + mi : mi);
}

function seed() {
  var devices = [
    { id: 'EQ-001', name: '1号注塑机', type: '注塑机', workshop: '注塑车间', location: 'A区1排', status: '运行', model: 'HT-180T（演示）', maker: '恒丰精密（演示）', installDate: '2023-05-12' },
    { id: 'EQ-002', name: '2号注塑机', type: '注塑机', workshop: '注塑车间', location: 'A区2排', status: '运行', model: 'HT-180T（演示）', maker: '恒丰精密（演示）', installDate: '2023-05-12' },
    { id: 'EQ-003', name: '螺杆式空压机', type: '空压机', workshop: '动力车间', location: '空压站', status: '运行', model: 'SA-37（演示）', maker: '恒丰精密（演示）', installDate: '2022-09-03' },
    { id: 'EQ-004', name: '数控车床CK6140', type: '数控车床', workshop: '机加车间', location: 'B区3排', status: '运行', model: 'CK6140（演示）', maker: '恒丰精密（演示）', installDate: '2021-11-20' },
    { id: 'EQ-005', name: '数控铣床XK7136', type: '数控铣床', workshop: '机加车间', location: 'B区4排', status: '待机', model: 'XK7136（演示）', maker: '恒丰精密（演示）', installDate: '2022-03-15' },
    { id: 'EQ-006', name: '桥式起重机5T', type: '起重机', workshop: '装配车间', location: 'C区上方', status: '运行', model: 'QD-5T（演示）', maker: '恒丰精密（演示）', installDate: '2020-07-01' },
    { id: 'EQ-007', name: '冷却塔CT-100', type: '冷却塔', workshop: '动力车间', location: '厂房北侧', status: '维修', model: 'CT-100（演示）', maker: '恒丰精密（演示）', installDate: '2021-06-18' },
    { id: 'EQ-008', name: '激光打标机', type: '打标机', workshop: '装配车间', location: 'C区2排', status: '运行', model: 'LM-20W（演示）', maker: '恒丰精密（演示）', installDate: '2024-02-26' }
  ];

  // 按设备类型的点检模板：items 每项 { name, type: 'toggle' | 'number', unit, normal }
  var templates = {
    '注塑机': [
      { name: '液压油位是否正常', type: 'toggle' },
      { name: '模具温度', type: 'number', unit: '℃', normal: '180-230' },
      { name: '安全门开关是否灵敏', type: 'toggle' },
      { name: '料筒加热圈有无损坏', type: 'toggle' },
      { name: '急停按钮功能是否正常', type: 'toggle' }
    ],
    '空压机': [
      { name: '排气压力', type: 'number', unit: 'MPa', normal: '0.6-0.8' },
      { name: '油位是否在刻度线内', type: 'toggle' },
      { name: '排水阀排水是否正常', type: 'toggle' },
      { name: '运行有无异响', type: 'toggle' }
    ],
    '数控车床': [
      { name: '主轴运行有无异响', type: 'toggle' },
      { name: '切削液液位', type: 'number', unit: 'L', normal: '≥40' },
      { name: '导轨润滑是否正常', type: 'toggle' },
      { name: '卡盘夹紧是否可靠', type: 'toggle' }
    ],
    '数控铣床': [
      { name: '主轴运行有无异响', type: 'toggle' },
      { name: '切削液液位', type: 'number', unit: 'L', normal: '≥40' },
      { name: '各轴移动是否顺畅', type: 'toggle' },
      { name: '刀库换刀是否正常', type: 'toggle' }
    ],
    '起重机': [
      { name: '钢丝绳有无断丝', type: 'toggle' },
      { name: '吊钩防脱装置是否完好', type: 'toggle' },
      { name: '限位开关是否灵敏', type: 'toggle' },
      { name: '遥控器信号是否正常', type: 'toggle' }
    ],
    '冷却塔': [
      { name: '风机运行有无异响', type: 'toggle' },
      { name: '水位是否正常', type: 'toggle' },
      { name: '填料有无堵塞', type: 'toggle' },
      { name: '电机电流', type: 'number', unit: 'A', normal: '≤28' }
    ],
    '打标机': [
      { name: '激光输出是否稳定', type: 'toggle' },
      { name: '振镜扫描是否正常', type: 'toggle' },
      { name: '冷却风扇是否运转', type: 'toggle' },
      { name: '急停按钮功能是否正常', type: 'toggle' }
    ],
    '通用': [
      { name: '外观有无破损', type: 'toggle' },
      { name: '运行有无异响', type: 'toggle' },
      { name: '急停/安全装置是否正常', type: 'toggle' }
    ]
  };

  var today = todayStr(0);
  var yesterday = todayStr(-1);

  // 种子点检记录：今天已完成 3 台、昨天 2 台，演示进度与列表
  var records = [
    {
      id: 'R-1003', deviceId: 'EQ-001', deviceName: '1号注塑机', date: today, time: '08:12',
      inspector: '张伟（演示）', result: '正常', remark: '',
      items: [
        { name: '液压油位是否正常', type: 'toggle', value: '正常' },
        { name: '模具温度', type: 'number', unit: '℃', value: '205' },
        { name: '安全门开关是否灵敏', type: 'toggle', value: '正常' },
        { name: '料筒加热圈有无损坏', type: 'toggle', value: '正常' },
        { name: '急停按钮功能是否正常', type: 'toggle', value: '正常' }
      ]
    },
    {
      id: 'R-1002', deviceId: 'EQ-003', deviceName: '螺杆式空压机', date: today, time: '08:30',
      inspector: '李强（演示）', result: '正常', remark: '',
      items: [
        { name: '排气压力', type: 'number', unit: 'MPa', value: '0.72' },
        { name: '油位是否在刻度线内', type: 'toggle', value: '正常' },
        { name: '排水阀排水是否正常', type: 'toggle', value: '正常' },
        { name: '运行有无异响', type: 'toggle', value: '正常' }
      ]
    },
    {
      id: 'R-1001', deviceId: 'EQ-006', deviceName: '桥式起重机5T', date: today, time: '09:05',
      inspector: '王芳（演示）', result: '异常', remark: '钢丝绳第3股有轻微断丝，已上报。',
      items: [
        { name: '钢丝绳有无断丝', type: 'toggle', value: '异常' },
        { name: '吊钩防脱装置是否完好', type: 'toggle', value: '正常' },
        { name: '限位开关是否灵敏', type: 'toggle', value: '正常' },
        { name: '遥控器信号是否正常', type: 'toggle', value: '正常' }
      ]
    },
    {
      id: 'R-0999', deviceId: 'EQ-002', deviceName: '2号注塑机', date: yesterday, time: '08:20',
      inspector: '张伟（演示）', result: '正常', remark: '',
      items: [
        { name: '液压油位是否正常', type: 'toggle', value: '正常' },
        { name: '模具温度', type: 'number', unit: '℃', value: '198' },
        { name: '安全门开关是否灵敏', type: 'toggle', value: '正常' },
        { name: '料筒加热圈有无损坏', type: 'toggle', value: '正常' },
        { name: '急停按钮功能是否正常', type: 'toggle', value: '正常' }
      ]
    },
    {
      id: 'R-0998', deviceId: 'EQ-004', deviceName: '数控车床CK6140', date: yesterday, time: '08:45',
      inspector: '李强（演示）', result: '正常', remark: '',
      items: [
        { name: '主轴运行有无异响', type: 'toggle', value: '正常' },
        { name: '切削液液位', type: 'number', unit: 'L', value: '52' },
        { name: '导轨润滑是否正常', type: 'toggle', value: '正常' },
        { name: '卡盘夹紧是否可靠', type: 'toggle', value: '正常' }
      ]
    }
  ];

  var anomalies = [
    {
      id: 'A-101', deviceId: 'EQ-006', deviceName: '桥式起重机5T', title: '钢丝绳轻微断丝',
      desc: '点检发现钢丝绳第3股有轻微断丝，建议停机更换后复检。', level: '高',
      status: '处理中', reporter: '王芳（演示）', date: today, time: '09:06', source: '点检自动生成', handler: '赵师傅（演示）'
    },
    {
      id: 'A-100', deviceId: 'EQ-007', deviceName: '冷却塔CT-100', title: '风机异响',
      desc: '风机运行时有周期性异响，设备已置为维修状态。', level: '中',
      status: '待处理', reporter: '李强（演示）', date: yesterday, time: '15:40', source: '手动上报', handler: ''
    }
  ];

  return {
    factory: '恒丰精密（演示）',
    currentUser: '张伟（演示）',
    devices: devices,
    templates: templates,
    records: records,
    anomalies: anomalies,
    seq: { record: 1004, anomaly: 102 }
  };
}

function load() {
  var data = null;
  try { data = wx.getStorageSync(KEY); } catch (e) { data = null; }
  if (!data || !data.devices) {
    data = seed();
    save(data);
  }
  return data;
}

function save(data) {
  try { wx.setStorageSync(KEY, data); } catch (e) { /* 忽略 */ }
}

function getAll() { return load(); }

function getDevices() { return load().devices; }

function getDevice(id) {
  var list = load().devices;
  for (var i = 0; i < list.length; i++) if (list[i].id === id) return list[i];
  return null;
}

function getTemplate(type) {
  var t = load().templates;
  return t[type] || t['通用'];
}

function getRecords() { return load().records; }

function getRecord(id) {
  var list = load().records;
  for (var i = 0; i < list.length; i++) if (list[i].id === id) return list[i];
  return null;
}

function getAnomalies() { return load().anomalies; }

// 今日任务：全部设备每日点检一次；已完成 = 今天已有该设备记录
function getTodayTasks() {
  var data = load();
  var today = todayStr(0);
  var doneMap = {};
  data.records.forEach(function (r) { if (r.date === today) doneMap[r.deviceId] = r; });
  return data.devices.map(function (d) {
    return { device: d, done: !!doneMap[d.id], record: doneMap[d.id] || null };
  });
}

function addRecord(rec) {
  var data = load();
  rec.id = 'R-' + data.seq.record++;
  rec.date = todayStr(0);
  rec.time = nowTime();
  data.records.unshift(rec);
  // 有异常项 → 自动生成异常报告
  var created = null;
  if (rec.result === '异常') {
    var bad = [];
    rec.items.forEach(function (it) { if (it.value === '异常') bad.push(it.name); });
    created = {
      id: 'A-' + data.seq.anomaly++,
      deviceId: rec.deviceId, deviceName: rec.deviceName,
      title: bad.length ? bad.join('；') : '点检异常',
      desc: rec.remark || '点检发现异常，请处理。',
      level: '中', status: '待处理',
      reporter: rec.inspector, date: rec.date, time: rec.time,
      source: '点检自动生成', handler: ''
    };
    data.anomalies.unshift(created);
  }
  save(data);
  return { record: rec, anomaly: created };
}

function addAnomaly(a) {
  var data = load();
  a.id = 'A-' + data.seq.anomaly++;
  a.date = todayStr(0);
  a.time = nowTime();
  a.status = '待处理';
  if (!a.source) a.source = '手动上报';
  data.anomalies.unshift(a);
  save(data);
  return a;
}

function updateAnomalyStatus(id, status, handler) {
  var data = load();
  data.anomalies.forEach(function (a) {
    if (a.id === id) { a.status = status; if (handler) a.handler = handler; }
  });
  save(data);
}

function addDevice(d) {
  var data = load();
  var n = data.devices.length + 1;
  d.id = 'EQ-' + (n < 100 ? (n < 10 ? '00' + n : '0' + n) : n);
  d.status = d.status || '运行';
  data.devices.push(d);
  save(data);
  return d;
}

function getStats() {
  var tasks = getTodayTasks();
  var done = tasks.filter(function (t) { return t.done; }).length;
  var anomalies = load().anomalies;
  var open = anomalies.filter(function (a) { return a.status !== '已关闭'; }).length;
  return {
    total: tasks.length, done: done,
    rate: tasks.length ? Math.round(done / tasks.length * 100) : 0,
    anomalyOpen: open, anomalyTotal: anomalies.length
  };
}

function resetDemo() {
  try { wx.removeStorageSync(KEY); } catch (e) { /* 忽略 */ }
  return load();
}

module.exports = {
  getAll: getAll, getDevices: getDevices, getDevice: getDevice,
  getTemplate: getTemplate, getRecords: getRecords, getRecord: getRecord,
  getAnomalies: getAnomalies, getTodayTasks: getTodayTasks,
  addRecord: addRecord, addAnomaly: addAnomaly,
  updateAnomalyStatus: updateAnomalyStatus, addDevice: addDevice,
  getStats: getStats, resetDemo: resetDemo, todayStr: todayStr
};
