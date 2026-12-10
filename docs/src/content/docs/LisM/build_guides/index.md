---
slug: LisM/build_guides
title: ビルドガイド
description: LisMの組み立てガイド。本体・各モジュール・トラックボールユニットの手順と、組み立てに必要な情報をまとめています。
---

自作キーボード`LisM`のビルドガイドです。  
購入時に組み立てオプションがない・選択しなかった場合はご自身での組み立てが必要です。   
本ドキュメントを参照し、組み立ててください。

## ガイドの一覧

<div class="rich rich-in cards">
<a class="card" href="/LisM/build_guides/main/"><span class="card-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><rect x="4" y="4" width="16" height="16" rx="2"/><rect x="9" y="9" width="6" height="6" rx="1"/><path d="M9 2v2M15 2v2M9 20v2M15 20v2M2 9h2M2 15h2M20 9h2M20 15h2"/></svg></span><b>本体</b><span>キーボード本体の組み立てと、ファームウェアの書き込み</span></a>
<a class="card" href="/LisM/build_guides/modules/trackball_sensor/"><span class="card-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><circle cx="12" cy="12" r="5"/><path d="M12 3v2M12 19v2M3 12h2M19 12h2"/></svg></span><b>トラックボールセンサー</b><span>トラックボールのセンサーのモジュール</span></a>
<a class="card" href="/LisM/build_guides/modules/4way_stick/"><span class="card-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><circle cx="12" cy="12" r="3"/><path d="M12 3l2 3h-4zM12 21l-2-3h4zM3 12l3-2v4zM21 12l-3 2v-4z"/></svg></span><b>4wayスティック</b><span>4 方向スティックのモジュール</span></a>
<a class="card" href="/LisM/build_guides/modules/horizontal_rotary_encoder/"><span class="card-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><circle cx="12" cy="13" r="7"/><path d="M12 9v4l2.5 2M10 3h4"/></svg></span><b>水平ロータリーエンコーダー</b><span>横向きに回すエンコーダーのモジュール</span></a>
<a class="card" href="/LisM/build_guides/modules/vertical_rotary_encoder/"><span class="card-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><circle cx="12" cy="13" r="7"/><path d="M12 9v4l2.5 2M10 3h4"/></svg></span><b>垂直ロータリーエンコーダー</b><span>縦向きに回すエンコーダーのモジュール</span></a>
<a class="card" href="/LisM/build_guides/modules/key/"><span class="card-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><rect x="5" y="5" width="14" height="14" rx="3"/><rect x="8" y="8" width="8" height="6" rx="1.5"/></svg></span><b>キースイッチ</b><span>キースイッチのモジュール</span></a>
<a class="card" href="/LisM/build_guides/units/trackball_10-14mm/"><span class="card-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><circle cx="12" cy="12" r="8"/><path d="M8.5 9.5a4 4 0 0 1 3-2"/></svg></span><b>トラックボール (10-14mm)</b><span>10・12・14mm ボールのユニット</span></a>
<a class="card" href="/LisM/build_guides/units/trackball_19mm/"><span class="card-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><circle cx="12" cy="12" r="8"/><path d="M8.5 9.5a4 4 0 0 1 3-2"/></svg></span><b>トラックボール (19mm)</b><span>19mm ボールのユニット</span></a>
<a class="card" href="/LisM/build_guides/units/trackball_20mm/"><span class="card-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><circle cx="12" cy="12" r="8"/><path d="M8.5 9.5a4 4 0 0 1 3-2"/></svg></span><b>トラックボール (20mm)</b><span>20mm ボールのユニット</span></a>
</div>

### 組み立ての流れ

<div class="rich rich-in flow">
<a class="flow-step" href="/LisM/build_guides/main/"><span class="flow-n">1</span><span class="flow-t">本体を組み立てる</span><span class="flow-d">ファームウェアの書き込みまで</span></a>
<div class="flow-step"><span class="flow-n">2</span><span class="flow-t">モジュールを組み立てる</span><span class="flow-d">使うモジュールのガイドで</span></div>
<div class="flow-step"><span class="flow-n">3</span><span class="flow-t">トラックボールユニット</span><span class="flow-d">トラックボールを使う場合</span></div>
<a class="flow-step" href="/LisM/how2/#モジュール付け替え"><span class="flow-n">4</span><span class="flow-t">本体に取り付ける</span><span class="flow-d">モジュール付け替えの手順で</span></a>
</div>

## 組み立て前の確認

### モジュールの固定方式

2026年10月1日販売分から、本体とモジュールの固定を**はめ込み式**に変更しました。  
本体固定用のマグネットは不要です。

:::caution[従来のマグネット式とは互換性がありません]
本体・モジュールともに、はめ込み式のケースを使用してください。  
旧マグネット式ケースを組み立てる場合は、各ガイドの「旧マグネット式ケースのみ」の手順をご確認ください。
:::

:::tip[基板を取り付ける前に、ケースのはめ込みを確認]
はめ込み式のケースは、初回の取り付けが非常に固い場合があります。基板をケースに組み込む前に、モジュールケースを一度本体にはめ込み、取り付け・取り外しを確認しておくと安心です。
:::

取り付け・取り外しは、[モジュール付け替えの手順](../how2#モジュール付け替え)をご覧ください。

## 組み立ての基本作業

### はんだ付け

適宜フラックスや予備はんだを使用してください。

### FFCコネクタの取り扱い

FFCコネクタのアクチュエータは壊れやすいため、同梱のスパッジャーで慎重に開閉してください。

![Spudger](img/main-build05-warn.jpeg)

スパッジャーは、ニッパー等で画像のように加工すると、各モジュールのアクチュエータを開閉しやすくなります。

![Spudger](img/common_spudger.jpeg)

### マグネットの取り付け

マグネットを使用する箇所は、接続する相手側と引き合うように**極性を確認してから**固定してください。

1. 接続する相手側にマグネットを付け、ケースを軽く押し当てて仮止めします。
2. 机や定規などの平らな面を使い、ケースに対して垂直にまっすぐ押し込んでください。

金属製の平たい物（筆者はダイソーのステンレス定規を使用）にマグネットを付け、ケースを押し当てる方法もおすすめです。

![マグネットの固定方法](img/common_magnet.jpeg)

ケースへのはめ込みで固定できますが、緩い場合は接着剤([オススメ](https://link.amazon/B00IsKbqJ)<span class="disclosure-badge">広告</span>)で固定してください。
