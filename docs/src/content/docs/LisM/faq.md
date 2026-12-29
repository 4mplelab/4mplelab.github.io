---
slug: LisM/faq
title: よくある質問
description: LisMのよくある質問。BLE の接続、4mple Keeb Studio、キーマップ、モジュール、ファームウェア、電源・LED、組み立てについて。
---

<p class="faq-lead">4mple Keeb Studio 対応版のファームウェアを前提にした回答です。<br />質問をクリックすると答えが開きます。</p>

## 困ったときにまず試すこと

上から順に試してください。

<div class="faq-steps">
<details class="faq-item faq-step">
<summary><span class="faq-mark">1</span>左右とも電源を入れ直す</summary>
<div class="faq-a">

側面のスライドスイッチで、左右とも OFF → ON にします。

</div>
</details>
<details class="faq-item faq-step">
<summary><span class="faq-mark">2</span>BLE をつなぎ直す（接続の不調のとき）</summary>
<div class="faq-a">

接続先の機器で `LisM` の登録を削除し、ペアリングし直します。

手順は[つながらない・急につながらなくなった](#q-ble-fail)を参照してください。

</div>
</details>
<details class="faq-item faq-step">
<summary><span class="faq-mark">3</span>4mple Keeb Studio で設定を確かめる</summary>
<div class="faq-a">

付けているモジュールが選ばれているか、変えた設定がキーボードに保存されているかを確かめます。

</div>
</details>
<details class="faq-item faq-step">
<summary><span class="faq-mark">4</span>ファームウェアを最新にする</summary>
<div class="faq-a">

[ビルド済みファームウェア](../firmware#ビルド済みファームウェア)から最新の版を書き込みます。

</div>
</details>
<details class="faq-item faq-step">
<summary><span class="faq-mark">5</span>リセットする</summary>
<div class="faq-a">

設定を消すファームウェアを書き込み、通常のファームウェアを書き込み直します。

手順は[リセット](../how2#リセット)を参照してください。

</div>
</details>
<details class="faq-item faq-step">
<summary><span class="faq-mark">6</span>お問い合わせ</summary>
<div class="faq-a">

それでも直らないときは、[解決しないときは](#解決しないときは)から連絡してください。

</div>
</details>
</div>

<nav class="faq-nav" aria-label="カテゴリ">
<a href="#ble接続">BLE・接続<span>9</span></a>
<a href="#4mple-keeb-studio">4mple Keeb Studio<span>12</span></a>
<a href="#キーマップ設定">キーマップ・設定<span>12</span></a>
<a href="#モジュール">モジュール<span>6</span></a>
<a href="#ファームウェア">ファームウェア<span>7</span></a>
<a href="#電源充電led">電源・充電・LED<span>6</span></a>
<a href="#組み立てハードウェア">組み立て・ハードウェア<span>4</span></a>
</nav>

## BLE・接続

<p class="faq-desc">ペアリング、接続先の切り替え、つながらないとき</p>

<p class="faq-group">つなぐ・切り替える</p>

<div class="faq-list">
<details class="faq-item">
<summary><span class="faq-mark">Q</span>はじめてパソコン・スマホとつなぎたい</summary>
<div class="faq-a">

<div class="rich rich-in flow">
<div class="flow-step"><span class="flow-n">1</span><span class="flow-t">電源を入れる</span><span class="flow-d">左右ともスライドスイッチを ON に</span></div>
<div class="flow-step"><span class="flow-n">2</span><span class="flow-t">Bluetooth の設定を開く</span><span class="flow-d">パソコン・スマホ・タブレットで</span></div>
<div class="flow-step"><span class="flow-n">3</span><span class="flow-t">「LisM」を選ぶ</span><span class="flow-d">一覧から選んでペアリング</span></div>
</div>

1 台目は、1 番目の接続先（`BT_SEL 0`）に登録されます。  
一覧に出ないときは、LED が**黄色**（ペアリング待機中）になっているか確かめてください。  
青なら、すでにほかの機器とつながっています。

</div>
</details>
<details class="faq-item">
<summary><span class="faq-mark">Q</span>2 台目以降の機器を追加したい</summary>
<div class="faq-a">

1. Device レイヤー（[出し方](#q-device-layer)）で、まだ使っていない接続先に切り替えます。  
   右手の上段 `Y` `U` `I` `O` `P` の位置が `BT_SEL 0` 〜 `BT_SEL 4` です。
2. すでに登録した機器の Bluetooth を、一時的に OFF にします。
3. 新しい機器の Bluetooth の設定画面から `LisM` を選び、ペアリングします。

登録済みの機器の Bluetooth を ON のままにすると、そちらに先につながってしまい、うまく登録できないことがあります。  
詳しくは[デバイスへの接続](../how2#デバイスへの接続)を参照してください。

</div>
</details>
<details class="faq-item">
<summary><span class="faq-mark">Q</span>接続先を切り替えたい</summary>
<div class="faq-a">

Device レイヤー（[出し方](#q-device-layer)）の、右手の上段 `Y` `U` `I` `O` `P` の位置のキーで切り替えます（`BT_SEL 0` 〜 `BT_SEL 4`）。

<div class="rich rich-in slots">
<div class="slot"><b>BT_SEL 0</b><span>Y の位置</span></div>
<div class="slot"><b>BT_SEL 1</b><span>U の位置</span></div>
<div class="slot"><b>BT_SEL 2</b><span>I の位置</span></div>
<div class="slot"><b>BT_SEL 3</b><span>O の位置</span></div>
<div class="slot"><b>BT_SEL 4</b><span>P の位置</span></div>
</div>

- 一度登録した機器なら、押すだけですぐ切り替わります。
- 4mple Keeb Studio の「接続」画面でも、いまどの接続先を使っているか見られます。
- 「次の接続先」「前の接続先」のキーを、4mple Keeb Studio で好きな場所に割り当てることもできます。

</div>
</details>
<details class="faq-item">
<summary><span class="faq-mark">Q</span>何台までつなげる？</summary>
<div class="faq-a">

最大 5 台です（`BT_SEL 0` 〜 `BT_SEL 4`）。

左右の間のつながりは、この 5 台とは別に確保しています。

</div>
</details>
<details class="faq-item">
<summary><span class="faq-mark">Q</span>USB ケーブルでつないで使いたい</summary>
<div class="faq-a">

**右手**を USB でパソコンにつなぐと、有線で使えます。  
右手がパソコンとつながる側（セントラル）です。左手を USB でつないでも、充電だけで入力はできません。

USB と BLE は、4mple Keeb Studio で「USB/BT 切替」のキーを割り当てると、キーで切り替えられます。  
「接続」画面の「USB と BLE の両方につながっているとき」で、どちらを使うか決めておくこともできます。

</div>
</details>
<details class="faq-item">
<summary><span class="faq-mark">Q</span>登録した機器を消したい</summary>
<div class="faq-a">

Device レイヤー（[出し方](#q-device-layer)）のキーで消します。

- `BT_CLR`（左手の上段 `T` の位置）を **1 秒長押し**：いま選んでいる接続先の登録を消します。
- `BT_CLR_ALL`（左手の最下段・外側から 2 番目）を 1 秒長押し：すべての接続先の登録を消します。左右の間のつながりは残ります。
- 4mple Keeb Studio の「接続」画面からも消せます。

間違って押しても消えないよう、短く押したときは何もしません。  
消したあとは、相手の機器でも `LisM` の登録を削除してから、ペアリングし直してください。

接続先ごとのレイヤー・OS・配列の設定は、機器ではなく接続先の番号ごとに残ります。  
4mple Keeb Studio の「接続」画面で消すと、その番号の設定も初期に戻ります。  
キーで消したときは残るので、同じ番号に別の機器を登録したら、「接続」画面で設定を選び直してください。

</div>
</details>
</div>

<p class="faq-group">つながらない・切れる</p>

<div class="faq-list">
<details class="faq-item" id="q-ble-fail">
<summary><span class="faq-mark">Q</span>一覧に LisM は出るのにつながらない／急につながらなくなった</summary>
<div class="faq-a">

キーボードと相手の機器の、どちらか片方だけに登録が残っていると、つながらなくなります。  
両方の登録を消して、ペアリングし直してください。

1. 相手の機器の Bluetooth の設定で、`LisM` の登録を削除します。
2. キーボードで、Device レイヤー（[出し方](#q-device-layer)）の `BT_CLR` を 1 秒長押しして、その接続先の登録を消します。
3. ほかの登録済みの機器の Bluetooth を一時的に OFF にします。
4. 相手の機器から `LisM` を選んで、ペアリングし直します。

それでも直らないときは、[リセット](../how2#リセット)を試してください。  
リセットすると、すべての接続先の登録が消えるので、ほかの機器もペアリングし直しが必要です。

</div>
</details>
<details class="faq-item">
<summary><span class="faq-mark">Q</span>左手だけ反応しない</summary>
<div class="faq-a">

左手は、右手を通してパソコンとつながります。

1. 左手の電源が ON か、LED が光るか確かめます。
2. 左右とも電源を入れ直します。
3. 左手の電池が切れていないか確かめます（USB につないで充電）。

それでも直らないときは、左右とも[リセット](../how2#リセット)してください。  
左右の片方だけリセットすると、左右の間のつながりが合わなくなります。

</div>
</details>
<details class="faq-item">
<summary><span class="faq-mark">Q</span>しばらく置くと反応しなくなる</summary>
<div class="faq-a">

操作しないでいると、電池を長持ちさせるために省電力になり、そのあと眠ります。

<div class="rich rich-in timeline"><div class="tl-wrap"><div class="tl-bar"><i></i><i></i><i></i></div><span class="tl-dot"></span></div>
<div class="tl-labels"><span><b>使っている</b>ふつうに動く</span><span><b>5 分 操作なし → 省電力</b>光る部品・トラックボールを止める</span><span><b>30 分 → 眠る</b>キーを押すと起きる</span></div></div>
<span class="rich-caption">時間は 4mple Keeb Studio の「本体」の「省電力」で変えられます。</span>

眠ったあとは、キーを押すと起きます。起きてから接続し直すまで、少し待ってください。

</div>
</details>
</div>

## 4mple Keeb Studio

<p class="faq-desc">ブラウザのアプリの接続と使い方</p>

<p class="faq-group">はじめる</p>

<div class="faq-list">
<details class="faq-item">
<summary><span class="faq-mark">Q</span>4mple Keeb Studio を使い始めたい</summary>
<div class="faq-a">

[4mple Keeb Studio](https://4mple-keeb-studio.pages.dev/) を、パソコンの Chrome か Edge で開きます。

<div class="rich rich-in flow">
<div class="flow-step"><span class="flow-n">1</span><span class="flow-t">キーボードを選ぶ</span><span class="flow-d">LisM を選びます</span></div>
<div class="flow-step"><span class="flow-n">2</span><span class="flow-t">USB か BLE でつなぐ</span><span class="flow-d">BLE は先にロックを解除</span></div>
<div class="flow-step"><span class="flow-n">3</span><span class="flow-t">設定を読み込む</span><span class="flow-d">あとは画面で変えて保存</span></div>
</div>

- **USB**：右手を USB でつなぎます。ロックの解除はいりません。読み込みも BLE より速いです。
- **BLE**：先にキーボードで[ロックを解除](#q-unlock)してから、「BLE でつなぐ」を押します。

つなぐと、キーボードに入っている設定を読み込みます。

</div>
</details>
<details class="faq-item">
<summary><span class="faq-mark">Q</span>どのブラウザで使える？</summary>
<div class="faq-a">

パソコンの **Chrome・Edge** で使えます。

キーボードとのやり取りに Web Bluetooth・Web Serial を使うため、Safari・Firefox では使えません。  
対応していないブラウザで開くと、「Chrome か Edge で開いてください」と表示されます。

</div>
</details>
<details class="faq-item">
<summary><span class="faq-mark">Q</span>キーボードがなくても試せる？</summary>
<div class="faq-a">

はい。最初の画面の「キーボードなしで試す」から、見本のキーボードですべての画面を試せます。

保存を押しても、実物のキーボードには何も書き込みません。  
買う前に、どんな設定ができるか見てみるのにも使えます。

</div>
</details>
<details class="faq-item" id="q-ai">
<summary><span class="faq-mark">Q</span>AI に頼んで設定を変えられる？</summary>
<div class="faq-a">

はい。4mple Keeb Studio の「設定」の「**AI とつなぐ**」で、Claude などの AI から、キーマップや設定を読んだり変えたりできます。

たとえば「Mac 用のレイヤーを足して」のように頼めます。  
AI が変えたものは、**「キーボードに保存」を押すまで保存されません**。画面で確かめてから保存してください。

つなぎ方は、[AI とつなぐ（使い方）](https://4mple-keeb-studio.pages.dev/help/ai)を参照してください。

</div>
</details>
<details class="faq-item">
<summary><span class="faq-mark">Q</span>自分の LisM は 4mple Keeb Studio に対応している？</summary>
<div class="faq-a">

2026年12月15日販売分の完成品から、対応版のファームウェアが入っています。  
組み立てキットは書き込み済みではないので、組み立てのあとに対応版を書き込みます（[本体ビルドガイド](../build_guides/main#ファームウェアの書き込み)）。

2026年12月14日以前に購入した完成品は、[4mple Keeb Studio 対応版に更新](../firmware#4mple-keeb-studio-対応版に更新する)してください。  
更新すると設定が一度消えるので、手順に沿って先にバックアップを取ってください。

</div>
</details>
</div>

<p class="faq-group">つながらない・保存できない</p>

<div class="faq-list">
<details class="faq-item" id="q-unlock">
<summary><span class="faq-mark">Q</span>ロックの解除のしかたは？</summary>
<div class="faq-a">

1. `Default Layer`の**最下段・一番外側のキー**（左右どちらでも可）を長押しして、`Device Layer`に切り替えます。
2. そのまま**右手の親指キー**（鍵アイコン）を 1 回押します。

<div class="keyhint" data-kind="unlock"></div>

- ほかの人に勝手に設定を変えられないよう、BLE では最初はロックされています。
- ロックを解除しないと、BLE の接続の一覧にキーボードが出ません。
- USB でつなぐときは、解除しなくてもつながります。
- アプリの最初の画面にも、押すキーが図で出ます。

</div>
</details>
<details class="faq-item">
<summary><span class="faq-mark">Q</span>4mple Keeb Studio につながらない</summary>
<div class="faq-a">

次の順に確かめてください。

1. **ブラウザ**：パソコンの Chrome・Edge か
2. **ロック**：BLE のときは、[ロックを解除](#q-unlock)してから「BLE でつなぐ」を押したか
3. **ファームウェア**：[4mple Keeb Studio 対応版](../firmware#使える環境)か
4. **ほかのアプリ**：同じキーボードを、ほかのタブやアプリでつないでいないか（[Chirakey と一緒に使う](#q-viewer)）

BLE でつながらないときは、USB でつなぐと確実です。

</div>
</details>
<details class="faq-item" id="q-viewer">
<summary><span class="faq-mark">Q</span>Chirakey と一緒に使いたい</summary>
<div class="faq-a">

Chirakey（押したキーを表示するアプリ）は、4mple Keeb Studio と同時にキーボードをつなぐと、どちらかがつながらなくなったり、途中で切れたりします。

4mple Keeb Studio の「設定」にある「**Chirakey と接続を受け渡す**」をオンにしてください。

- Chirakey を起動したままでも、4mple Keeb Studio からつなぐときに、Chirakey が接続を譲ります。
- 4mple Keeb Studio を切断すると、Chirakey に接続が戻ります。
- はじめてつなぐとき、Chrome が「ローカルネットワークへのアクセス」の許可を求めます。許可してください。許可しなかったときは、サイトの設定（アドレスバーの左のアイコン）から変えられます。
- 連携をオフのまま使うと、Chirakey が「接続を譲りました」と表示して自分から切断します。その後は、Chirakey の画面から接続し直してください。

</div>
</details>
<details class="faq-item">
<summary><span class="faq-mark">Q</span>変えたのに、電源を入れ直すと元に戻る</summary>
<div class="faq-a">

キーマップ・コンボ・接続先ごとの設定・省電力などは、画面の右上の「キーボードに保存」を押すまで、キーボードに残りません。

- 保存していない変更があると、右上に件数が出ます。
- 保存する前なら「破棄」で元に戻せます。
- 接続先の登録と解除だけは、すぐキーボードに反映されます（マクロなどの削除も、保存するまでは「破棄」で戻せます）。

</div>
</details>
<details class="faq-item" id="q-unknown-key">
<summary><span class="faq-mark">Q</span>キーマップに「Unknown」と出るキーがある</summary>
<div class="faq-a">

オレンジの破線で「Unknown」と出るキーは、キーボードに保存されている割り当てが、いまのファームウェアにない動作を指しています。以前のファームウェアや、ほかのアプリで割り当てて保存したときに起きます。

このキーは押しても何も起きません。4mple Keeb Studio でそのキーを選んで割り当て直し、「キーボードに保存」を押してください。

ファームウェアのキーマップ自体は変わっていません。保存した割り当てをすべて消して元に戻すには、[リセット](../how2#リセット)します（ほかの保存した設定や、接続先の登録も消えます）。

</div>
</details>
<details class="faq-item">
<summary><span class="faq-mark">Q</span>別のパソコンで開くと、自分の設定が出ない</summary>
<div class="faq-a">

キーボードの設定（キーマップ・コンボなど）は、キーボードに保存されています。  
どのパソコンでつないでも、キーボードから読み込みます。

一方、「バックアップ」の「プリセット」（設定の組み合わせに名前を付けたもの）は、そのブラウザだけに保存されます。  
別のパソコンで使うときは、「バックアップ」の「ファイルに保存」でファイルにして持っていってください。

</div>
</details>
</div>

<p class="faq-group">バックアップ</p>

<div class="faq-list">
<details class="faq-item">
<summary><span class="faq-mark">Q</span>設定をバックアップしたい・ファイルから戻したい</summary>
<div class="faq-a">

**保存する**
1. キーボードにつなぎます。
2. 「バックアップ」→「ファイルに保存」を押します。

**戻す**
1. 「ファイルから戻す」に、保存したファイルを置きます。
2. 戻す内容が出るので、確かめて「戻す」を押します。
3. 画面の右上の「キーボードに保存」で確定します。

BLE の登録（ペアリング情報）は戻りません。相手の機器で登録し直してください。

</div>
</details>
</div>

## キーマップ・設定

<p class="faq-desc">キーの場所、レイヤー、長押しやコンボ、トラックボールの調整</p>

<p class="faq-group">キーの場所と打ち方</p>

<div class="faq-list">
<details class="faq-item" id="q-device-layer">
<summary><span class="faq-mark">Q</span>Device レイヤーはどう出す？</summary>
<div class="faq-a">

`Default Layer`の**最下段・一番外側のキー**（左右どちらでも可）を長押しします。

Device レイヤーには、次のキーがあります（標準のキーマップ）。

- 右手の上段：接続先の切り替え（`BT_SEL 0` 〜 `BT_SEL 4`）
- 左手の上段 `T` の位置：いまの接続先の登録を消す（1 秒長押し）
- 左手の最下段・外側から 2 番目：すべての登録を消す（1 秒長押し）
- 右手の親指：4mple Keeb Studio のロックの解除
- `Z` と `/` の位置：再起動
- 最下段の一番外側：ブートローダーモード（[書き込み](#q-bootloader)に使います）

キーマップを変えている場合は、その配置に従ってください。

</div>
</details>
<details class="faq-item">
<summary><span class="faq-mark">Q</span>数字・記号・矢印はどこにある？</summary>
<div class="faq-a">

標準のキーマップでは、親指キーの長押しでレイヤーを切り替えます。

<div class="rich rich-in taphold">
<div class="th-card is-tap"><div class="th-top"><span class="th-key">Space</span><div class="th-meter"><div class="th-bar"></div><span class="th-label">短く押す</span></div></div><span class="th-out">→ Space が入力される</span></div>
<div class="th-card is-hold"><div class="th-top"><span class="th-key">Space</span><div class="th-meter"><div class="th-bar"></div><span class="th-label">長押し（押している間）</span></div></div><span class="th-out">→ <b>Number レイヤー</b>に切り替わる</span></div>
</div>

<div class="rich rich-in layers">
<div class="layer"><span class="layer-n">0</span><span class="layer-name">Default</span><span class="layer-how">ふだんの文字入力</span></div>
<div class="layer"><span class="layer-n">1</span><span class="layer-name">Mouse</span><span class="layer-how">Tab を長押し／左手の最下段・外側から 2 番目で切り替え</span></div>
<div class="layer"><span class="layer-n">2</span><span class="layer-name">Number</span><span class="layer-how">Space か Enter を長押し</span></div>
<div class="layer"><span class="layer-n">3</span><span class="layer-name">Mark</span><span class="layer-how">Esc・Backspace・; を長押し</span></div>
<div class="layer"><span class="layer-n">4</span><span class="layer-name">Device</span><span class="layer-how">最下段・一番外側のキーを長押し</span></div>
</div>
<span class="rich-caption">親指などのキーを押している間だけ、キー全体が別のレイヤーに切り替わります（標準のキーマップ）。</span>

- **Number レイヤー**（Space か Enter を長押し）：数字、四則演算の記号、矢印、F キー
- **Mark レイヤー**（Esc・Backspace・`;` を長押し）：かっこ、`! @ # $ %` などの記号
- **Mouse レイヤー**（Tab を長押し、または左手の最下段・外側から 2 番目で切り替え）：クリック、スクロール、矢印

どのキーが何かは、4mple Keeb Studio のキーマップの図で確かめられます。

</div>
</details>
<details class="faq-item" id="q-jis">
<summary><span class="faq-mark">Q</span>記号がずれて入力される（JIS 設定のパソコン）</summary>
<div class="faq-a">

LisM は US 配列のキーとして送ります。  
パソコンの入力の設定が日本語（JIS）だと、記号がずれます（`Shift` + `2` で `@` ではなく `"` が出る、など）。

**1. パソコンの設定を変えられるなら、US にします。**

- **Mac**：システム設定 →「キーボード」→「キーボードの種類を変更」。左右の `Shift` の隣のキーを聞かれたら、LisM の `Z` と `/` を押し、「ANSI（US）」を選びます。Mac の内蔵キーボードにも効くので、JIS の内蔵キーボードは記号がずれるようになります。
- **Windows**：設定 →「時刻と言語」→「言語と地域」→ 日本語の「…」→「言語のオプション」→「ハードウェア キーボード レイアウト」で「英語キーボード（101/102 キー）」を選び、再起動します。

**2. 変えられないとき・機器ごとに設定が違うときは、4mple Keeb Studio の「接続」で、その接続先の「配列」を JIS にします。**

会社のパソコンの設定を変えられない、家の Mac は US で会社の Windows は JIS、といったときです。  
LisM が JIS に合わせて変換して送るので、キーマップは US のまま、記号が正しく入力できます。

![4mple Keeb Studio の接続の画面。接続先ごとに配列（US / JIS）と Ctrl の入れ替えを選ぶ](img/keeb-studio-connection-jis.jpg)

- 接続先ごとに覚えるので、接続先を切り替えると配列も自動で切り替わります
- 同じ画面の「Ctrl の入れ替え」で、Ctrl と Cmd（Windows では Win）を入れ替えることもできます
- 画面の上の `JIS` / `US` を押すと、一時的に切り替えられます
- JIS にしても、キーマップの図は変わりません。図の文字のとおりに入力されます
- パソコンが US の設定のときに JIS にすると、`@` が `[` になるなど、逆に記号がずれます。合っていないときは 4mple Keeb Studio に注意が出ます

対応したファームウェアが必要です。

</div>
</details>
<details class="faq-item">
<summary><span class="faq-mark">Q</span>日本語入力（かな／英数）を切り替えたい</summary>
<div class="faq-a">

標準のキーマップでは、Number レイヤーにあります。

- **Enter を長押ししながら、左手の Space の位置**：`LANG2`（英数）
- **Space を長押ししながら、右手の Enter の位置**：`LANG1`（かな）

macOS では、`LANG1` がかな、`LANG2` が英数になります。  
使いにくいときは、4mple Keeb Studio で好きなキーに割り当て直してください。

</div>
</details>
<details class="faq-item">
<summary><span class="faq-mark">Q</span>ロータリーエンコーダーを回したときの動作を変えたい</summary>
<div class="faq-a">

4mple Keeb Studio で、レイヤーごとに変えられます。

標準では、回すとスクロール、Number レイヤーでは音量の上げ下げです。  
変更は、画面の右上の「キーボードに保存」で保存します。

</div>
</details>
</div>

<p class="faq-group">長押し・コンボ・マクロ</p>

<div class="faq-list">
<details class="faq-item">
<summary><span class="faq-mark">Q</span>長押しのキーが誤って反応する／レイヤーに入らない</summary>
<div class="faq-a">

4mple Keeb Studio の「判定時間」で調整できます。

<div class="rich rich-in taphold">
<div class="th-card is-tap"><div class="th-top"><span class="th-key">F</span><div class="th-meter"><div class="th-bar"></div><span class="th-label">短く押す</span></div></div><span class="th-out">→ F が入力される</span></div>
<div class="th-card is-hold"><div class="th-top"><span class="th-key">F</span><div class="th-meter"><div class="th-bar"></div><span class="th-label">長押し（押している間）</span></div></div><span class="th-out">→ <b>Cmd / Win</b>（修飾キー）になる</span></div>
</div>
<span class="rich-caption">長押しの判定時間より長く押すと、修飾キー・レイヤーになります（F は標準のキーマップの例）。</span>

- **長押しの判定時間**：これより長く押すと、修飾キーやレイヤーになります。
  - 短くすると、速く打ったときに文字のつもりが修飾キーになりやすくなります。
  - 長くすると、修飾キー・レイヤーになるまでに時間がかかります。
- **判定の仕方**：「ほかのキーを押したら長押し」「判定時間を過ぎたときだけ長押し」などから選べます。
- **文字を速く打つときの誤判定を防ぐ**設定もあります。

誤判定が多いときは、少しずつ変えて試してください。

</div>
</details>
<details class="faq-item">
<summary><span class="faq-mark">Q</span>同時押し（コンボ）を追加したい</summary>
<div class="faq-a">

4mple Keeb Studio の「コンボ・マクロ」→「コンボ」で追加します。

1. 「＋ コンボを追加」を押します。
2. 図のキーを押して、組み合わせを選びます（2〜4 個）。
3. 押したときの動作と、使うレイヤーを決めます。
4. 「キーボードに保存」で確定します。

同時と判断する時間は「判定時間」の「同時押しの判定時間」で変えられます。  
長くすると、速く打ったときに誤ってコンボになりやすくなります。

</div>
</details>
<details class="faq-item">
<summary><span class="faq-mark">Q</span>マクロやタップダンスは使える？</summary>
<div class="faq-a">

はい。4mple Keeb Studio の「コンボ・マクロ」で作れます。

- **マクロ**：キーの操作をまとめて実行します。ショートカットや定型文に使えます。
- **タップダンス**：続けて押した回数で、別の動作にします（1 回で Q、2 回で Esc など）。

作ったあと、キーマップの画面でキーに割り当て、「キーボードに保存」で確定します。

</div>
</details>
<details class="faq-item">
<summary><span class="faq-mark">Q</span>接続先ごとにキーマップを変えたい</summary>
<div class="faq-a">

4mple Keeb Studio の「接続」画面で、接続先ごとに使うレイヤーを決められます（USB は OS ごと）。

たとえば、Mac につないだときと Windows につないだときで、修飾キーの位置を変えられます。

</div>
</details>
</div>

<p class="faq-group">トラックボール</p>

<div class="faq-list">
<details class="faq-item">
<summary><span class="faq-mark">Q</span>カーソルやスクロールの速さを変えたい</summary>
<div class="faq-a">

4mple Keeb Studio の「モジュール」で、トラックボールのモジュールを選んで変えます。

- **ポインターの速さ**：ボールを転がしたときの矢印の速さ。100% が出荷時の速さです。
- **スクロールの速さ**
- **スクロールを逆向きにする**・**縦だけにスクロールする**

変更は、画面の右上の「キーボードに保存」で保存します。

</div>
</details>
<details class="faq-item">
<summary><span class="faq-mark">Q</span>ボールでスクロールしたい</summary>
<div class="faq-a">

4mple Keeb Studio の「モジュール」の「スクロールにするレイヤー」で、レイヤーを選びます。  
そのレイヤーの間は、ボールを転がすとスクロールになります。

</div>
</details>
<details class="faq-item">
<summary><span class="faq-mark">Q</span>転がしたら自動でクリックできるようにしたい</summary>
<div class="faq-a">

4mple Keeb Studio の「モジュール」で、**オートマウスレイヤー**をオンにします。

ボールを転がすと、自動でマウスのレイヤーに切り替わります。  
切り替えるレイヤーも選べます。

</div>
</details>
</div>

## モジュール

<p class="faq-desc">付け替え、付けたあとに動かないとき</p>

<p class="faq-group">付け替え</p>

<div class="faq-list">
<details class="faq-item">
<summary><span class="faq-mark">Q</span>モジュールを付け替えたい</summary>
<div class="faq-a">

ファームウェアの書き換えは不要です。

<div class="rich rich-in flow">
<div class="flow-step"><span class="flow-n">1</span><span class="flow-t">モジュールを選ぶ</span><span class="flow-d">Keeb Studio で保存</span></div>
<div class="flow-step"><span class="flow-n">2</span><span class="flow-t">電源を OFF</span></div>
<div class="flow-step"><span class="flow-n">3</span><span class="flow-t">付け替える</span><span class="flow-d">FFC を差し替え</span></div>
<div class="flow-step"><span class="flow-n">4</span><span class="flow-t">電源を ON</span></div>
</div>

1. 4mple Keeb Studio の「モジュール」で、付けるモジュールを選んで保存します。
2. 電源を OFF にします。
3. モジュールを外し、FFC を差し替えて、新しいモジュールを付けます。
4. 電源を ON にします。

モジュールの切り替えは、保存したあと、その側を再起動すると有効になります。  
手順は[モジュール付け替え](../how2#モジュール付け替え)を参照してください。

</div>
</details>
<details class="faq-item">
<summary><span class="faq-mark">Q</span>モジュールが固くて外れない</summary>
<div class="faq-a">

1. モジュールの手前側と本体の境目の隙間に、スパッジャーの先端を **5mm 程度**差し込みます。
2. スパッジャーの持ち手側をゆっくり持ち上げ、てこの原理で手前側を浮かせます。
3. 手前側が浮いたらケースを持ち、奥側の爪を抜きます。

- 奥まで差し込んだり、無理にこじったりしないでください。
- 基板や FFC に工具を当てず、ケースの部分で作業してください。
- FFC がつながっているので、勢いよく引っ張らないでください。

</div>
</details>
<details class="faq-item">
<summary><span class="faq-mark">Q</span>モジュールの取り付けが固い</summary>
<div class="faq-a">

初回は、取り付けがとても固い場合があります。

モジュールの基板をケースに組み込む前に、ケースだけで一度、本体への取り付け・取り外しを試しておくと安心です。

取り付けるときは、奥側の爪を斜めに奥まで差し込んで本体基板の裏側に引っかけてから、本体の下側を支えて手前側を押し込みます。

</div>
</details>
<details class="faq-item">
<summary><span class="faq-mark">Q</span>はめ込み式とマグネット式を組み合わせられる？</summary>
<div class="faq-a">

組み合わせられません。

2026年10月1日販売分から、本体とモジュールの固定は**はめ込み式**です。  
本体・モジュールともに、はめ込み式のケースが必要です。

</div>
</details>
<details class="faq-item">
<summary><span class="faq-mark">Q</span>19mm トラックボールに付け替えたい</summary>
<div class="faq-a">

19mm は、センサーの位置と FFC の取り回しがほかと違います。  
隣のキースイッチを外す手順もあるので、[専用の手順](../build_guides/units/trackball_19mm#組み立て手順)に従ってください。

</div>
</details>
</div>

<p class="faq-group">動かない</p>

<div class="faq-list">
<details class="faq-item">
<summary><span class="faq-mark">Q</span>付け替えたモジュールが動かない</summary>
<div class="faq-a">

1. 4mple Keeb Studio の「モジュール」で、付けているモジュールが選ばれているか確かめます。
2. 選び直したときは保存し、その側を再起動（電源を入れ直す）します。
3. FFC の向きと差し込みを確かめます。アクチュエータ（黒い部品）が閉じているかも確かめてください（[モジュールの FFC の向き](../how2#3-ffcケーブルを差し替える)）。
4. それでも動かないときは、[リセット](../how2#リセット)を試してください。

</div>
</details>
</div>

## ファームウェア

<p class="faq-desc">更新・書き込み、ブートローダー、初期化</p>

<p class="faq-group">更新と初期化</p>

<div class="faq-list">
<details class="faq-item">
<summary><span class="faq-mark">Q</span>ファームウェアの更新手順を教えて</summary>
<div class="faq-a">

**v2.2.0 以降**は、4mple Keeb Studio の「本体」の画面で **「最新にする」** を押すだけです。  
右手を USB でつなぎ、ロックを解除してから押してください。

- **v2.2.2 以降（自己更新版）**：待つだけです。左手 → 右手の順に書き込み、ケーブルの差し替えはありません（2〜3 分）。
- **v2.2.0〜v2.2.1（書き込みモード更新版）**：右手が終わると、左手につなぎ替えるよう案内が出ます（約 3 分）。v2.2.2 に上げるときも、この手順です。

詳しくは[ブラウザから最新にする](../firmware#ブラウザから最新にするv220-以降)を参照してください。

**v2.1.1 以前**からは、次の手順で書き込みます（一度更新すれば、次からはブラウザから更新できます）。

<div class="rich rich-in flow">
<div class="flow-step"><span class="flow-n">1</span><span class="flow-t">zip を保存</span><span class="flow-d">ビルド済みファームウェアから</span></div>
<div class="flow-step"><span class="flow-n">2</span><span class="flow-t">ブートローダーモード</span><span class="flow-d">ドライブが出る</span></div>
<div class="flow-step"><span class="flow-n">3</span><span class="flow-t">.uf2 をコピー</span><span class="flow-d">右手・左手の順に</span></div>
<div class="flow-step"><span class="flow-n">4</span><span class="flow-t">自動で再起動</span><span class="flow-d">完了</span></div>
</div>

1. [ビルド済みファームウェア](../firmware#ビルド済みファームウェア)から zip を保存して開きます。
2. 右手を USB でパソコンにつなぎ、[ブートローダーモード](#q-bootloader)にします。
3. パソコンに出たドライブに、`lism-right-cen-<版>.uf2` をコピーします。コピーが終わると、自動で再起動します。
4. 左手も同じように、`lism-left-per-<版>.uf2` を書き込みます。

念のため、更新の前に 4mple Keeb Studio でバックアップを取っておくと安心です。  
詳しくは[ファームウェアの書き込み手順](../firmware#ファームウェアの書き込み手順)を参照してください。

</div>
</details>
<details class="faq-item">
<summary><span class="faq-mark">Q</span>左右どちらにも書き込む？</summary>
<div class="faq-a">

はい。左右それぞれに、別のファイルを書き込みます。

- 左手：`lism-left-per-<版>.uf2`
- 右手：`lism-right-cen-<版>.uf2`

どれをどちらに書き込むかは、zip の中の `README.txt` にもあります。  
左右で版をそろえてください。

</div>
</details>
<details class="faq-item">
<summary><span class="faq-mark">Q</span>ファームウェアを更新すると設定は消える？</summary>
<div class="faq-a">

通常の更新では消えません。

リリースノートに「設定が消える」とある版だけ、一度すべて消えます。  
2026年12月14日以前に購入したキーボードを、4mple Keeb Studio 対応版に更新するときもそうです。

その場合は、[設定を引き継ぐ手順](../firmware#4mple-keeb-studio-対応版に更新する)に沿って、先にバックアップを取ってください。

</div>
</details>
<details class="faq-item">
<summary><span class="faq-mark">Q</span>設定を初期化したい</summary>
<div class="faq-a">

左右とも、次の順に書き込みます。

1. 設定を消すファームウェア（`lism-settings-reset-<版>.uf2`）
2. 通常のファームウェア

キーマップ・コンボ・BLE の登録などがすべて消えます。  
設定を消すファームウェアを書き込んだままでは使えないので、必ず通常のファームウェアを書き込み直してください。  
そのあと、相手の機器でも `LisM` の登録を削除して、ペアリングし直します。

</div>
</details>
</div>

<p class="faq-group">書き込めない</p>

<div class="faq-list">
<details class="faq-item" id="q-bootloader">
<summary><span class="faq-mark">Q</span>ブートローダーモードに入れない</summary>
<div class="faq-a">

次のどれかを試してください。

- **キーで**：反対側の最下段・一番外側のキーを押しながら、入れたい側の最下段・一番外側のキー（BOOT アイコン）を押す
- **底面のリセットボタン**を、**素早く 2 回**押す
- **XIAO のリセットボタン**を、**素早く 2 回**押す

<div class="keyhint" data-kind="bootloader"></div>

成功すると、パソコンに `XIAO-SENSE` というドライブが出ます。  
出ないときは、充電専用でない（データを送れる）USB ケーブルか確かめてください。

</div>
</details>
<details class="faq-item">
<summary><span class="faq-mark">Q</span>macOS で書き込んだあとにエラーが出た。失敗？</summary>
<div class="faq-a">

失敗ではありません。

書き込みが終わるとキーボードがすぐ再起動するため、macOS が「ディスクの不正な取り出し」などのメッセージを出します。  
典型的な挙動で、正しく書き込まれています。

</div>
</details>
</div>

<p class="faq-group">自分でビルドする</p>

<div class="faq-list">
<details class="faq-item">
<summary><span class="faq-mark">Q</span>ファームウェアのソースは公開されている？</summary>
<div class="faq-a">

はい。[zmk-config-LisM](https://github.com/4mplelab/zmk-config-LisM) で公開しています（MIT ライセンス）。

キーマップを変えるだけならビルドは不要です。  
ハードウェアの構成などを変えたいときは、[ファームウェアを自分でビルドする](../firmware#ファームウェアを自分でビルドする)を参照してください。  
ローカル（Docker と VS Code）と、GitHub Actions のどちらでもビルドできます。

</div>
</details>
</div>

## 電源・充電・LED

<p class="faq-desc">電源スイッチ、充電、省電力、LED の見方</p>

<p class="faq-group">電源と充電</p>

<div class="faq-list">
<details class="faq-item">
<summary><span class="faq-mark">Q</span>電源スイッチはどこ？</summary>
<div class="faq-a">

キーボードの側面にあるスライドスイッチです。左右それぞれにあります。

ON にすると LED が光り、起動したことが分かります。

</div>
</details>
<details class="faq-item">
<summary><span class="faq-mark">Q</span>充電のしかたは？</summary>
<div class="faq-a">

電源スイッチを **ON** にした状態で、USB につなぎます。  
**OFF のままだと充電されません。**

左右それぞれに電池があるので、両方とも充電してください。  
充電中は、電池残量に応じた色で LED が点いたままになります。

<div class="rich rich-in swatches">
<div class="swatch"><i class="c-green"></i><div><b>緑</b><span>80% 以上</span></div></div>
<div class="swatch"><i class="c-yellow"></i><div><b>黄</b><span>20〜79%</span></div></div>
<div class="swatch"><i class="c-red"></i><div><b>赤</b><span>5〜19%</span></div></div>
<div class="swatch"><i class="c-magenta"></i><div><b>マゼンタ</b><span>5% 未満</span></div></div>
</div>

</div>
</details>
<details class="faq-item">
<summary><span class="faq-mark">Q</span>電池を長持ちさせたい</summary>
<div class="faq-a">

4mple Keeb Studio の「本体」の「省電力」で、時間を短くすると長持ちします。

<div class="rich rich-in timeline"><div class="tl-wrap"><div class="tl-bar"><i></i><i></i><i></i></div><span class="tl-dot"></span></div>
<div class="tl-labels"><span><b>使っている</b>ふつうに動く</span><span><b>5 分 操作なし → 省電力</b>光る部品・トラックボールを止める</span><span><b>30 分 → 眠る</b>キーを押すと起きる</span></div></div>
<span class="rich-caption">標準の時間です。</span>

- **省電力にするまでの時間**：光る部品やトラックボールを止めます（標準 5 分）。
- **眠るまでの時間**：眠ったあとは、キーを押すと起きます（標準 30 分）。

眠るまでの時間は、省電力にするまでの時間より長くしてください。

</div>
</details>
</div>

<p class="faq-group">LED</p>

<div class="faq-list">
<details class="faq-item">
<summary><span class="faq-mark">Q</span>LED の色は何を表している？</summary>
<div class="faq-a">

起動したときに、**電池残量 → 接続状態**の順で表示します。

**電池残量**

<div class="rich rich-in swatches">
<div class="swatch"><i class="c-green"></i><div><b>緑</b><span>30% 以上</span></div></div>
<div class="swatch"><i class="c-yellow"></i><div><b>黄</b><span>20〜29%</span></div></div>
<div class="swatch"><i class="c-red"></i><div><b>赤</b><span>20% 未満</span></div></div>
</div>
<span class="rich-caption">使っている間に 10% 以下になると、赤く 3 回点滅して知らせます。</span>

**接続状態**（起動時と、接続先を切り替えたとき）

<div class="rich rich-in swatches">
<div class="swatch"><i class="c-blue"></i><div><b>青</b><span>接続済み</span></div></div>
<div class="swatch"><i class="c-yellow"></i><div><b>黄</b><span>ペアリング待機中</span></div></div>
<div class="swatch"><i class="c-red"></i><div><b>赤</b><span>未接続（登録はある）</span></div></div>
</div>
<span class="rich-caption">ペアリング待機中は、まだ登録していない接続先を選んでいるときです。左手は、右手とつながっているか（青・赤）を示します。</span>

どれも標準の設定です。図は[LED インジケーター](../how2#ledインジケーター)を参照してください。

</div>
</details>
<details class="faq-item">
<summary><span class="faq-mark">Q</span>LED の色や表示を変えたい</summary>
<div class="faq-a">

[4mple Keeb Studio](https://4mple-keeb-studio.pages.dev/) の「LED」で変えられます。

- 電池残量・接続状態・充電中の色と、区切りの %、表示する時間
- 明るさ（知らせるとき・ずっと点けるとき）
- 電池が少なくなったときの点滅の回数と、くり返す間隔
- レイヤー・Caps Lock・Studio のロック解除中の表示（標準では出しません）

変更は、画面の右上の「キーボードに保存」で保存します。各カードの「LED で確かめる」で、保存する前に試せます。

</div>
</details>
<details class="faq-item">
<summary><span class="faq-mark">Q</span>好きなときに電池残量を見たい</summary>
<div class="faq-a">

4mple Keeb Studio のキーの割り当てで、「そのほかの動作」→「LED」の「電池残量を表示」をキーに割り当てます。  
そのキーを押すと、左右の LED で電池残量を表示します（「残量と接続を表示」なら、続けて接続状態も表示します）。

電池残量は、4mple Keeb Studio のヘッダーにも % で表示されます。

</div>
</details>
</div>

## 組み立て・ハードウェア

<p class="faq-desc">キーが反応しない、片側が認識されない、トラックボールの転がり</p>

<p class="faq-group">キー・本体</p>

<div class="faq-list">
<details class="faq-item">
<summary><span class="faq-mark">Q</span>特定のキーが反応しない</summary>
<div class="faq-a">

組み立てたあとで反応しないときは、次を確かめてください。

- はんだ付けの状態（イモはんだ、はんだブリッジなど）
- キーソケットのはんだ付けが確実か
- キースイッチの足が曲がっていないか

キースイッチを抜き差しして、反応が変わるかも確かめてください。  
そのキーの割り当てが「何もしない」になっていないかも、4mple Keeb Studio で確かめてください。

</div>
</details>
<details class="faq-item">
<summary><span class="faq-mark">Q</span>片方のキーボードが認識されない</summary>
<div class="faq-a">

次を確かめてください。

- 左右とも電源が ON になっているか
- バッテリーが正しく接続され、充電されているか
- XIAO のはんだ付けが正しいか
- 左右それぞれに、左手用・右手用のファームウェアを書き込んだか

組み立てに問題がなければ、左右とも[リセット](../how2#リセット)を試してください。

</div>
</details>
</div>

<p class="faq-group">トラックボール</p>

<div class="faq-list">
<details class="faq-item">
<summary><span class="faq-mark">Q</span>ボールの転がりをよくしたい</summary>
<div class="faq-a">

付属のベアリングを、同じサイズ（1.5 x 4 x 2mm）の `ミネベア DDL-415ZZ` に交換すると、回転がより滑らかになります。

ボールやベアリングにほこりが付いていると、転がりが重くなります。ボールを外して拭いてください。

</div>
</details>
<details class="faq-item">
<summary><span class="faq-mark">Q</span>19mm のボールがうまく回らない</summary>
<div class="faq-a">

上のベアリングが、奥まで入っていない可能性が高いです。

ボールを上のベアリングに向けて押さえつけてください。

</div>
</details>
</div>

## 解決しないときは

<div class="faq-help">

[販売ページ](https://shop.4mple-lab.com/items/119269662)のお問い合わせ、または [X（@4mple_）](https://x.com/4mple_) から連絡してください。

次のことを書いていただくと、早く答えられます。

- 症状と、左右どちら側か
- 使っているモジュール
- 接続のしかた（USB／BLE）と、相手の機器・OS
- 試したこと

</div>
