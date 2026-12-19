/* Milo và Cola — hai chú gấu vẽ gốc bằng SVG.
 * Milo lớn, màu mật ong, đeo khăn xanh mòng két và tai nghe: điềm đạm, đi
 * với Siro. Cola nhỏ, tròn, nâu sẫm như tên của mình, mặc yếm cam, có một
 * chỏm lông không chịu nằm yên: đi với Bul.
 * Vẽ bằng hình khối đơn giản để còn đọc được ở 48px trên màn hình chính.
 */
(function (root) {
  'use strict';

  var PALETTE = {
    milo: { fur: '#b97a45', furDark: '#9a6132', muzzle: '#f2d7b4', ear: '#8a5427', inner: '#e8b98a', cloth: '#0e7c7b', clothDark: '#0a5f5e', nose: '#3b2a20' },
    cola: { fur: '#6b4630', furDark: '#573723', muzzle: '#eecfa8', ear: '#4c3020', inner: '#c99a72', cloth: '#e2672a', clothDark: '#c04f1a', nose: '#2c1c12' }
  };

  function bear(which, mood) {
    var c = PALETTE[which] || PALETTE.milo;
    var little = which === 'cola';
    mood = mood || 'happy';
    // Cola tròn và thấp hơn, đầu to so với người; Milo cao và thon hơn một chút.
    var headR = little ? 47 : 43, headY = little ? 72 : 68;
    var bodyY = little ? 150 : 146, bodyRx = little ? 52 : 46, bodyRy = little ? 44 : 50;
    var earR = little ? 19 : 17, earX = little ? 38 : 36, earY = little ? 36 : 33;

    var arms = '';
    if (mood === 'cheer') {
      arms = '<g fill="' + c.fur + '">' +
        '<ellipse cx="40" cy="112" rx="15" ry="31" transform="rotate(34 40 112)"/>' +
        '<ellipse cx="160" cy="112" rx="15" ry="31" transform="rotate(-34 160 112)"/></g>' +
        '<g fill="' + c.inner + '"><ellipse cx="26" cy="90" rx="8" ry="11" transform="rotate(34 26 90)"/>' +
        '<ellipse cx="174" cy="90" rx="8" ry="11" transform="rotate(-34 174 90)"/></g>';
    } else if (mood === 'wave') {
      // Một tay vẫy chào, tay kia buông tự nhiên.
      arms = '<ellipse cx="46" cy="146" rx="14" ry="28" fill="' + c.fur + '" transform="rotate(16 46 146)"/>' +
        '<ellipse cx="164" cy="96" rx="14" ry="30" fill="' + c.fur + '" transform="rotate(-38 164 96)"/>' +
        '<ellipse cx="180" cy="72" rx="9" ry="12" fill="' + c.inner + '" transform="rotate(-38 180 72)"/>' +
        '<g fill="none" stroke="' + c.cloth + '" stroke-width="4.5" stroke-linecap="round">' +
        '<path d="M186 44q8-6 6-16M172 38q2-10-4-16"/></g>';
    } else if (mood === 'praise') {
      // Hai bàn tay chụm trước ngực như đang vỗ tay khen.
      arms = '<ellipse cx="58" cy="138" rx="13" ry="27" fill="' + c.fur + '" transform="rotate(-34 58 138)"/>' +
        '<ellipse cx="142" cy="138" rx="13" ry="27" fill="' + c.fur + '" transform="rotate(34 142 138)"/>' +
        '<g fill="' + c.inner + '"><ellipse cx="86" cy="122" rx="11" ry="14" transform="rotate(-18 86 122)"/>' +
        '<ellipse cx="114" cy="122" rx="11" ry="14" transform="rotate(18 114 122)"/></g>' +
        '<g fill="#f4b942"><path d="M100 84l3.5 8 8.5 1-6 6 1.5 8.5-7.5-4-7.5 4L94 99l-6-6 8.5-1z"/></g>';
    } else if (mood === 'listen') {
      // Một bàn tay đưa lên tai: cử chỉ "nghe nào" mà bé chưa đọc chữ cũng hiểu.
      arms = '<ellipse cx="46" cy="146" rx="14" ry="28" fill="' + c.fur + '" transform="rotate(18 46 146)"/>' +
        '<ellipse cx="158" cy="104" rx="14" ry="29" fill="' + c.fur + '" transform="rotate(-30 158 104)"/>' +
        '<ellipse cx="170" cy="84" rx="8" ry="11" fill="' + c.inner + '" transform="rotate(-30 170 84)"/>' +
        '<g fill="none" stroke="' + c.cloth + '" stroke-width="5" stroke-linecap="round">' +
        '<path d="M178 34a30 30 0 0 1 8 22"/><path d="M188 22a46 46 0 0 1 10 34"/></g>';
    } else {
      arms = '<g fill="' + c.fur + '">' +
        '<ellipse cx="44" cy="144" rx="14" ry="29" transform="rotate(16 44 144)"/>' +
        '<ellipse cx="156" cy="144" rx="14" ry="29" transform="rotate(-16 156 144)"/></g>';
    }

    var mouth = mood === 'cheer' || mood === 'praise' || (little && (mood === 'happy' || mood === 'wave'))
      ? '<path d="M86 ' + (headY + 22) + 'q14 16 28 0q-2 14-14 14t-14-14z" fill="#5a3423"/>' +
        '<ellipse cx="100" cy="' + (headY + 33) + '" rx="8" ry="4.5" fill="#e08a7a"/>'
      : mood === 'listen'
        ? '<circle cx="100" cy="' + (headY + 27) + '" r="5.5" fill="#5a3423"/>'
        : '<path d="M100 ' + (headY + 18) + 'v6m0 0q-9 9-17 3m17-3q9 9 17 3" fill="none" stroke="#5a3423" stroke-width="3.4" stroke-linecap="round"/>';

    var eyes = mood === 'cheer'
      ? '<g fill="none" stroke="#2e2018" stroke-width="4.4" stroke-linecap="round">' +
        '<path d="M70 ' + (headY - 2) + 'q8-9 16 0"/><path d="M114 ' + (headY - 2) + 'q8-9 16 0"/></g>'
      : '<g fill="#2e2018"><circle cx="78" cy="' + (headY - 4) + '" r="' + (little ? 6.4 : 5.6) + '"/>' +
        '<circle cx="122" cy="' + (headY - 4) + '" r="' + (little ? 6.4 : 5.6) + '"/></g>' +
        '<g fill="#fff"><circle cx="80.5" cy="' + (headY - 6.5) + '" r="2"/><circle cx="124.5" cy="' + (headY - 6.5) + '" r="2"/></g>';

    var outfit = little
      // Yếm cam có túi trước bụng.
      ? '<path d="M56 128q44-16 88 0l6 58q-50 16-100 0z" fill="' + c.cloth + '"/>' +
        '<path d="M66 112l14 6-4 18-14-4zM134 112l-14 6 4 18 14-4z" fill="' + c.clothDark + '"/>' +
        '<circle cx="72" cy="134" r="5" fill="#f4b942"/><circle cx="128" cy="134" r="5" fill="#f4b942"/>' +
        '<path d="M78 150h44v24q-22 10-44 0z" fill="' + c.clothDark + '"/>' +
        '<path d="M78 150h44" stroke="#f4b942" stroke-width="3.5" stroke-linecap="round"/>'
      // Khăn xanh và tai nghe: Milo là bạn lắng nghe.
      : '<ellipse cx="100" cy="' + (bodyY + 8) + '" rx="30" ry="34" fill="' + c.muzzle + '"/>' +
        '<path d="M58 106q42 20 84 0l4 18q-46 20-92 0z" fill="' + c.cloth + '"/>' +
        '<path d="M120 122l20 6-6 38-18-4z" fill="' + c.clothDark + '"/>' +
        '<g stroke="#f4b942" stroke-width="3" stroke-linecap="round"><path d="M118 158l16 3M119 166l15 3"/></g>';

    var headphones = little ? '' :
      '<path d="M56 66a46 46 0 0 1 88 0" fill="none" stroke="#25384a" stroke-width="8" stroke-linecap="round"/>' +
      '<rect x="44" y="60" width="20" height="34" rx="10" fill="#25384a"/>' +
      '<rect x="136" y="60" width="20" height="34" rx="10" fill="#25384a"/>' +
      '<rect x="50" y="67" width="8" height="20" rx="4" fill="#f4b942"/>' +
      '<rect x="142" y="67" width="8" height="20" rx="4" fill="#f4b942"/>';

    var tuft = little
      ? '<path d="M96 28q-4-16 6-22q2 10 8 12q4-10 12-12q0 14-8 20q8 0 12 6q-14 6-30-4z" fill="' + c.fur + '"/>'
      : '';

    return '<svg viewBox="0 0 200 200" role="img" aria-label="' + (little ? 'Gấu Cola' : 'Gấu Milo') + '" xmlns="http://www.w3.org/2000/svg">' +
      arms +
      '<ellipse cx="100" cy="' + bodyY + '" rx="' + bodyRx + '" ry="' + bodyRy + '" fill="' + c.fur + '"/>' +
      outfit +
      '<g><circle cx="' + (100 - earX) + '" cy="' + earY + '" r="' + earR + '" fill="' + c.fur + '"/>' +
      '<circle cx="' + (100 + earX) + '" cy="' + earY + '" r="' + earR + '" fill="' + c.fur + '"/>' +
      '<circle cx="' + (100 - earX) + '" cy="' + earY + '" r="' + (earR - 8) + '" fill="' + c.inner + '"/>' +
      '<circle cx="' + (100 + earX) + '" cy="' + earY + '" r="' + (earR - 8) + '" fill="' + c.inner + '"/></g>' +
      '<circle cx="100" cy="' + headY + '" r="' + headR + '" fill="' + c.fur + '"/>' +
      tuft +
      '<ellipse cx="100" cy="' + (headY + 20) + '" rx="' + (little ? 26 : 24) + '" ry="19" fill="' + c.muzzle + '"/>' +
      '<ellipse cx="100" cy="' + (headY + 11) + '" rx="10" ry="7.5" fill="' + c.nose + '"/>' +
      '<ellipse cx="96.5" cy="' + (headY + 8.5) + '" rx="3.4" ry="2.2" fill="#fff" opacity=".45"/>' +
      mouth + eyes +
      '<g fill="#e8907a" opacity=".5"><ellipse cx="64" cy="' + (headY + 14) + '" rx="9" ry="6"/>' +
      '<ellipse cx="136" cy="' + (headY + 14) + '" rx="9" ry="6"/></g>' +
      headphones +
      '</svg>';
  }

  // Icon app: Milo đeo tai nghe, Cola nấp bên cạnh, sóng âm ở giữa. Không cờ,
  // không chữ — ở 48px chữ chỉ thành vệt mờ.
  function iconSVG(size, maskable) {
    var pad = maskable ? 58 : 18;
    var inner = 512 - pad * 2;
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" width="' + (size || 512) + '" height="' + (size || 512) + '">' +
      '<rect width="512" height="512" rx="' + (maskable ? 0 : 112) + '" fill="#fff1da"/>' +
      '<circle cx="256" cy="270" r="' + (inner / 2) + '" fill="#d9efec"/>' +
      '<g fill="#f4b942"><circle cx="86" cy="96" r="11"/><circle cx="436" cy="80" r="8"/><circle cx="452" cy="420" r="11"/><circle cx="70" cy="404" r="7"/></g>' +
      '<g transform="translate(' + (pad + 6) + ',' + (pad + 44) + ') scale(' + (inner * 0.62 / 200) + ')">' +
      bear('milo', 'happy').replace(/<svg[^>]*>/, '').replace('</svg>', '') + '</g>' +
      '<g transform="translate(' + (512 - pad - inner * 0.52) + ',' + (pad + inner * 0.34) + ') scale(' + (inner * 0.52 / 200) + ')">' +
      bear('cola', 'cheer').replace(/<svg[^>]*>/, '').replace('</svg>', '') + '</g>' +
      '<g fill="none" stroke="#e2672a" stroke-width="13" stroke-linecap="round">' +
      '<path d="M300 92a58 58 0 0 1 16 42"/><path d="M336 66a94 94 0 0 1 26 68"/></g>' +
      '</svg>';
  }

  /* Khu vườn cuối buổi: mỗi từ ôn là một cây đã lớn được tưới, mỗi từ mới là
   * một mầm. Trẻ bốn tuổi đọc được bức tranh này trước khi đọc được con số. */
  function garden(which, reviews, fresh) {
    var plants = '';
    var total = Math.min(9, Math.max(1, reviews + fresh));
    for (var i = 0; i < total; i++) {
      var x = 34 + i * (332 / Math.max(1, total - 1 || 1)) + (total === 1 ? 150 : 0);
      var isNew = i >= total - Math.min(fresh, total);
      var h = isNew ? 26 : 52 + (i % 3) * 10;
      var y = 196;
      plants += '<path d="M' + x + ' ' + y + 'q-3-' + h / 2 + ' 0-' + h + '" fill="none" stroke="#3e7d4a" stroke-width="5" stroke-linecap="round"/>';
      if (isNew) {
        plants += '<path d="M' + x + ' ' + (y - h) + 'q-18-4-20-20q18-2 20 14q2-16 20-14q-2 16-20 20z" fill="#6fbf73"/>';
      } else {
        plants += '<circle cx="' + x + '" cy="' + (y - h - 12) + '" r="21" fill="#4f9d5d"/>' +
          '<circle cx="' + (x - 16) + '" cy="' + (y - h) + '" r="14" fill="#5fae6b"/>' +
          '<circle cx="' + (x + 16) + '" cy="' + (y - h - 2) + '" r="15" fill="#438a50"/>' +
          (i % 2 ? '<circle cx="' + (x + 7) + '" cy="' + (y - h - 14) + '" r="5" fill="#f4b942"/><circle cx="' + (x - 10) + '" cy="' + (y - h - 4) + '" r="4" fill="#e8907a"/>' : '');
      }
    }
    return '<svg viewBox="0 0 400 230" role="img" aria-label="Khu vườn từ vựng" xmlns="http://www.w3.org/2000/svg" style="width:100%;height:auto;display:block">' +
      '<rect width="400" height="230" rx="28" fill="#e8f3ec"/>' +
      '<circle cx="344" cy="46" r="27" fill="#f4b942"/><g stroke="#f4b942" stroke-width="5" stroke-linecap="round">' +
      '<path d="M344 6v10M306 16l7 7M382 16l-7 7M300 46h11M377 46h11"/></g>' +
      '<g fill="#ffffff" opacity=".92"><ellipse cx="78" cy="44" rx="34" ry="15"/><ellipse cx="106" cy="36" rx="24" ry="13"/>' +
      '<ellipse cx="212" cy="30" rx="26" ry="11"/></g>' +
      '<path d="M0 178q100-26 200-8t200 4v56H0z" fill="#cde6c8"/>' +
      '<path d="M0 198q120-18 220-6t180 2v36H0z" fill="#a9d3a4"/>' +
      plants +
      '<g transform="translate(148,86) scale(0.72)">' + bear(which, 'cheer').replace(/<svg[^>]*>/, '').replace('</svg>', '') + '</g>' +
      '</svg>';
  }

  root.KidsBears = { bear: bear, iconSVG: iconSVG, garden: garden, PALETTE: PALETTE };
})(typeof self !== 'undefined' ? self : this);
