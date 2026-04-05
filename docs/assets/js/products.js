(() => {
  const form = document.getElementById('selectionForm');
  const result = document.getElementById('selectionResult');
  if (!form || !result) return;

  const products = {
    boiler: {
      title: '工业锅炉水冷壁防腐陶瓷衬板',
      summary: '适合高温腐蚀、电站锅炉和寿命优先场景。',
      reason: '推荐理由：耐高温、防腐稳定，适合锅炉和烟道转折处。'
    },
    chemical: {
      title: '化工设备防腐陶瓷管道',
      summary: '适合强酸强碱介质输送与耐腐蚀优先场景。',
      reason: '推荐理由：pH 1–14 范围内表现稳定，适合化工园区连续运行。'
    },
    metal: {
      title: '冶金行业防腐耐磨陶瓷砖',
      summary: '适合高磨损、高温熔融物飞溅场景。',
      reason: '推荐理由：耐磨与耐高温能力强，适合冶金设备基础与通道。'
    },
    marine: {
      title: '海洋工程防腐陶瓷防护板',
      summary: '适合高盐雾、高湿度与海工长期暴露环境。',
      reason: '推荐理由：耐盐雾腐蚀和抗渗能力优异，适合海洋平台和海水淡化设备。'
    },
    pipe: {
      title: '固废基防腐陶瓷复合管件',
      summary: '适合污水、排水系统和成本优先场景。',
      reason: '推荐理由：低流阻、耐微生物腐蚀，适合市政和工业排水。'
    }
  };

  function recommend(industry, medium, priority) {
    if (industry === 'power' || medium === 'high-temp') return products.boiler;
    if (industry === 'chemical' || medium === 'acid') return products.chemical;
    if (industry === 'metal' || medium === 'abrasion') return products.metal;
    if (industry === 'marine' || medium === 'salt') return products.marine;
    if (industry === 'municipal' || medium === 'wastewater') return products.pipe;
    if (priority === 'cost') return products.pipe;
    if (priority === 'performance') return products.metal;
    return products.boiler;
  }

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const industry = document.getElementById('industrySelect').value;
    const medium = document.getElementById('mediumSelect').value;
    const priority = document.getElementById('prioritySelect').value;
    const item = recommend(industry, medium, priority);

    result.innerHTML = `
      <h5 class="mb-3">推荐结果</h5>
      <div class="h4 mb-2 text-primary">${item.title}</div>
      <p class="mb-2">${item.summary}</p>
      <p class="text-muted mb-0">${item.reason}</p>
    `;
  });
})();
