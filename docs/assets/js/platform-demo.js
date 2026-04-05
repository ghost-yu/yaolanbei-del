(() => {
  const roleButtons = Array.from(document.querySelectorAll('[data-role]'));
  const materialButtons = Array.from(document.querySelectorAll('[data-material]'));
  const stageButtons = Array.from(document.querySelectorAll('[data-stage-output]'));
  const roleBadge = document.getElementById('roleBadge');
  const roleSummary = document.getElementById('roleSummary');
  const metric1 = document.getElementById('metric1');
  const metric2 = document.getElementById('metric2');
  const metric3 = document.getElementById('metric3');
  const metric4 = document.getElementById('metric4');
  const stageOutput = document.getElementById('stageOutput');
  const materialName = document.getElementById('materialName');
  const materialLevel = document.getElementById('materialLevel');
  const materialComposition = document.getElementById('materialComposition');
  const materialMoisture = document.getElementById('materialMoisture');
  const materialTarget = document.getElementById('materialTarget');
  const materialPrice = document.getElementById('materialPrice');
  const traceList = document.getElementById('traceList');
  const orderTableBody = document.getElementById('orderTableBody');
  const reportButton = document.getElementById('reportButton');
  const reportOutput = document.getElementById('reportOutput');
  const dealForm = document.getElementById('dealForm');
  const dealResult = document.getElementById('dealResult');

  const roles = {
    buyer: {
      label: '采购方视角',
      summary: '关注稳定货源、成分适配、锁价采购和到厂前质检前置。',
      metrics: ['1280 吨', '96%', '24 单', '1180 吨 CO2e'],
      chartA: [220, 300, 280, 360, 430, 510],
      chartB: [160, 190, 220, 260, 300, 340],
      orders: [
        ['PO-240401', '匹配中', '260 吨', '报价'],
        ['PO-240386', '运输中', '180 吨', '共享仓 → 工厂'],
        ['PO-240372', '已入厂', '95 吨', '质检']
      ]
    },
    supplier: {
      label: '供方视角',
      summary: '关注快速上报、合理定价、车辆调度和资源去向。',
      metrics: ['1730 吨', '91%', '31 单', '980 吨 CO2e'],
      chartA: [260, 340, 320, 390, 460, 560],
      chartB: [180, 210, 250, 290, 330, 360],
      orders: [
        ['SO-240188', '待确认', '300 吨', '建档'],
        ['SO-240173', '议价中', '220 吨', '报价'],
        ['SO-240155', '运输中', '140 吨', '出库']
      ]
    },
    regulator: {
      label: '监管方视角',
      summary: '关注全链条追溯、处置证明、资源化利用和碳减排结果。',
      metrics: ['42 家企业', '99%', '87 批次', '1560 吨 CO2e'],
      chartA: [120, 180, 210, 260, 300, 340],
      chartB: [90, 140, 150, 180, 220, 260],
      orders: [
        ['RG-240099', '可追溯', '18 批次', '全链留痕'],
        ['RG-240087', '待复核', '9 批次', '报告'],
        ['RG-240081', '已归档', '22 批次', '监管库']
      ]
    }
  };

  const materials = {
    tailingA: {
      name: '承德尾矿细泥 A',
      level: '一级',
      composition: 'SiO2 58% / Al2O3 16% / Fe2O3 8%',
      moisture: '11.2%',
      target: '适合锅炉衬板、复合管件',
      price: '建议锁价 235 元/吨',
      trace: ['尾矿企业上传成分单', 'AI 建档为一级资源', '推荐至锅炉衬板产线', '车辆到厂并完成称重', '入库后生成资源化批次']
    },
    glassB: {
      name: '廊坊再生废玻璃粉 B',
      level: '优级',
      composition: 'SiO2 71% / Na2O 13% / CaO 9%',
      moisture: '2.8%',
      target: '适合化工防腐管道、海工防护板',
      price: '建议报价 310 元/吨',
      trace: ['回收厂上传批次照片', '系统识别为高纯度玻璃粉', '推荐至化工管道配方', '共享仓中转', '到厂复检通过']
    },
    tailingC: {
      name: '滨州尾矿细泥 C',
      level: '二级',
      composition: 'SiO2 49% / Al2O3 18% / MgO 7%',
      moisture: '14.7%',
      target: '适合耐磨陶瓷砖和复合管件',
      price: '建议议价 198 元/吨',
      trace: ['供方完成线上上报', '平台给出含水率预警', '分配共享仓暂存', '建议用于耐磨砖配方', '等待到厂复检']
    }
  };

  let currentRole = 'buyer';
  let currentMaterial = 'tailingA';
  let chart;

  function renderOrders(items) {
    orderTableBody.innerHTML = items.map(row => `
      <tr>
        <td>${row[0]}</td>
        <td><span class="badge badge-pill badge-primary">${row[1]}</span></td>
        <td>${row[2]}</td>
        <td>${row[3]}</td>
      </tr>
    `).join('');
  }

  function renderMaterial(key) {
    currentMaterial = key;
    const item = materials[key];
    materialName.textContent = item.name;
    materialLevel.textContent = item.level;
    materialComposition.textContent = item.composition;
    materialMoisture.textContent = item.moisture;
    materialTarget.textContent = item.target;
    materialPrice.textContent = item.price;
    traceList.innerHTML = item.trace.map(text => `<li>${text}</li>`).join('');
    materialButtons.forEach(btn => {
      if (btn.dataset.material === key) {
        btn.classList.add('active');
      } else {
        btn.classList.remove('active');
      }
    });
  }

  function renderRole(role) {
    currentRole = role;
    const cfg = roles[role];
    roleBadge.textContent = cfg.label;
    roleSummary.textContent = cfg.summary;
    [metric1.textContent, metric2.textContent, metric3.textContent, metric4.textContent] = cfg.metrics;
    renderOrders(cfg.orders);
    if (chart) {
      chart.data.datasets[0].data = cfg.chartA;
      chart.data.datasets[1].data = cfg.chartB;
      chart.update();
    }
    roleButtons.forEach(btn => {
      if (btn.dataset.role === role) {
        btn.classList.remove('btn-outline-primary');
        btn.classList.add('btn-primary');
      } else {
        btn.classList.add('btn-outline-primary');
        btn.classList.remove('btn-primary');
      }
    });
  }

  function initChart() {
    const ctx = document.getElementById('supplyChart');
    if (!ctx || typeof Chart === 'undefined') return;
    chart = new Chart(ctx, {
      type: 'line',
      data: {
        labels: ['1月', '2月', '3月', '4月', '5月', '6月'],
        datasets: [
          {
            label: '资源上报量',
            data: roles[currentRole].chartA,
            borderColor: 'rgba(78, 115, 223, 1)',
            backgroundColor: 'rgba(78, 115, 223, 0.1)',
            pointRadius: 3,
            lineTension: 0.3
          },
          {
            label: '成功撮合量',
            data: roles[currentRole].chartB,
            borderColor: 'rgba(28, 200, 138, 1)',
            backgroundColor: 'rgba(28, 200, 138, 0.08)',
            pointRadius: 3,
            lineTension: 0.3
          }
        ]
      },
      options: {
        maintainAspectRatio: false,
        legend: { display: true },
        scales: {
          yAxes: [{ ticks: { beginAtZero: true } }]
        }
      }
    });
  }

  roleButtons.forEach(btn => btn.addEventListener('click', () => renderRole(btn.dataset.role)));
  materialButtons.forEach(btn => btn.addEventListener('click', () => renderMaterial(btn.dataset.material)));
  stageButtons.forEach(btn => btn.addEventListener('click', () => {
    stageOutput.textContent = btn.dataset.stageOutput;
    stageButtons.forEach(item => {
      item.classList.remove('btn-primary');
      item.classList.add('btn-outline-primary');
    });
    btn.classList.add('btn-primary');
    btn.classList.remove('btn-outline-primary');
  }));

  reportButton.addEventListener('click', () => {
    const item = materials[currentMaterial];
    const role = roles[currentRole];
    reportOutput.innerHTML = `已生成：<strong>${item.name}</strong> 的资源化利用摘要。当前以 <strong>${role.label}</strong> 输出：该批次已完成建档、运输留痕和进厂批次绑定，可继续导出处置证明、资源化报告与碳减排摘要。`;
  });

  dealForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const product = document.getElementById('dealProduct').value;
    const quantity = document.getElementById('dealQuantity').value;
    const remark = document.getElementById('dealRemark').value;
    const code = `INT-${Math.floor(Math.random() * 900 + 100)}`;
    const row = document.createElement('tr');
    row.innerHTML = `
      <td>${code}</td>
      <td><span class="badge badge-pill badge-info">意向单</span></td>
      <td>${quantity} 件</td>
      <td>${product}</td>
    `;
    orderTableBody.prepend(row);
    dealResult.textContent = `已创建 ${product} 意向单，备注：${remark}`;
    dealForm.reset();
    document.getElementById('dealQuantity').value = 120;
    document.getElementById('dealRemark').value = '优先看交付周期';
  });

  initChart();
  renderRole(currentRole);
  renderMaterial(currentMaterial);
})();
