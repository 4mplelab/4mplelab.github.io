---
slug: LisM/build_guides/units/trackball_10-14mm
title: トラックボールユニット(10, 12, 14mm) ビルドガイド
description: LisMのトラックボールユニット(10, 12, 14mm)の組み立て手順。部品とケースの確認から組み立てまで、写真付きで案内します。
---

10, 12, 14mmボールを使用したトラックボールユニットのビルドガイドです。

---

## 内容物
![部品](img/ball01.jpg)

| 部品名 | 数量 | 備考 |
| :--- | :--- | :--- |
| POM球 | 1 | 10 or 12 or 14mm |
| ベアリング | 3 | 1.5 x 4 x 2mm |
| ベアリングシャフト | 3 | 1.4mm x 4mm |
| マグネット | 4 | 2mm x 1mm |

:::tip[より滑らかな回転を求める方へ]
付属のベアリングを、同サイズの`ミネベア DDL-415ZZ`に交換すると、回転がより滑らかになります。

- [ミネベア DDL-415ZZ (1個)](https://link.amazon/B09AW9b0e)<span class="disclosure-badge">広告</span>
- [ミネベア DDL-415ZZ (4個セット)](https://link.amazon/B0anhGGv5)<span class="disclosure-badge">広告</span>
- [ミネベア DDL-415ZZ (6個セット)](https://link.amazon/B0b0M6U2S)<span class="disclosure-badge">広告</span>
- [ミネベア DDL-415ZZ (8個セット)](https://link.amazon/B00PCltxn)<span class="disclosure-badge">広告</span>
:::

:::note[ケースのタイプについて]
2026年10月から、ケースは**凹凸タイプ**のみの取り扱いです。従来のフラットタイプとは組み合わせられないため、センサーとユニットの両方のケースを凹凸タイプに揃えてください。  
このユニットとセンサーモジュールの接続には、引き続き2mmマグネットを使用します。
:::

## ケース
![ケース](img/ball02.jpg)

:::note[ケースをご自身で用意される方は]
[ケースデータ](https://github.com/4mplelab/LisM/tree/main/3d-data/case/units)の`TrackBall(10 or 12 or 14)mm.step`をご使用ください。
:::

| 部品名 | モデル名 | 備考 |
| :--- | :--- | :--- |
| ケース | (10 or 12 or 14)mmCase | |

---

## 別途必要なもの

| 部品 | 数量 | 備考 |
| :--- | :--- | :--- |
| <span class="optional-label">任意</span> 接着剤 | - | マグネット固定用 ([オススメ](https://link.amazon/B00IsKbqJ)<span class="disclosure-badge">広告</span>) |

---

## 必要な工具

*   ピンセット または 先端が細いペンチ

---

## 組み立て手順

<div class="rich rich-in flow">
<a class="flow-step" href="#1-マグネット取り付け"><span class="flow-n">1</span><span class="flow-t">マグネット取り付け</span></a>
<a class="flow-step" href="#2-ベアリング取り付け"><span class="flow-n">2</span><span class="flow-t">ベアリング取り付け</span></a>
<a class="flow-step" href="#3-pom球取り付け"><span class="flow-n">3</span><span class="flow-t">POM球取り付け</span></a>
</div>
<span class="rich-caption">押すと、その手順へ移動します。</span>


:::note[ボールサイズによってケースの形状が多少異なりますが、どのサイズでも手順は同じです]
:::

### 1. マグネット取り付け
1. 底面の4か所へマグネットを取り付けてください。
   
    :::caution[センサーモジュールのマグネットの極性に合わせる必要があります]
    ![マグネット](img/ball-build01-01.jpeg)
    :::

### 2. ベアリング取り付け
1. ベアリングへベアリングシャフトを挿入します。(3個)  
    ![ベアリング](img/ball-build02-01.jpeg)
   
2. 両端から同じ長さが出るように調整し、ケースの3か所へ取り付けてください。  
   シャフトをピンセット等で押すと嵌ります。  

    :::tip[最終的にボールで押し込まれるので、この時点で奥まで入れる必要はありません]
    ![ベアリング](img/ball-build02-02.jpeg)  
    ![ベアリング](img/ball-build02-03.jpeg)
    :::

### 3. POM球取り付け
1. POM球を上から押し込んで完成です。  
    ![トラックボール](img/ball-build03-01.jpeg)