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

![The standard DML interval misses the dashed line marking the true effect. After excluding the two estimates marked with crosses, the combined interval covers the true effect in this example.](assets/rates.svg)

When machine learning models are difficult to estimate accurately, conventional confidence intervals may miss the true effect. Perturbed DML repeatedly refits the models with added noise, filters out extreme estimates, and combines the remaining intervals to provide more reliable inference.

[arXiv](https://arxiv.org/abs/2511.01222) · [PDF](https://arxiv.org/pdf/2511.01222) · [Replication code](https://github.com/mengchuzheng/DML-nonregular-inference)

</details>

<details>
<summary>Robustness Against Weak or Invalid Instruments · JMLR</summary>

**How much does an additional year of schooling increase earnings?**

Economists have long used proximity to a college to help answer this question, since living near a college may encourage people to pursue more education. But what if it also provides better access to job opportunities?

This illustrates a fundamental challenge in causal inference: the very variables we rely on to identify causal effects may themselves violate the assumptions needed for reliable inference.

We propose Two-Stage Curvature Identification (TSCI), which uses machine learning to uncover nonlinear relationships between instruments and treatment that conventional methods may overlook. We show that even when all available instruments are invalid, reliable causal inference is still possible if these relationships are sufficiently strong and distinct from the ways in which the instruments violate the underlying assumptions.

Revisiting a classic study of education and earnings, we estimate that an additional year of schooling increases wages by approximately 6%.

![After subtracting each linear trend, the outcome gaps are half the treatment gaps. At the center, the ratio is 2 divided by 4, giving a causal effect of 0.5.](assets/curvature.svg)

**A linear direct effect can tilt a curve, but it cannot bend it.** By learning how the instrument predicts treatment and examining how much of that curvature carries over to the outcome, we can recover the causal effect even when the instrument is invalid.

[Journal](https://jmlr.org/papers/v27/24-0515.html) · [PDF](https://jmlr.org/papers/volume27/24-0515/24-0515.pdf) · [Replication code](https://github.com/zijguo/TSCI-Replication) · [R package](https://cran.r-project.org/package=TSCI)

</details>

## Experience

[在 GitHub 里查看两页学术 CV](assets/Mengchu-Zheng-CV.pdf) · [TSCI for R（CRAN）](https://cran.r-project.org/package=TSCI) · [JSM 2025 报告摘要](https://ww2.amstat.org/meetings/jsm/2025/onlineprogram/abstract.cfm?sid=2895&tid=3507)

![教育背景、研究职位、R 软件包、会议报告、教学与审稿经历](.github/preview/experience.jpg)

## Interactive

1. 打开 [GitHub Codespaces 的 site-design 分支](https://codespaces.new/mengchuzheng/mengchuzheng.github.io/tree/site-design?quickstart=1)，选择 **Create codespace** 或恢复已有环境。创建和使用环境会占用账号的计算和存储额度，超出免费额度可能产生费用。
2. 配置完成后，网站会在端口 `8000` 启动。如果预览没有自动打开，到 **Ports** 面板找到 `8000`，确认可见性为 **Private**，点击地址旁的地球图标，在浏览器里打开。
3. 右上角的 CV 在新标签页打开 PDF。点论文图片或标题可查看详情，按 Esc 关闭。点 Experience 下的 Five courses 可展开课程列表。看完可到 [Codespaces 列表](https://github.com/codespaces) 选择 **Stop codespace** 停止计算。保留的环境仍会占用存储额度。

GitHub Pages 无需开启。上方是静态排版预览，网站文件在仓库根目录。
