# mengchuzheng.github.io

[电脑和手机预览](#overview) · [首页](#about) · [研究](#research) · [经历](#experience) · [Academic CV (PDF)](assets/Mengchu-Zheng-CV.pdf) · [交互预览](#interactive)

## Overview

下面是电脑与手机的排版预览。往下滚动可查看各部分大图，展开论文标题可阅读详情。点击[交互预览](#interactive)了解如何在 GitHub 里试用完整网站。

![Mengchu Zheng 的个人主页，桌面和手机对照](.github/preview/overview.jpg)

## About

[Google Scholar](https://scholar.google.com/citations?user=Y4WJKmcAAAAJ&hl=en) · [GitHub](https://github.com/mengchuzheng) · [LinkedIn](https://www.linkedin.com/in/mengchu-z/) · [Email](mailto:mz666@stat.rutgers.edu)

![桌面端首屏，有右上角导航、头像、简介和联系方式](.github/preview/about.jpg)

## Research

![预印本和 JMLR 论文，含静态方法示意图](.github/preview/research.jpg)

<details>
<summary>Perturbed Double Machine Learning · Preprint</summary>

**How reliable are confidence intervals for treatment effects when we use machine learning to adjust for confounding?**

Even as machine learning models become more accurate with more data, conventional confidence intervals can shrink faster than the bias these models introduce into the treatment effect estimate.

We propose Perturbed Double Machine Learning (DML), a method that repeatedly introduces random perturbations into the model-fitting process and combines the resulting confidence intervals after filtering out extreme estimates.

We show that this approach can provide valid inference even when the underlying models learn too slowly for conventional methods to work. We establish theoretical guarantees for high-dimensional linear models and demonstrate substantial improvements in coverage across a range of machine learning methods in simulations.

![Illustrative nuisance rates compared with the quarter-rate benchmark](assets/rates.svg)

[arXiv](https://arxiv.org/abs/2511.01222) · [PDF](https://arxiv.org/pdf/2511.01222) · [Replication code](https://github.com/mengchuzheng/DML-nonregular-inference)

</details>

<details>
<summary>Robustness Against Weak or Invalid Instruments · JMLR</summary>

**What can curvature tell us?**

Suppose we want to estimate how education affects earnings. A variable that changes schooling can help us estimate this effect. But if it also affects earnings through another channel, the usual instrumental variable estimate can be misleading.

Two-stage curvature identification uses machine learning to estimate the treatment response. When that response has a component outside the assumed class of violations, we can use it to identify the causal effect.

[Journal](https://jmlr.org/papers/v27/24-0515.html) · [PDF](https://jmlr.org/papers/volume27/24-0515/24-0515.pdf) · [Replication code](https://github.com/zijguo/TSCI-Replication) · [R package](https://cran.r-project.org/package=TSCI)

</details>

## Experience

[在 GitHub 里查看两页学术 CV](assets/Mengchu-Zheng-CV.pdf) · [TSCI for R（CRAN）](https://cran.r-project.org/package=TSCI)

![教育背景、研究职位、R 软件包、会议报告、教学与审稿经历](.github/preview/experience.jpg)

## Interactive

1. 打开 [GitHub Codespaces 的 site-design 分支](https://codespaces.new/mengchuzheng/mengchuzheng.github.io/tree/site-design?quickstart=1)，选择 **Create codespace** 或恢复已有环境。创建和使用环境会占用账号的计算和存储额度，超出免费额度可能产生费用。
2. 配置完成后，网站会在端口 `8000` 启动。如果预览没有自动打开，到 **Ports** 面板找到 `8000`，确认可见性为 **Private**，点击地址旁的地球图标，在浏览器里打开。
3. 右上角的 CV 在新标签页打开 PDF。点论文图片或标题可查看详情，按 Esc 关闭。点 Experience 下的 Five courses 可展开课程列表。看完可到 [Codespaces 列表](https://github.com/codespaces) 选择 **Stop codespace** 停止计算。保留的环境仍会占用存储额度。

GitHub Pages 无需开启。截图是这个版本的快照，网站文件在仓库根目录。
