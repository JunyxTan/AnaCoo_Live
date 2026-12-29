// Enhance the existing homepage only during the Singapore campaign.
// The normal header and relocation notice stay available outside this window.
(function(root) {
  'use strict';

  function isActive(day) {
    // Announce on Dec 28, one day before the booth opens.
    return day >= '2026-12-28' && day <= '2027-02-18';
  }

  function mount() {
    const sheet = document.createElement('link');
    sheet.rel = 'stylesheet';
    sheet.href = 'assets/shang/style.css?v=inset13';
    document.head.appendChild(sheet);

    document.querySelectorAll('.nav-links, #mobileMenu .wrap').forEach(nav => {
      nav.insertAdjacentHTML('afterbegin', `<a class="shangNav" href="#shang" data-en="SHANG" data-zh="裳 SHANG" data-ms="SHANG">SHANG</a>`);
    });
    document.querySelector('.nav-right').insertAdjacentHTML('afterbegin', `<button type="button" id="showNews" aria-haspopup="dialog" aria-controls="vacationAnnouncement" aria-label="Announcements" data-en-aria="Announcements" data-zh-aria="公告" data-ms-aria="Pengumuman"><svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">
        <path d="M18 9a6 6 0 00-12 0c0 6-2.5 6-2.5 8H20.5C20.5 15 18 15 18 9ZM10 20a2.5 2.5 0 004 0M12 1v2"/></svg></button>`);
    document.querySelector('#home').insertAdjacentHTML('beforebegin', `<section id="shang" class="silks" aria-labelledby="silkTitle">
    <div class="threads" aria-hidden="true"><svg viewBox="0 0 920 620" preserveAspectRatio="none" fill="none" stroke="currentColor" stroke-width=".65">
        <path d="M32 651 C265 550, 527 205, 985 142"/>
        <path d="M27 651 C271 542, 522 216, 985 148"/>
        <path d="M22 651 C277 534, 517 227, 985 154"/>
        <path d="M17 651 C283 526, 512 238, 985 160"/>
        <path d="M12 651 C289 518, 507 249, 985 166"/>
        <path d="M7 651 C295 510, 502 260, 985 172"/>
        <path d="M2 651 C301 502, 497 271, 985 178"/>
        <path d="M-3 651 C307 494, 492 282, 985 184"/>
        <path d="M-8 651 C313 486, 487 293, 985 190"/>
        <path d="M-13 651 C319 478, 482 304, 985 196"/>
        <path d="M-18 651 C325 470, 477 315, 985 202"/>
        <path d="M-23 651 C331 462, 472 326, 985 208"/>
        <path d="M-28 651 C337 454, 467 337, 985 214"/>
        <path d="M-33 651 C343 446, 462 348, 985 220"/>
        <path d="M-38 651 C349 438, 457 359, 985 226"/>
        <path d="M-43 651 C355 430, 452 370, 985 232"/>
        <path d="M-48 651 C361 422, 447 381, 985 238"/>
        <path d="M-53 651 C367 414, 442 392, 985 244"/>
        <path d="M-58 651 C373 406, 437 403, 985 250"/>
        <path d="M-63 651 C379 398, 432 414, 985 256"/>
        <path d="M-68 651 C385 390, 427 425, 985 262"/>
        <path d="M-73 651 C391 382, 422 436, 985 268"/>
        <path d="M-78 651 C397 374, 417 447, 985 274"/>
        <path d="M-83 651 C403 366, 412 458, 985 280"/>
        <path d="M-88 651 C409 358, 407 469, 985 286"/>
        <path d="M-93 651 C415 350, 402 480, 985 292"/>
        <path d="M-98 651 C421 342, 397 491, 985 298"/>
        <path d="M-103 651 C427 334, 392 502, 985 304"/>
        <path d="M-108 651 C433 326, 387 513, 985 310"/>
        <path d="M-113 651 C439 318, 382 524, 985 316"/></svg>
        </div>
    <div class="silkLayout">
    <div class="silkText">
    <div class="shangBrand">
        <span class="acType">AnaCoo</span>
        <span class="joinType">×</span>
        <span class="sealType" lang="zh">裳</span>
        <span class="shangType">SHANG</span>
        </div>
        <h2 id="silkTitle" data-en="The art of &lt;em&gt;silk&lt;/em&gt;" data-zh="丝韵新裳" data-ms="Seni &lt;em&gt;sutera&lt;/em&gt;">The art of <em>silk</em></h2>
    <div class="ribbon" aria-hidden="true"><i></i>
        </div>
        <div class="weaves">
        <details name="fabric" data-look="1" open>
        <summary><span  data-en="Xiangyun silk" data-zh="香云纱" data-ms="Sutera Xiangyun">Xiangyun silk</span><small  data-en="香云纱" data-zh="Xiangyun silk" data-ms="香云纱">香云纱</small></summary>
        <p  data-en="In Guangdong, artisans dip silk in plant dye, dry it in the sun and use iron-rich river mud to deepen the colour." data-zh="广东匠人以薯莨汁反复浸染、日晒，再用富含铁质的河泥处理，令绸面泛出温润的乌光。" data-ms="Di Guangdong, sutera dicelup dengan pewarna tumbuhan dan dijemur berulang kali. Lumpur sungai yang kaya dengan besi memperdalam warnanya.">In Guangdong, artisans dip silk in plant dye, dry it in the sun and use iron-rich river mud to deepen the colour.</p>
        </details>
        <details name="fabric" data-look="0">
        <summary><span  data-en="Mulberry silk" data-zh="桑蚕丝" data-ms="Sutera mulberi">Mulberry silk</span><small  data-en="桑蚕丝" data-zh="Mulberry silk" data-ms="桑蚕丝">桑蚕丝</small></summary>
        <p  data-en="Fine strands reeled together from several cocoons give the silk a soft, natural sheen." data-zh="从多枚蚕茧中抽丝合股，织出柔滑细腻、光泽温润的桑蚕丝。" data-ms="Filamen halus daripada beberapa kepompong digabungkan untuk menghasilkan sutera yang lembut dan berkilau semula jadi.">Fine strands reeled together from several cocoons give the silk a soft, natural sheen.</p>
        </details>
        <details name="fabric" data-look="2">
        <summary><span  data-en="Song brocade" data-zh="宋锦" data-ms="Brokat Song">Song brocade</span><small  data-en="宋锦" data-zh="Song brocade" data-ms="宋锦">宋锦</small></summary>
        <p  data-en="Suzhou weavers interlace coloured threads to create intricate motifs in a process of more than 20 steps." data-zh="苏州宋锦从缫丝、染色到织成，历经二十多道工序。彩色经纬丝线交织，织出层次细腻的纹样。" data-ms="Penenun Suzhou menyilangkan benang berwarna untuk membentuk motif halus melalui lebih 20 langkah pembuatan.">Suzhou weavers interlace coloured threads to create intricate motifs in a process of more than 20 steps.</p>
        </details>
        </div>
        </div>
        <figure class="silkLook">
        <!-- Each clip uses the source image's coordinate system, including both panels of the product sheet. -->
        <svg width="0" height="0" aria-hidden="true" focusable="false" style="position:absolute">
          <defs>
            <clipPath id="shangWaistcoat" clipPathUnits="objectBoundingBox">
              <path transform="scale(0.0005316321 0.0011961722)" d="
                M895 111 Q940 114 978 111 Q987 110 990 116 L1012 142 L1100 182 Q1103 183 1101 188
                C1089 242 1077 327 1121 349 C1104 466 1139 597 1149 697
                Q1121 716 951 725 Q947 725 946 706 L924 706 L922 725
                Q790 719 730 700 C746 578 781 455 760 350
                C805 326 792 244 780 183 L870 142 Q882 129 890 115 Z"/>
            </clipPath>
            <clipPath id="shangJacket" clipPathUnits="objectBoundingBox">
              <path transform="scale(0.0005316321 0.0011961722)" d="
                M1522 111 Q1557 113 1591 111 Q1599 110 1602 117 L1627 150
                C1663 167 1698 172 1709 206 C1742 287 1785 400 1838 518
                Q1758 591 1727 604 L1715 577 Q1727 657 1728 709
                Q1677 722 1648 717 Q1628 712 1613 718 Q1601 722 1570 721
                L1568 715 L1549 715 L1549 721 Q1496 720 1476 715
                C1456 711 1432 724 1378 709 Q1383 633 1391 580 L1377 604
                Q1348 596 1261 518 C1310 398 1353 295 1392 211
                C1407 171 1442 173 1485 150 L1517 114 Z"/>
            </clipPath>
            <clipPath id="shangCheongsam" clipPathUnits="objectBoundingBox">
              <path transform="scale(0.0009208103 0.0006906077)" d="
                M482 62 Q488 56 544 57 Q601 56 606 63 L618 104
                Q644 121 731 147 C756 153 760 182 800 276 Q771 307 718 323
                L715 318 C706 357 677 437 681 491 C686 569 750 595 738 813
                C734 941 715 1140 707 1334 Q695 1347 542 1349 Q394 1347 373 1335
                C365 1141 347 941 346 816 C334 598 401 567 404 490
                C405 436 383 365 371 317 L367 323 Q322 308 286 277
                C327 171 330 154 352 147 Q439 122 466 104 Z"/>
            </clipPath>
          </defs>
        </svg>
        <div class="silkArch" data-look="1" style="--offset:-33.333333333%">
        <div class="silkWindow">
          <img class="dressPreview" src="assets/shang/cheongsam.webp" width="1086" height="1448" alt="Lilac floral silk cheongsam">
          <img class="others" src="assets/shang/shang-products.webp" width="1881" height="836" fetchpriority="high" alt="Burgundy embroidered Xiangyun silk waistcoat">
          <svg class="silkFiligree" aria-hidden="true" focusable="false" viewBox="0 0 360 480" preserveAspectRatio="none" fill="none">
            <defs>
              <linearGradient id="shangWire" x1="0" x2="0" y1="0" y2="1">
                <stop stop-color="#b88136"/><stop offset=".14" stop-color="#dfb568"/>
                <stop offset=".29" stop-color="#ad7128"/><stop offset=".47" stop-color="#edc376"/>
                <stop offset=".65" stop-color="#b6792a"/><stop offset=".81" stop-color="#efc879"/>
                <stop offset="1" stop-color="#b77d2c"/>
              </linearGradient>
              <!-- Mirror the fixed half-wave for matching curves on both sides. -->
              <path id="shangHalfWave" d="
                M180 5.75 C187.6 5.75 194.64 12.73 201.9 13.69 C209.15 14.64 217.76 9.72 225.1 11.69
                C232.44 13.66 237.43 22.22 244.2 25.02 C250.96 27.82 260.54 25.29 267.12 29.1 C273.71 32.9 276.31 42.46 282.12 46.91
                C287.93 51.37 297.84 51.41 303.21 56.79 C308.59 62.16 308.63 72.07 313.09 77.88 C317.54 83.69 327.1 86.29 330.9 92.87
                C334.71 99.46 332.18 109.04 334.98 115.8 C337.78 122.57 346.34 127.56 348.31 134.9 C350.28 142.24 345.36 150.85 346.31 158.1
                C347.27 165.36 354.25 172.4 354.25 180 C354.25 187.78 347.75 195.56 347.75 203.33 C347.75 211.11 354.25 218.89 354.25 226.67
                C354.25 234.44 347.75 242.22 347.75 250 C347.75 257.78 354.25 265.56 354.25 273.33 C354.25 281.11 347.75 288.89 347.75 296.67
                C347.75 304.44 354.25 312.22 354.25 320 C354.25 327.78 347.75 335.56 347.75 343.33 C347.75 351.11 354.25 358.89 354.25 366.67
                C354.25 374.44 347.75 382.22 347.75 390 C347.75 397.78 354.25 405.56 354.25 413.33 C354.25 421.11 347.75 428.89 347.75 436.67
                C347.75 444.44 354.25 452.22 354.25 460 A14.25 14.25 0 0 1 340 474.25 C332.38 474.25 324.76 467.75 317.14 467.75
                C309.52 467.75 301.9 474.25 294.29 474.25 C286.67 474.25 279.05 467.75 271.43 467.75 C263.81 467.75 256.19 474.25 248.57 474.25
                C240.95 474.25 233.33 467.75 225.71 467.75 C218.1 467.75 210.48 474.25 202.86 474.25 C195.24 474.25 187.62 467.75 180 467.75"/>
              <g id="shangWave">
                <use href="#shangHalfWave"/>
                <use href="#shangHalfWave" transform="translate(360 0) scale(-1 1)"/>
              </g>
              <radialGradient id="shangHalo">
                <stop stop-color="#fff"/><stop offset=".36" stop-color="#f5fcff" stop-opacity=".78"/>
                <stop offset=".72" stop-color="#c9e8ff" stop-opacity=".32"/>
                <stop offset="1" stop-color="#e8f7ff" stop-opacity="0"/>
              </radialGradient>
              <g id="shangDiamond">
                <circle r="15" fill="url(#shangHalo)"/>
                <path d="M0 -10 4 0 0 10 -4 0Z" fill="#fff" stroke="#d0e7ff" stroke-width=".65"/>
                <path d="M-4 0 0 10 0 0 4 0 0 -10 0 0Z" fill="#dbefff"/>
                <path d="M-11 0 0 -1.2 11 0 0 1.2Z" fill="white"/>
              </g>
            </defs>
            <use href="#shangWave" stroke="url(#shangWire)" stroke-width="2"/>
            <g class="silkGlints" opacity="0">
              <use href="#shangWave" stroke="#fff" stroke-width=".95" opacity=".72"/>
              <use href="#shangDiamond" transform="translate(92.88 29.1) scale(.76)"/>
              <use href="#shangDiamond" transform="translate(267.12 29.1) scale(.76)"/>
              <use href="#shangDiamond" transform="translate(12.25 203.33) scale(.68)"/>
              <use href="#shangDiamond" transform="translate(347.75 203.33) scale(.68)"/>
              <use href="#shangDiamond" transform="translate(12.25 390) scale(.8)"/>
              <use href="#shangDiamond" transform="translate(347.75 390) scale(.8)"/>
              <use href="#shangDiamond" transform="translate(180 467.75) scale(.8)"/>
            </g>
          </svg>
        </div>
        </div><figcaption>
        <span class="visual-note" data-en="AI illustration" data-zh="AI 款式示意图" data-ms="Pratonton AI">AI illustration</span>
        <a href="https://www.instagram.com/reel/DEWbgCQvG3F/?lqvp=M2h5ZWJvbWRqZjdq" rel="noopener noreferrer" target="_blank"><svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="12" cy="12" r="10"/>
        <path d="M10 8l6 4-6 4z" fill="currentColor" /></svg><span  data-en="Watch SHANG’s Reel" data-zh="观看裳 SHANG 短片" data-ms="Tonton Reel SHANG">Watch SHANG’s Reel</span></a></figcaption></figure>
        </div>
        <div id="popup" class="silkEvent">
        <div class="silkEventInner">
        <div>
        <div class="eventTag" data-en="Lunar New Year 2027" data-zh="2027 农历新年" data-ms="Tahun Baharu Cina 2027">Lunar New Year 2027</div>
        <h2  data-en="Visit 裳 SHANG’s pop-up booth" data-zh="欢迎莅临裳 SHANG 快闪专柜" data-ms="Kunjungi gerai pop-up 裳 SHANG">Visit 裳 SHANG’s pop-up booth</h2>
        </div>
        <div class="eventWhen"><strong  data-en="TANGS at VivoCity" data-zh="怡丰城 TANGS" data-ms="TANGS di VivoCity">TANGS at VivoCity</strong><span  data-en="29 Dec 2026 – 18 Feb 2027" data-zh="2026年12月29日至2027年2月18日" data-ms="29 Dis 2026 – 18 Feb 2027">29 Dec 2026 – 18 Feb 2027</span>
        </div>
        <a class="directions" target="_blank" rel="noopener noreferrer" href="https://www.google.com/maps/search/?api=1&amp;query=TANGS%20VivoCity%20Singapore"><svg viewBox="0 0 24 24" width="19" height="19" stroke="currentColor" stroke-width="1.65" fill="none">
        <path d="M20 10c0 5.4-8 12-8 12S4 15.4 4 10a8 8 0 1116 0Z"/><circle cx="12" cy="10" r="2.8"/></svg><span  data-en="Get directions" data-zh="查看路线" data-ms="Lihat arah">Get directions</span></a>
        </div>
        </div>
        </section>`);

    // Move the original notice, language-independent close control and WhatsApp CTA.
    const dialog = document.querySelector('.vacation-dialog');
    const title = dialog.querySelector('#vacationTitle');
    const originalCopy = dialog.querySelector('#vacationCopy');
    const actions = dialog.querySelector('.vacation-actions');
    const heading = document.createElement('h3');
    for (const a of title.attributes) {
      if (a.name !== 'id') heading.setAttribute(a.name, a.value);
    }
    heading.textContent = title.textContent;
    title.remove();
    dialog.insertAdjacentHTML('afterbegin', `<div class="newsTop">
        <div class="lang" role="group" aria-label="Language">
            <button data-lang="en" class="on">EN</button>
            <button data-lang="zh">中文</button>
            <button data-lang="ms">BM</button>
          </div>
        </div>
        <div class="campaign">
        <div class="eventTag" data-en="Lunar New Year 2027" data-zh="2027 农历新年" data-ms="Tahun Baharu Cina 2027">Lunar New Year 2027</div>
        <h2 id="vacationTitle" aria-label="AnaCoo × 裳 SHANG">
        <span class="acType">AnaCoo</span>
        <span class="joinType">×</span>
        <span class="sealType" lang="zh">裳</span>
        <span class="shangType">SHANG</span></h2>
        <p id="popCopy" data-en="Discover Xiangyun silk, mulberry silk and Song brocade at 裳 SHANG’s pop-up booth." data-zh="诚邀您到裳 SHANG 快闪专柜，近赏香云纱、桑蚕丝与宋锦的独特韵味。" data-ms="Kenali sutera Xiangyun, sutera mulberi dan brokat Song di gerai pop-up 裳 SHANG.">Discover Xiangyun silk, mulberry silk and Song brocade at 裳 SHANG’s pop-up booth.</p><strong  data-en="TANGS at VivoCity" data-zh="怡丰城 TANGS" data-ms="TANGS di VivoCity">TANGS at VivoCity</strong>
        <div class="eventDays" data-en="29 Dec 2026 – 18 Feb 2027" data-zh="2026年12月29日至2027年2月18日" data-ms="29 Dis 2026 – 18 Feb 2027">29 Dec 2026 – 18 Feb 2027</div>
        <div class="newsButtons">
        <button type="button" id="discover" data-en="Explore the silks" data-zh="探索面料" data-ms="Terokai sutera">Explore the silks</button>
        <a target="_blank" rel="noopener noreferrer" href="https://www.google.com/maps/search/?api=1&amp;query=TANGS%20VivoCity%20Singapore" data-en="Get directions" data-zh="查看路线" data-ms="Lihat arah">Get directions</a>
        </div>
        </div>
        <div class="localNews">
        <h3  data-en="AnaCoo Tailor has moved to Singapore" data-zh="AnaCoo Tailor 已迁至新加坡" data-ms="AnaCoo Tailor kini di Singapura">AnaCoo Tailor has moved to Singapore</h3>
        <p id="relocationText" data-en="Our R&amp;amp;F Princess Cove location in Johor Bahru has closed. Thank you for your support." data-zh="新山富力公主湾旧址已停止营业。感谢您一直以来的支持。" data-ms="Lokasi R&amp;amp;F Princess Cove di Johor Bahru telah ditutup. Terima kasih atas sokongan anda.">Our R&amp;F Princess Cove location in Johor Bahru has closed. Thank you for your support.</p>
        <p class="yishun">Blk 838 Yishun Street 81, Singapore 760838</p>
        <details class="fullNews">
        <summary  data-en="Read the full notice" data-zh="查看完整公告" data-ms="Baca notis penuh">Read the full notice</summary>    </details></div>`);
    dialog.querySelector('.newsTop').prepend(dialog.querySelector('#vacationClose'));
    dialog.querySelector('.fullNews').append(heading, originalCopy);
    dialog.querySelector('.localNews').append(actions);
    dialog.setAttribute('aria-describedby', 'popCopy relocationText');

    const folds = [...document.querySelectorAll('#shang .weaves details')];
    // Use the image index for translations. All three looks share the same Reel.
    const descriptions = [
      { en:'Lilac floral silk cheongsam', zh:'淡紫花卉真丝旗袍', ms:'Cheongsam sutera ungu muda' },
      { en:'Burgundy embroidered Xiangyun silk waistcoat', zh:'酒红色刺绣香云纱马甲', ms:'Ves sutera Xiangyun bersulam merah hati' },
      { en:'Jade green Song brocade cape jacket', zh:'翡翠绿宋锦披肩外套', ms:'Jaket brokat Song hijau jed' }
    ];
    let look = Number(folds.find(el => el.open).dataset.look);
    function switchProduct(n){
      look=n;
      const arch=document.querySelector('.silkArch'),img=arch.querySelector(n===0?'.dressPreview':'.others'),lang=document.documentElement.lang;
      arch.dataset.look=String(n);
      img.alt = descriptions[n][lang] || descriptions[n].en;
      arch.style.setProperty('--offset',[0,-33.333333333,-66.666666666][n]+'%');
      const note = document.querySelector('.visual-note');
      note.textContent = n===0 ? ({zh:'真丝旗袍 · AI 示意图',ms:'Cheongsam sutera · Pratonton AI',en:'Silk cheongsam · AI illustration'})[lang] : note.dataset[lang];
    }
    folds.forEach(el=>el.addEventListener('toggle',()=>{
     if(!el.open)return;
     folds.forEach(other=>{if(other!==el)other.open=false});
     switchProduct(Number(el.dataset.look));
    }));
    return () => switchProduct(look);
  }

  const campaign = {isActive, mount};
  if (typeof module === 'object' && module.exports) module.exports = campaign;
  else root.AnaCooShang = campaign;
})(globalThis);
