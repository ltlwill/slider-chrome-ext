// 业务扩展文件 - 用户可以在这里实现自定义业务逻辑
console.log('Alibaba Business Extension: 业务扩展文件已加载');

// 示例业务逻辑
function initBusinessLogic() {
  console.log('Alibaba Business Extension: 初始化业务逻辑');
  
  // 这里可以添加自定义业务逻辑
  // 例如：
  // 1. 分析页面数据
  // 2. 自动化操作
  // 3. 集成大模型API
  // 4. 添加自定义UI组件
  
  // 示例：添加一个按钮到页面
  addCustomButton();
}

// 示例：添加自定义按钮
function addCustomButton() {
  const button = document.createElement('button');
  button.textContent = '业务扩展按钮';
  button.style.cssText = `
    position: fixed;
    bottom: 20px;
    right: 20px;
    padding: 10px 20px;
    background-color: #007bff;
    color: white;
    border: none;
    border-radius: 4px;
    cursor: pointer;
    z-index: 9999;
  `;
  
  button.addEventListener('click', function() {
    alert('业务扩展按钮被点击！');
    // 这里可以添加业务逻辑
  });
  
  document.body.appendChild(button);
}

// 初始化业务逻辑
initBusinessLogic();

// 导出业务函数，方便其他脚本调用
if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    initBusinessLogic,
    addCustomButton
  };
}