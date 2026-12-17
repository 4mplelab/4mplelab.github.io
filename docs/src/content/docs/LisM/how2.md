---
slug: LisM/how2
title: 使い方
description: LisMの使い方。電源・充電・無線（BLE）接続、LED表示、モジュールの取り付け・取り外し、キーボードの設定の変更を案内します。
---

## 電源ON/OFF
キーボードの側面にあるスライドスイッチで電源のON/OFFを切り替えます。 
![電源](img/power.jpg)  
ONにするとLEDインジケーターが点灯し、起動状態を示します。

---

## 充電
電源スイッチをONの状態でUSB接続すると充電されます。  
充電中は、電池残量に応じた色で LED が点いたままになります（充電中だけの表示で、起動時の電池残量の表示とは区切りが違います）。  
<div class="rich rich-in swatches">
<div class="swatch"><i class="c-green"></i><div><b>緑</b><span>80% 以上</span></div></div>
<div class="swatch"><i class="c-yellow"></i><div><b>黄</b><span>20〜79%</span></div></div>
<div class="swatch"><i class="c-red"></i><div><b>赤</b><span>5〜19%</span></div></div>
<div class="swatch"><i class="c-magenta"></i><div><b>マゼンタ</b><span>5% 未満</span></div></div>
</div>
<span class="rich-caption">充電中の LED の色と電池残量（標準の設定。4mple Keeb Studio の「LED」で変えられます）</span>

---

## デバイスへの接続
`LisM`は、無線（BLE）で最大5台のデバイスに接続できます。

### 1台目のデバイスを接続する (BLE)
<div class="rich rich-in flow">
<div class="flow-step"><span class="flow-n">1</span><span class="flow-t">電源を入れる</span><span class="flow-d">左右ともスライドスイッチを ON に</span></div>
<div class="flow-step"><span class="flow-n">2</span><span class="flow-t">Bluetooth の設定を開く</span><span class="flow-d">パソコン・スマホ・タブレットで</span></div>
<div class="flow-step"><span class="flow-n">3</span><span class="flow-t">「LisM」を選ぶ</span><span class="flow-d">一覧から選んでペアリング</span></div>
</div>

ペアリングが完了すると、デバイスは自動的に1番目のスロット（`BT_SEL 0`）に登録されます。  
一度ペアリングすれば、次からは電源を入れると自動でつながります。

### 2台目以降のデバイスを接続する (マルチペアリング)
1.  **キーボードの接続先スロットを切り替える**  
    `BT_SEL 1` など、まだ使われていないスロットに切り替えます。  
    標準のキーマップでは、Device レイヤー（最下段・一番外側のキーを長押し）の右手の上段にあります（`BT_SEL 1` は U の位置）。
2.  **他のデバイスのBluetoothをOFFにする**  
    安定したペアリングのため、すでにLisMと接続済みのデバイス（1台目のパソコンなど）のBluetoothを一時的にOFFにします。
3.  **新しいデバイスとペアリングする**  
    新しく接続したいデバイス（スマートフォンやタブレットなど）のBluetooth設定画面から「LisM」を選択し、ペアリングします。
4.  **他のデバイスも同様に登録する**  
    この手順を繰り返し、最大5台までデバイスを登録できます。（`BT_SEL 0` 〜 `BT_SEL 4`）

### 接続先を切り替える
一度ペアリングしたデバイス間は、キーマップで設定した `BT_SEL 0` 〜 `BT_SEL 4` のキーを押すだけで、瞬時に接続先を切り替えることができます。

<div class="rich rich-in slots">
<div class="slot"><b>BT_SEL 0</b><span>Y の位置</span></div>
<div class="slot"><b>BT_SEL 1</b><span>U の位置</span></div>
<div class="slot"><b>BT_SEL 2</b><span>I の位置</span></div>
<div class="slot"><b>BT_SEL 3</b><span>O の位置</span></div>
<div class="slot"><b>BT_SEL 4</b><span>P の位置</span></div>
</div>
<span class="rich-caption">標準のキーマップでは、Device レイヤー（最下段・一番外側のキーを長押し）の右手の上段にあります。</span>

### 登録デバイスの削除
キーマップで設定した `BT_CLR` キーを **1 秒長押し** すると、現在選択しているスロットのペアリング情報が削除されます。  
`BT_CLR_ALL` キーを 1 秒長押しすると、すべてのスロットのペアリング情報が削除されます（左右間の接続は残ります）。

- 間違って押しても消えないよう、短く押したときは何もしません。標準のキーマップでは、どちらも Device レイヤーにあります。
- 4mple Keeb Studio の「接続」画面からも削除できます。

削除したあとは、接続先のデバイス側でも `LisM` の登録を削除してから、ペアリングし直してください。

---

## LEDインジケーター

LisM は、キーボードの LED で電池残量や接続状態を知らせます。  
キーボードの起動時に、左右それぞれの LED で**電池残量→接続状態の順**で表示します。

