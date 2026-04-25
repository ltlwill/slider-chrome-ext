// 从本地存储加载配置
function loadConfig() {
  chrome.storage.local.get(['appKey', 'appSecret', 'baseUrl'], function(result) {
    if (result.appKey) {
      document.getElementById('appKey').value = result.appKey;
    }
    if (result.appSecret) {
      document.getElementById('appSecret').value = result.appSecret;
    }
    if (result.baseUrl) {
      document.getElementById('baseUrl').value = result.baseUrl;
    }
  });
}

// 保存配置到本地存储
function saveConfig() {
  const appKey = document.getElementById('appKey').value;
  const appSecret = document.getElementById('appSecret').value;
  const baseUrl = document.getElementById('baseUrl').value;

  chrome.storage.local.set({
    appKey: appKey,
    appSecret: appSecret,
    baseUrl: baseUrl
  }, function() {
    // 显示保存成功消息
    const status = document.getElementById('status');
    status.textContent = '配置已保存';
    status.className = 'status success';
    setTimeout(function() {
      status.textContent = '';
      status.className = 'status';
    }, 2000);
  });
}

// 页面加载时加载配置
document.addEventListener('DOMContentLoaded', function() {
  loadConfig();
  
  // 监听表单提交
  document.getElementById('configForm').addEventListener('submit', function(e) {
    e.preventDefault();
    saveConfig();
  });
});