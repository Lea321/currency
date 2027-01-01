# 汇率换算

面向手机的轻量汇率换算工具，使用原生 HTML、CSS 和 JavaScript，无需构建。

**在线使用：** https://fx.leonus.cn/

## 功能

- 支持 159 种货币，默认展示人民币、美元、英镑、欧元、日元、港币和新加坡元。
- 输入任一货币金额即可设为基准，其他金额同步换算。
- 基准卡置顶，其他卡片支持拖拽排序；支持搜索添加、滑动删除和重置。
- 自动适应系统深浅色与手机屏幕。
- 多汇率来源依次回退，提供本地缓存和内置参考汇率。
- 设置与汇率缓存保存在浏览器 localStorage 中，无需账号。

## 本地运行

需要一个静态 HTTP 服务（使用 ES modules，不建议直接双击 HTML 文件）：

```sh
python3 -m http.server 8080
```

在浏览器中访问 http://localhost:8080 。也可以将整个目录部署到任意支持 JavaScript MIME 类型的静态站点服务中。

## 文件结构

```text
index.html           页面与样式
app.js               换算、缓存、搜索、排序与交互逻辑
vendor/dnd-kit/      本地化的排序依赖与许可证
favicon*             网站图标
apple-touch-icon.png iOS 主屏幕图标
```

## 汇率数据

依次尝试 Currency API（jsDelivr）、Currency API（Cloudflare Pages）和 Frankfurter。成功汇率缓存约 12 小时；请求失败时保留可用缓存或使用内置参考汇率。初次联网需要访问第三方汇率服务，内置汇率并非实时数据。

汇率仅供参考，不构成交易或投资建议。实际结算以银行、支付机构或交易平台报价为准。

## 第三方依赖

排序基于本地化的 `@dnd-kit/dom` / `@dnd-kit/dom/sortable` 及其依赖，保留原有 `vendor/dnd-kit/LICENSE`。第三方代码的使用遵循其各自许可证。本项目未另外指定原创代码的开源许可证；公开仓库不等同于授予任意再分发许可。