下の色は標準の設定です。色・明るさ・表示する時間・知らせ方は、[4mple Keeb Studio](https://4mple-keeb-studio.pages.dev/) の「LED」で変えられます。

### 電池残量の表示
起動時に、現在の電池残量をLEDの色で示します。

<div class="rich rich-in swatches">
<div class="swatch"><i class="c-green"></i><div><b>緑</b><span>30% 以上</span></div></div>
<div class="swatch"><i class="c-yellow"></i><div><b>黄</b><span>20〜29%</span></div></div>
<div class="swatch"><i class="c-red"></i><div><b>赤</b><span>20% 未満</span></div></div>
</div>
<span class="rich-caption">使っている間に 10% 以下になると、赤く 3 回点滅して知らせます。</span>

### 接続状態の表示
起動時やBLEの接続先（プロファイル）の切り替え時に、現在の接続状態をLEDの色で示します。

<div class="rich rich-in swatches">
<div class="swatch"><i class="c-blue"></i><div><b>青</b><span>接続済み</span></div></div>
<div class="swatch"><i class="c-yellow"></i><div><b>黄</b><span>ペアリング待機中</span></div></div>
<div class="swatch"><i class="c-red"></i><div><b>赤</b><span>未接続（登録はある）</span></div></div>
</div>
<span class="rich-caption">ペアリング待機中は、まだ登録していない接続先を選んでいるときです。左手は、右手とつながっているか（青・赤）を示します。</span>

### 4mple Keeb Studio で足せる表示
標準では出しませんが、4mple Keeb Studio の「LED」で次の表示も使えます。

- **レイヤー**：レイヤーごとの色で、ずっと点ける・切り替えたときに少しだけ点ける・番号の回数だけ点滅する、から選べます。左手にも出せます。
- **Caps Lock・Studio のロック解除中**：その間、決めた色で点けます（右手だけ）。
- **接続先の番号**：接続先を切り替えたとき、番号の回数だけ点滅します（接続先 2 なら 2 回）。
- **キーで表示**：キーの割り当てで「そのほかの動作」→「LED」を選ぶと、押したときに電池残量や接続状態を表示するキーを作れます。

ずっと点ける表示（充電中・レイヤーなど）は、電池を長持ちさせるため、標準では暗め（30%）に点きます。

---

## 省電力とスリープ
しばらく操作しないと、電池を長持ちさせるために省電力になり、そのあと眠ります。

<div class="rich rich-in timeline"><div class="tl-wrap"><div class="tl-bar"><i></i><i></i><i></i></div><span class="tl-dot"></span></div>
<div class="tl-labels"><span><b>使っている</b>ふつうに動く</span><span><b>5 分 操作なし → 省電力</b>光る部品・トラックボールを止める</span><span><b>30 分 → 眠る</b>キーを押すと起きる</span></div></div>
<span class="rich-caption">時間は 4mple Keeb Studio の「本体」の「省電力」で変えられます。</span>

眠ったあとは、キーを押すと起きます。起きてから接続し直すまで、少し待ってください。

---

## リセット
接続がうまくいかない・モジュールが動かない場合などは、**設定を消すファームウェア（`lism-settings-reset-<版>.uf2`）を書き込んで、設定を初期化**します。

1. [ファームウェアの書き込み手順](../firmware#ファームウェアの書き込み手順)に従い、左右それぞれに設定を消すファームウェアを書き込んでください。
2. そのあと、左右それぞれに[通常のファームウェア](../firmware#ビルド済みファームウェア)を書き込み直してください。
3. パソコンなどの接続先に保存されているLisMの登録（ペアリング情報）を削除し、再度ペアリングしてください。

v2.2.0 以降のファームウェアなら、1 と 2 の代わりに、4mple Keeb Studio の「本体」の **「設定をすべて消して最新にする」** でもできます（右手を USB でつなぎ、ロックを解除してから）。

:::caution[保存済みの設定が初期化されます]
BLEのペアリング情報と、4mple Keeb Studio で変えた設定（キーマップ・モジュールなど）が消えます。  
設定を残したいときは、先に 4mple Keeb Studio の「バックアップ」で「ファイルに保存」してください。  
設定を消すファームウェアを書き込んだままでは使えないため、必ず通常のファームウェアを書き込み直してください。
:::

---

## モジュール付け替え

LisMは、用途に応じてモジュールを付け替えることができます。

<div class="rich rich-in flow">
<div class="flow-step"><span class="flow-n">1</span><span class="flow-t">モジュールを選ぶ</span><span class="flow-d">4mple Keeb Studio で選んで保存</span></div>
<div class="flow-step"><span class="flow-n">2</span><span class="flow-t">電源を OFF</span><span class="flow-d">左右とも</span></div>
<div class="flow-step"><span class="flow-n">3</span><span class="flow-t">外して付け替える</span><span class="flow-d">FFC を差し替える</span></div>
<div class="flow-step"><span class="flow-n">4</span><span class="flow-t">電源を ON</span><span class="flow-d">新しいモジュールで動きます</span></div>
</div>

:::tip[付け替える前に、4mple Keeb Studio でモジュールを選びます]
[4mple Keeb Studio](https://4mple-keeb-studio.pages.dev/) の「モジュール」で付けるモジュールを選び、画面の右上の保存ボタンで保存してください。  
そのあと下の手順で付け替えて電源を入れると、新しいモジュールで動きます。ファームウェアの書き換えは不要です。
:::

:::caution[ケースの固定方式を確認してください]
2026年10月1日販売分から、本体とモジュールの固定は**はめ込み式**です。  
本体・モジュールともに、はめ込み式のケースが必要です。従来のマグネット式とは組み合わせられません。
:::

### 1. 電源をOFFにする
作業前に、必ずキーボードの電源をOFFにしてください。

### 2. モジュールを取り外す

**はめ込み式**

1. キーボードを平らな場所に置き、本体を支えます。  
   モジュールの手前側と本体の境目にある隙間へ、スパッジャーの先端を**5mm程度**差し込んでください。  
   ![モジュール手前の隙間へスパッジャーの先端を差し込む](img/module-snapfit-insert-tool.jpg)

2. スパッジャーの**持ち手側（先端と反対側）をゆっくり持ち上げ**、てこの原理で手前側の固定を外します。  
   ![スパッジャーの持ち手側を持ち上げ、モジュールの手前側を浮かせる](img/module-snapfit-release.jpg)

3. 手前側が浮いたらモジュールのケースを持ち、奥側の爪を抜いて取り外してください。  
   FFCが接続されているため、勢いよく引っ張らないでください。

:::caution[ケースとFFCを傷めないように注意]
スパッジャーを奥まで差し込んだり、無理にこじったりしないでください。基板やFFCに工具を当てず、ケースの部分で作業してください。
:::

**旧マグネット式**：ケースを持って持ち上げ、マグネットの固定を外してください。

### 3. FFCケーブルを差し替える
モジュールのコネクタの黒いアクチュエータを上げてFFCを抜き、付け替えたいモジュールのコネクタへ差し込んでから、アクチュエータを閉じます。  
アクチュエータは壊れやすいので、付属のスパッジャーなどを使って慎重に操作してください。

:::tip[モジュールのFFCの向き]
以下の画像の向きで接続してください。

![モジュールのFFCの向き](img/module_ffc_direction.jpeg)
:::

19mmトラックボールへの付け替えは、[専用の手順](../build_guides/units/trackball_19mm#付け替え方法)に従ってセンサーとFFCを取り回してください。

### 4. モジュールを取り付ける
FFCをケース内へ収め、挟まないように避けてください。

**はめ込み式**

:::tip[初回は基板を組み込む前に、ケースのはめ込みを確認]
初回は取り付けが非常に固い場合があります。モジュール基板をケースに組み込む前に、ケースだけで一度本体への取り付け・取り外しを確認しておくと安心です。
:::

1. モジュールの手前側を持ち上げた状態で、**奥側の爪を斜めに奥まで差し込み、本体基板の裏側に引っかけます**。  
   ![手前を持ち上げ、奥側の爪を本体基板の裏側へ差し込む](img/module-snapfit-rear-claws.jpg)

2. 奥側の爪を引っかけたまま、**手前側を下ろします**。  
   本体の下側を支えながらケースの手前側を押し、凹凸をはめ込んで固定してください。  
   ![本体の下側を支え、モジュールの手前側を下ろして押し込む](img/module-snapfit-press-front.jpg)

3. ケースに浮きがなく、しっかり固定されていることを確認してください。  
   ![モジュールが本体に収まり、手前側が固定された状態](img/module-snapfit-installed.jpg)

**旧マグネット式**：位置を合わせ、マグネットで固定してください。

### 5. 電源をONにする
電源をONにして、動作を確認してください。

<details class="details-card">
    <summary>公式 ZMK 版のファームウェアを使っている場合</summary>

公式 ZMK 版（ZMK Studio 用）は、モジュールごとにファームウェアが分かれています。  
付け替えたら、左右それぞれのモジュールに合ったファームウェアを書き込んでください。  
ファームウェアは [zmk-config-LisM のリリース](https://github.com/4mplelab/zmk-config-LisM/releases)の、名前が `-zmk` で終わる版にあります。

| モジュール | 左手側ファームウェア | 右手側ファームウェア |
| :--- | :--- | :--- |
| トラックボール | `lism-left-per-trackball-<版>.uf2` | `lism-right-cen-trackball-<版>.uf2` |
| 4wayスティック | `lism-left-per-4waystick-<版>.uf2` | `lism-right-cen-4waystick-<版>.uf2` |
| 非トラックボール（エンコーダー・キースイッチ） | `lism-left-per-non-trackball-<版>.uf2` | `lism-right-cen-non-trackball-<版>.uf2` |

書き込み方は[ファームウェアの書き込み手順](../firmware#ファームウェアの書き込み手順)を参照してください。

</details>

---

## キーボードの設定の変更
キーマップなどの設定の変更方法は、[ファームウェア](../firmware#キーボードの設定を変える)のページを参照してください。
