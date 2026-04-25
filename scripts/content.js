// 内容脚本，在alibaba.com及其子域名下执行
console.log('Alibaba Business Extension: 内容脚本已加载');

// 从本地存储获取配置
function getConfig() {
  return new Promise((resolve) => {
    chrome.storage.local.get(['appKey', 'appSecret', 'baseUrl'], function(result) {
      resolve(result);
    });
  });
}

// 初始化业务功能
async function initBusiness() {
  const config = await getConfig();
  console.log('Alibaba Business Extension: 配置信息:', config);
  
  // 这里可以添加业务逻辑
  // 例如：注入自定义UI、修改页面内容、添加事件监听器等
  
  // 示例：在页面顶部添加一个提示信息
  const notification = document.createElement('div');
  notification.style.cssText = `
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    background-color: #4CAF50;
    color: white;
    padding: 10px;
    text-align: center;
    z-index: 9999;
  `;
  notification.textContent = 'Alibaba Business Extension 已启用';
  document.body.appendChild(notification);
  
  // 3秒后自动移除提示
  setTimeout(() => {
    notification.remove();
  }, 3000);
  
  // 加载业务扩展文件
  loadBusinessExtension();
}

// 加载业务扩展文件
function loadBusinessExtension() {
  // 动态加载业务扩展文件
  const script = document.createElement('script');
  script.src = chrome.runtime.getURL('scripts/business.js');
  script.onload = function() {
    console.log('Alibaba Business Extension: 业务扩展文件已加载');
  };
  document.head.appendChild(script);
}

// 页面加载完成后初始化
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initBusiness);
} else {
  initBusiness();
}