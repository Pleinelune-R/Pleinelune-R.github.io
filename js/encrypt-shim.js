/* global Fluid */

// hexo-blog-encrypt v4 把解密后的正文放进 <div id="hexo-blog-encrypt" class="hbe hbe-decrypted-content">，
// 不再像旧版那样生成 <hbe-prefix>，所以 Fluid 1.9.x 的 encrypt.ejs 既不会给正文加 .markdown-body 样式，
// 也不会重新执行图片放大、代码复制、标题锚点等插件。这里监听解密完成事件补上。
window.addEventListener('hexo-blog-decrypt', function(event) {
  var content = event.detail && event.detail.element;
  if (!content) {
    return;
  }
  content.classList.add('markdown-body');
  if (!window.Fluid) {
    return;
  }
  if (Fluid.plugins && Fluid.plugins.imageCaption) {
    Fluid.plugins.imageCaption();
  }
  if (Fluid.boot && Fluid.boot.refresh) {
    Fluid.boot.refresh();
  }
});
