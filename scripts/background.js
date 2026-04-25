// 背景脚本，处理插件的后台任务
console.log('Alibaba Business Extension: 背景脚本已加载');

// 监听标签页更新事件
chrome.tabs.onUpdated.addListener(function(tabId, changeInfo, tab) {
  // 当标签页加载完成且URL包含alibaba.com时
  // if (changeInfo.status === 'complete' && tab.url.includes('alibaba.com')) {
  if (changeInfo.status === 'complete' && tab.url.includes('alibaba.com/contactinfo.html')) {
    console.log('Alibaba Business Extension: 检测到alibaba.com页面加载完成', tab.url);
    // 这里可以添加后台任务逻辑
  }
});

// 监听消息事件
chrome.runtime.onMessage.addListener(function(request, sender, sendResponse) {
  console.log('Alibaba Business Extension: 收到消息', request);
  // 处理消息
  if (request.action === 'getConfig') {
    // 从本地存储获取配置并返回
    chrome.storage.local.get(['appKey', 'appSecret', 'baseUrl'], function(result) {
      sendResponse(result);
    });
    return true; // 表示异步响应
  }
});

// 插件安装时的初始化
chrome.runtime.onInstalled.addListener(function(details) {
  console.log('Alibaba Business Extension: 插件已安装', details);
  // 可以在这里添加初始化逻辑
});