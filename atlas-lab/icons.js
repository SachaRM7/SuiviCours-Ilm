const icons = {
  home: "M3 10 12 3 21 10V21H15V14Q12 11 9 14V21H3Z",
  book: "M12 6Q7 3 2 5V20Q7 18 12 21Q17 18 22 20V5Q17 3 12 6V21",
  stack: "M2 7 12 2 22 7 12 12Z M2 12 12 17 22 12M2 17 12 22 22 17",
  cards: "M10 6H21V21H10Z M7 18 2 17 5 3 16 5 M13 11H18M13 14H16",
  note: "M6 3H20V21H6Z M3 7H8M3 12H8M3 17H8M12 7H16",
  lang: "M3 5H15M9 2V5M5 8Q7 14 12 16M13 5Q12 13 3 17M12 21 17 9 22 21M14 17H20",
  find: "M18 10.5A7.5 7.5 0 1 1 3 10.5A7.5 7.5 0 1 1 18 10.5M16 16 22 22",
  menu: "M3 6H21M3 12H21M3 18H15",
  next: "M9 6 15 12 9 18",
  arr: "M3 12H21M14 5 21 12 14 19",
  back: "M21 12H3M10 5 3 12 10 19",
  close: "M5 5 19 19M19 5 5 19",
  tag: "M6 3H18V21L12 17 6 21Z",
  cal: "M3 5H21V21H3ZM7 3V7M17 3V7M3 10H21M8 15H11",
  time: "M21 12A9 9 0 1 1 3 12A9 9 0 1 1 21 12M12 7V12L16 14",
  compass: "M21 12A9 9 0 1 1 3 12A9 9 0 1 1 21 12M8 16 10 10 16 8 14 14Z",
  page: "M5 2H15L20 7V22H5ZM14 2V8H20M8 12H16M8 16H13",
  list: "M3 6H4M3 12H4M3 18H4M9 6H21M9 12H21M9 18H21",
  pen: "M3 21 5 15 17 3 21 7 9 19ZM14 6 18 10M5 15 9 19",
  tree: "M8 3H16V9H8ZM12 9V12M6 16V12H18V16M3 16H9V21H3ZM15 16H21V21H15Z",
  down: "M12 3V16M6 10 12 16 18 10M3 16V21H21V16",
  tick: "M3 13 9 19 21 5",
  more: "M5 12h.2M12 12h.2M19 12h.2",
  flag: "M5 22V4Q9 1 14 4T21 4V14Q17 16 13 14T5 14",
  alert: "M12 2 2 21H22ZM12 9V14M12 17V17.2",
  plus: "M4 12H20M12 4V20",
  play: "M6 4V20L20 12Z",
  tuning:
    "M2 7H7M12 7H22M2 17H13M18 17H22M12 7A2.5 2.5 0 1 1 7 7A2.5 2.5 0 1 1 12 7M18 17A2.5 2.5 0 1 1 13 17A2.5 2.5 0 1 1 18 17",
  lens: "M12 2Q12 12 22 12Q12 12 12 22Q12 12 2 12Q12 12 12 2Z",
};
const icon = (k) =>
  k
    ? '<svg class="icon" aria-hidden="true" viewBox="0 0 24 24"><path d="' +
      icons[k] +
      '"/></svg>'
    : "";
const brand =
  '<svg viewBox="0 0 48 48" width="40" aria-hidden="true">' +
  Array.from(
    { length: 8 },
    (_, i) =>
      '<path fill="currentColor" transform="rotate(' +
      45 * i +
      ' 24 24)" d="M24 0L30 12 24 21 18 12ZM24 6L21 12 24 17Z" fill-rule="evenodd"/>',
  ).join("") +
  "</svg>Ilm";
function print(n = 0) {
  let [a, b, c] = [
    ["#184e57", "#9cc8bb", "#f6d692"],
    ["#b15839", "#f2ac7a", "#fff2c5"],
    ["#354f40", "#b5c293", "#f6deb1"],
    ["#263b57", "#859da8", "#f4be82"],
  ][n % 4];
  let design = [
    '<circle cx="50" cy="50" r="36" fill="' +
      b +
      '"/>' +
      Array.from(
        { length: 8 },
        (_, j) =>
          '<path d="M' +
          (6 + j * 5) +
          " 112V54a" +
          (44 - j * 5) +
          " " +
          (44 - j * 5) +
          " 0 1 1 " +
          (88 - j * 10) +
          ' 0V112" fill="none" stroke="' +
          a +
          '" stroke-width="2.4"/>',
      ).join("") +
      '<circle cx="50" cy="38" r="12" fill="' +
      c +
      '"/>',
    Array.from(
      { length: 18 },
      (_, j) =>
        '<ellipse rx="17" ry="43" cx="50" cy="50" transform="rotate(' +
        10 * j +
        ' 50 50)" stroke="' +
        c +
        '" fill="none" stroke-width=".92"/>',
    ).join("") +
      '<circle cx="50" cy="50" r="11" fill="' +
      b +
      '"/>',
    Array.from(
      { length: 14 },
      (_, j) =>
        '<circle cx="' +
        j * 9 +
        '" cy="' +
        (80 - 32 * Math.sin(j / 3)) +
        '" r="34" fill="' +
        a +
        '" stroke="' +
        c +
        '" stroke-width="1.7"/>',
    ).join("") +
      '<circle cx="19" cy="17" r="10" fill="' +
      b +
      '"/>',
    '<path fill="' +
      b +
      '" d="M0 0h50v50H0zM50 50h50v50H50z"/><circle fill="' +
      c +
      '" cx="50" cy="50" r="30"/><path fill="' +
      a +
      '" d="M20 50Q50 50 50 20Q50 50 80 50Q50 50 50 80Q50 50 20 50"/>',
  ];
  if (n >= 4)
    design[n % 4] =
      '<g fill="none" stroke="' +
      c +
      '" stroke-width="2">' +
      Array.from(
        { length: 10 },
        (_, i) =>
          [
            '<rect x="' +
              i * 5 +
              '" y="' +
              i * 5 +
              '" width="' +
              (100 - i * 10) +
              '" height="' +
              (100 - i * 10) +
              '" transform="rotate(' +
              i * 9 +
              ' 50 50)"/>',
            '<path d="M' +
              i * 12 +
              " 0L50 50L" +
              i * 12 +
              " 100 M0 " +
              i * 12 +
              "L50 50L100 " +
              i * 12 +
              '"/>',
            '<path d="M0 ' +
              i * 12 +
              "Q25 " +
              (i * 12 - 36) +
              " 50 " +
              i * 12 +
              " T100 " +
              i * 12 +
              '"/>',
            '<circle cx="20" cy="50" r="' +
              i * 7 +
              '"/><circle cx="80" cy="50" r="' +
              i * 7 +
              '"/>',
          ][n - 4],
      ).join("") +
      "</g>";
  return (
    '<svg preserveAspectRatio="xMidYMid slice" class="print" aria-hidden="true" viewBox="0 0 100 100"><path fill="' +
    a +
    '" d="M0 0h100v100H0z"/>' +
    design[n % 4] +
    "</svg>"
  );
}
