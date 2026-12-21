# 和媛媛 · 个人网页

静态个人站点，中文 / 英文切换，没有构建步骤。用浏览器直接打开 `index.html`，或用任意静态服务器打开本目录。

页面文案都在 [`js/content.js`](js/content.js) 的 `zh` 与 `en` 里，两边保持同样的结构。语言选择保存在 `localStorage` 的 `he-yuanyuan-lang`，默认中文。

述职材料里的中文姓名是「和媛媛」。材料没有给出拉丁字母拼写。站点上的 He Yuanyuan 是这几个字的普通话拼音：姓 和（Hé），名 媛媛（Yuanyuan），按中文姓名顺序书写，不是材料里印出的英文名。

教育、实习、生活和联系方式材料里没有写，页面上保留「待补充」/ `To be added`。之后要加一段实习，在 `zh` 和 `en` 的 `internships.items` 里各追加一个对象，字段见 `content.js` 开头的注释。`projects` 可以不写。未知的学校、单位、日期和成果不要补上。

`<title>` 和说明 meta 的中文是给未执行脚本的预览用的，打开页面后会改成 `content.js` 里的对应文字。

## GitHub Pages

站点放在仓库根目录，仓库名是 `YuanYuan152.github.io`，不需要自定义域名。

1. 把 `main` 分支推上去。
2. 打开仓库的 **Settings → Pages**。
3. **Build and deployment** 选择 **Deploy from a branch**。
4. Branch 选 **main**，文件夹选 **/ (root)**，保存。
5. 发布地址是 `https://yuanyuan152.github.io/`。

仓库里有 `.nojekyll`，Pages 会按原文件提供页面。

## 文件

- `index.html` — 页面结构
- `css/styles.css` — 版式与颜色
- `js/content.js` — 中英文案
- `js/main.js` — 语言切换、导航、可展开经历
- `assets/favicon.svg` — 图标

## English

Static personal website with a Chinese / English toggle. No build step. Open `index.html`, or serve this folder with any static file server.

All visible copy lives in [`js/content.js`](js/content.js), with parallel `zh` and `en` objects. The toggle is stored in `localStorage` as `he-yuanyuan-lang`. Chinese is the default.

The review writes the name 和媛媛 and does not include a Latin spelling. He Yuanyuan on this site is the standard Mandarin pinyin of those characters, surname 和 (Hé) then given name 媛媛 (Yuanyuan), in Chinese name order. It is not an English name printed in the source.

Education, internships, life, and contact details are not in the review, so those sections stay 「待补充」 / `To be added`. To add an internship, push one object into `internships.items` in both languages. The field list is in the comment at the top of `content.js`. `projects` is optional.

### GitHub Pages

The site is served from the repository root. The repository is named `YuanYuan152.github.io`, so no custom domain is required.

1. Push the `main` branch.
2. Open **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**.
4. Select branch **main** and folder **/ (root)**, then save.
5. The published URL is `https://yuanyuan152.github.io/`.

`.nojekyll` is included so Pages serves the files as they are.
