/**
 * All icons in Crownhold are original SVG shapes drawn with paths, circles,
 * rectangles and polygons. No emoji, fonts, or external assets are used.
 */

const ICON_NODES = {
  coin: (
    <>
      <circle cx="16" cy="16" r="11" fill="currentColor" fillOpacity="0.16" />
      <circle cx="16" cy="16" r="11" />
      <circle cx="16" cy="16" r="7.5" strokeWidth="1.3" />
      <path d="M12.5 18.5 L12 13.5 L14.3 15.5 L16 12.5 L17.7 15.5 L20 13.5 L19.5 18.5 Z" fill="currentColor" stroke="none" />
    </>
  ),
  coins: (
    <>
      <ellipse cx="12" cy="20" rx="8" ry="3.5" fill="currentColor" fillOpacity="0.15" />
      <ellipse cx="12" cy="20" rx="8" ry="3.5" />
      <path d="M4 16.5 v3.5 M20 16.5 v3.5 M4 20 v3 M20 20 v3" />
      <ellipse cx="12" cy="16.5" rx="8" ry="3.5" />
      <path d="M12 16.5 m-2.2 0 a2.2 1 0 1 0 4.4 0 a2.2 1 0 1 0 -4.4 0" fill="currentColor" stroke="none" opacity="0.6" />
      <ellipse cx="19" cy="10" rx="8" ry="3.5" fill="currentColor" fillOpacity="0.2" />
      <ellipse cx="19" cy="10" rx="8" ry="3.5" />
      <path d="M11 10 v4.5 M27 10 v4.5" />
    </>
  ),
  crown: (
    <>
      <path d="M5 22 L3.5 9 L10.5 14.5 L16 6 L21.5 14.5 L28.5 9 L27 22 Z" fill="currentColor" fillOpacity="0.22" />
      <path d="M5 22 L3.5 9 L10.5 14.5 L16 6 L21.5 14.5 L28.5 9 L27 22 Z" />
      <rect x="5" y="24" width="22" height="3.5" rx="1.2" fill="currentColor" />
      <circle cx="16" cy="18" r="2" fill="currentColor" stroke="none" />
      <circle cx="3.5" cy="8" r="1.6" fill="currentColor" stroke="none" />
      <circle cx="16" cy="4.8" r="1.8" fill="currentColor" stroke="none" />
      <circle cx="28.5" cy="8" r="1.6" fill="currentColor" stroke="none" />
    </>
  ),
  jewel: (
    <>
      <polygon points="10,6 22,6 28,13 16,27 4,13" fill="currentColor" fillOpacity="0.2" />
      <polygon points="10,6 22,6 28,13 16,27 4,13" />
      <path d="M4 13 H28 M10 6 L13 13 L16 27 M22 6 L19 13 L16 27 M10 6 L16 13 L22 6" strokeWidth="1.4" />
    </>
  ),
  seal: (
    <>
      <circle cx="16" cy="15" r="11" fill="currentColor" fillOpacity="0.16" />
      <circle cx="16" cy="15" r="11" />
      <circle cx="16" cy="15" r="7.5" />
      <path d="M12 17 L11 12.5 L14 14.5 L16 11.5 L18 14.5 L21 12.5 L20 17 Z" fill="currentColor" stroke="none" />
      <path d="M10 24 L8 29 L12 27.5 L14 30 L16 25 M22 24 L24 29 L20 27.5 L18 30 L16 25" />
    </>
  ),
  scroll: (
    <>
      <path d="M8 7 H23 C25.5 7 26 9 26 10 V23 C26 25.5 24 26.5 22 26.5 H8" fill="currentColor" fillOpacity="0.15" />
      <path d="M8 7 H23 C25.5 7 26 9 26 10 V23 C26 25.5 24 26.5 22 26.5 H8" />
      <path d="M8 7 C5.5 7 5 9 5 10 C5 11.5 6 12 8 12 H10 V24 C10 26 8.5 26.5 7 26.5" />
      <path d="M13 12 H22 M13 16 H22 M13 20 H19" strokeWidth="1.6" />
    </>
  ),
  scepter: (
    <>
      <path d="M9 23 L22 10" strokeWidth="3" />
      <path d="M7 26 L10 23" strokeWidth="4" />
      <circle cx="23" cy="9" r="5" fill="currentColor" fillOpacity="0.25" />
      <circle cx="23" cy="9" r="5" />
      <path d="M23 1.5 V4 M30.5 9 H28 M16 9 H18.5 M28.3 3.8 L26.6 5.4" strokeWidth="1.6" />
    </>
  ),
  gavel: (
    <>
      <rect x="7" y="5" width="12" height="8" rx="2" transform="rotate(45 13 9)" fill="currentColor" fillOpacity="0.2" />
      <rect x="7" y="5" width="12" height="8" rx="2" transform="rotate(45 13 9)" />
      <path d="M14.5 13.5 L24.5 23.5" strokeWidth="3" />
      <path d="M5 27 H21" strokeWidth="2.5" />
    </>
  ),
  shield: (
    <>
      <path d="M16 4 L26 7.5 V16 C26 22 21 26.5 16 28.5 C11 26.5 6 22 6 16 V7.5 Z" fill="currentColor" fillOpacity="0.18" />
      <path d="M16 4 L26 7.5 V16 C26 22 21 26.5 16 28.5 C11 26.5 6 22 6 16 V7.5 Z" />
      <path d="M16 8.5 L16 23 M10.5 14 H21.5" />
    </>
  ),
  castle: (
    <>
      <path d="M5 27 V15 H8 V12 H11 V15 H13 V27 M19 27 V15 H21 V12 H24 V15 H27 V27" fill="currentColor" fillOpacity="0.18" />
      <path d="M5 27 V15 H8 V12 H11 V15 H13 V27 M19 27 V15 H21 V12 H24 V15 H27 V27 M5 27 H27" />
      <path d="M12 27 V11 L16 7 L20 11 V27" />
      <path d="M16 7 V2.5 L20 4 L16 5.5" />
      <path d="M14.5 27 V22 A1.5 1.5 0 0 1 17.5 22 V27" fill="currentColor" stroke="none" />
    </>
  ),
  sword: (
    <>
      <path d="M24 4 L28 4 L28 8 L13 23 L9 19 Z" fill="currentColor" fillOpacity="0.18" />
      <path d="M24 4 L28 4 L28 8 L13 23 L9 19 Z" />
      <path d="M7 17 L15 25" strokeWidth="2.6" />
      <path d="M10 21 L5 26" strokeWidth="3" />
      <circle cx="4.5" cy="26.5" r="1.5" fill="currentColor" />
    </>
  ),
  quill: (
    <>
      <path d="M26 4 C16 5 8 13 7 23 L11 25 C21 24 27 14 26 4 Z" fill="currentColor" fillOpacity="0.18" />
      <path d="M26 4 C16 5 8 13 7 23 L11 25 C21 24 27 14 26 4 Z" />
      <path d="M5 28 L21 12" />
      <path d="M13 19 H19 M16 16 V21" strokeWidth="1.5" />
    </>
  ),
  book: (
    <>
      <path d="M5 6 H13 C15 6 16 7 16 9 C16 7 17 6 19 6 H27 V24 H19 C17 24 16 25 16 26 C16 25 15 24 13 24 H5 Z" fill="currentColor" fillOpacity="0.16" />
      <path d="M5 6 H13 C15 6 16 7 16 9 C16 7 17 6 19 6 H27 V24 H19 C17 24 16 25 16 26 C16 25 15 24 13 24 H5 Z" />
      <path d="M16 9 V26 M8 10.5 H12 M8 14.5 H12 M20 10.5 H24 M20 14.5 H24" strokeWidth="1.5" />
    </>
  ),
  hourglass: (
    <>
      <path d="M8 5 H24 M8 27 H24 M9 5 C9 12 14 14 16 16 C18 14 23 12 23 5 M9 27 C9 20 14 18 16 16 C18 18 23 20 23 27" fill="currentColor" fillOpacity="0.15" />
      <path d="M8 5 H24 M8 27 H24 M9 5 C9 12 14 14 16 16 C18 14 23 12 23 5 M9 27 C9 20 14 18 16 16 C18 18 23 20 23 27" />
      <path d="M13 24 H19 L16 20 Z" fill="currentColor" stroke="none" />
    </>
  ),
  chart: (
    <>
      <path d="M5 5 V27 H27" />
      <path d="M10 23 V17 M16 23 V11 M22 23 V7" strokeWidth="3.2" />
    </>
  ),
  medal: (
    <>
      <path d="M10 3 L13 12 H19 L22 3" />
      <path d="M14 3 L16 9 L18 3" strokeWidth="2" />
      <circle cx="16" cy="20" r="8.5" fill="currentColor" fillOpacity="0.2" />
      <circle cx="16" cy="20" r="8.5" />
      <polygon points="16,15 17.5,18.3 21,18.6 18.4,21 19.2,24.4 16,22.6 12.8,24.4 13.6,21 11,18.6 14.5,18.3" fill="currentColor" stroke="none" />
    </>
  ),
  trophy: (
    <>
      <path d="M10 5 H22 V12 C22 16.5 19.5 19 16 19 C12.5 19 10 16.5 10 12 Z" fill="currentColor" fillOpacity="0.2" />
      <path d="M10 5 H22 V12 C22 16.5 19.5 19 16 19 C12.5 19 10 16.5 10 12 Z" />
      <path d="M10 7 H6 C6 13 8 15 11 15 M22 7 H26 C26 13 24 15 21 15" />
      <path d="M16 19 V24 M11 26.5 H21 M12.5 24 H19.5" />
    </>
  ),
  laurel: (
    <>
      <path d="M8 25 C4 20 4 12 10 6 M24 25 C28 20 28 12 22 6" />
      <path d="M6 19 C3 18 3 15 5 14 M5 13 C3 11 4 8 7 9 M9 8 C8 5 11 4 12 6" strokeWidth="2.6" />
      <path d="M26 19 C29 18 29 15 27 14 M27 13 C29 11 28 8 25 9 M23 8 C24 5 21 4 20 6" strokeWidth="2.6" />
      <circle cx="16" cy="15" r="4.5" fill="currentColor" fillOpacity="0.3" />
      <path d="M13 25 L16 22 L19 25 L16 28 Z" fill="currentColor" />
    </>
  ),
  star: (
    <>
      <polygon points="16,3 19.6,11.2 28.5,12 22,18 23.9,27 16,22.5 8.1,27 10,18 3.5,12 12.4,11.2" fill="currentColor" fillOpacity="0.25" />
      <polygon points="16,3 19.6,11.2 28.5,12 22,18 23.9,27 16,22.5 8.1,27 10,18 3.5,12 12.4,11.2" />
    </>
  ),
  spark: (
    <>
      <path d="M16 2 L19 13 L30 16 L19 19 L16 30 L13 19 L2 16 L13 13 Z" fill="currentColor" fillOpacity="0.35" />
      <path d="M16 2 L19 13 L30 16 L19 19 L16 30 L13 19 L2 16 L13 13 Z" />
    </>
  ),
  sun: (
    <>
      <circle cx="16" cy="16" r="6.5" fill="currentColor" fillOpacity="0.25" />
      <circle cx="16" cy="16" r="6.5" />
      <path d="M16 2.5 V6 M16 26 V29.5 M2.5 16 H6 M26 16 H29.5 M6.5 6.5 L9 9 M23 23 L25.5 25.5 M25.5 6.5 L23 9 M9 23 L6.5 25.5" />
    </>
  ),
  moon: (
    <>
      <path d="M24 20.5 A10 10 0 1 1 12 6 A8 8 0 0 0 24 20.5 Z" fill="currentColor" fillOpacity="0.25" />
      <path d="M24 20.5 A10 10 0 1 1 12 6 A8 8 0 0 0 24 20.5 Z" />
      <circle cx="23" cy="8" r="1.5" fill="currentColor" stroke="none" />
    </>
  ),
  gear: (
    <>
      <circle cx="16" cy="16" r="5" fill="currentColor" fillOpacity="0.2" />
      <circle cx="16" cy="16" r="5" />
      <path d="M16 3 V7 M16 25 V29 M3 16 H7 M25 16 H29 M6.8 6.8 L9.6 9.6 M22.4 22.4 L25.2 25.2 M25.2 6.8 L22.4 9.6 M9.6 22.4 L6.8 25.2" strokeWidth="3.4" />
    </>
  ),
  key: (
    <>
      <circle cx="10" cy="11" r="6" fill="currentColor" fillOpacity="0.18" />
      <circle cx="10" cy="11" r="6" />
      <path d="M14.2 15.2 L26 27 M22 23 L25 20 M19.5 20.5 L22.5 17.5" strokeWidth="2.4" />
    </>
  ),
  lock: (
    <>
      <rect x="7" y="14" width="18" height="14" rx="2.5" fill="currentColor" fillOpacity="0.2" />
      <rect x="7" y="14" width="18" height="14" rx="2.5" />
      <path d="M11 14 V10 A5 5 0 0 1 21 10 V14" />
      <circle cx="16" cy="20" r="1.8" fill="currentColor" stroke="none" />
      <path d="M16 21.5 V24" />
    </>
  ),
  check: <path d="M6 17 L13 24 L26 8" strokeWidth="2.8" />,
  cross: <path d="M8 8 L24 24 M24 8 L8 24" strokeWidth="2.4" />,
  chevronDown: <path d="M8 12 L16 20 L24 12" strokeWidth="2.4" />,
  chevronRight: <path d="M12 8 L20 16 L12 24" strokeWidth="2.4" />,
  close: <path d="M9 9 L23 23 M23 9 L9 23" strokeWidth="2.4" />,
  info: (
    <>
      <circle cx="16" cy="16" r="12" fill="currentColor" fillOpacity="0.12" />
      <circle cx="16" cy="16" r="12" />
      <path d="M16 14.5 V22" strokeWidth="2.4" />
      <circle cx="16" cy="10" r="1.6" fill="currentColor" stroke="none" />
    </>
  ),
  help: (
    <>
      <circle cx="16" cy="16" r="12" fill="currentColor" fillOpacity="0.12" />
      <circle cx="16" cy="16" r="12" />
      <path d="M12 12 A4 4 0 1 1 16 16 V19" />
      <circle cx="16" cy="22.5" r="1.5" fill="currentColor" stroke="none" />
    </>
  ),
  keyboard: (
    <>
      <rect x="3" y="8" width="26" height="16" rx="3" fill="currentColor" fillOpacity="0.12" />
      <rect x="3" y="8" width="26" height="16" rx="3" />
      <path d="M7 12.5 H9 M12 12.5 H14 M17 12.5 H19 M22 12.5 H24 M7 16.5 H9 M12 16.5 H14 M17 16.5 H19 M22 16.5 H24 M9 20.5 H23" strokeWidth="2" />
    </>
  ),
  save: (
    <>
      <path d="M6 5 H22 L27 10 V27 H5 V5 Z" fill="currentColor" fillOpacity="0.15" />
      <path d="M6 5 H22 L27 10 V27 H5 V5 Z" />
      <path d="M10 5 V12 H20 V5 M10 27 V19 H22 V27" />
    </>
  ),
  download: (
    <>
      <path d="M16 5 V20 M10 15 L16 21 L22 15" strokeWidth="2.6" />
      <path d="M5 25 H27" strokeWidth="2.6" />
    </>
  ),
  upload: (
    <>
      <path d="M16 21 V6 M10 11 L16 5 L22 11" strokeWidth="2.6" />
      <path d="M5 26 H27" strokeWidth="2.6" />
    </>
  ),
  copy: (
    <>
      <rect x="10" y="10" width="17" height="18" rx="2.5" fill="currentColor" fillOpacity="0.15" />
      <rect x="10" y="10" width="17" height="18" rx="2.5" />
      <path d="M22 10 V5 H5 V22 H10" />
    </>
  ),
  trash: (
    <>
      <path d="M6 9 H26 M12 9 V5 H20 V9 M8.5 9 L10 27 H22 L23.5 9" fill="currentColor" fillOpacity="0.15" />
      <path d="M6 9 H26 M12 9 V5 H20 V9 M8.5 9 L10 27 H22 L23.5 9" />
      <path d="M13.5 13 V23 M18.5 13 V23" strokeWidth="1.6" />
    </>
  ),
  refresh: (
    <>
      <path d="M26 16 A10 10 0 1 1 22.5 8.5" />
      <path d="M23 3 V9 H17" strokeWidth="2.6" />
    </>
  ),
  palette: (
    <>
      <path d="M16 4 A12 12 0 0 0 16 28 C18 28 19 26.5 19 25 C19 23 21 22 23 22 H24 A5 5 0 0 0 29 17 C29 9.5 23 4 16 4 Z" fill="currentColor" fillOpacity="0.15" />
      <path d="M16 4 A12 12 0 0 0 16 28 C18 28 19 26.5 19 25 C19 23 21 22 23 22 H24 A5 5 0 0 0 29 17 C29 9.5 23 4 16 4 Z" />
      <circle cx="10" cy="12" r="1.5" fill="currentColor" stroke="none" />
      <circle cx="16" cy="9" r="1.5" fill="currentColor" stroke="none" />
      <circle cx="22" cy="12" r="1.5" fill="currentColor" stroke="none" />
      <circle cx="9" cy="19" r="1.5" fill="currentColor" stroke="none" />
    </>
  ),
  eye: (
    <>
      <path d="M3 16 C7 9.5 11 7.5 16 7.5 C21 7.5 25 9.5 29 16 C25 22.5 21 24.5 16 24.5 C11 24.5 7 22.5 3 16 Z" fill="currentColor" fillOpacity="0.15" />
      <path d="M3 16 C7 9.5 11 7.5 16 7.5 C21 7.5 25 9.5 29 16 C25 22.5 21 24.5 16 24.5 C11 24.5 7 22.5 3 16 Z" />
      <circle cx="16" cy="16" r="4" fill="currentColor" />
    </>
  ),
  bolt: (
    <>
      <polygon points="18,2 5,18 14,18 12,30 27,13 18,13" fill="currentColor" fillOpacity="0.28" />
      <polygon points="18,2 5,18 14,18 12,30 27,13 18,13" />
    </>
  ),
  flag: (
    <>
      <path d="M7 28 V4" strokeWidth="2.4" />
      <path d="M7 5 H25 L21 11 L25 17 H7 Z" fill="currentColor" fillOpacity="0.28" />
      <path d="M7 5 H25 L21 11 L25 17 H7 Z" />
    </>
  ),
  bell: (
    <>
      <path d="M8 22 C8 18 7 15 8 11 A8 8 0 0 1 24 11 C25 15 24 18 24 22 Z" fill="currentColor" fillOpacity="0.2" />
      <path d="M8 22 C8 18 7 15 8 11 A8 8 0 0 1 24 11 C25 15 24 18 24 22 Z" />
      <path d="M6 22 H26 M13 25.5 C13 28 19 28 19 25.5" />
      <path d="M16 3 V5" />
    </>
  ),
  herald: (
    <>
      <path d="M5 10 L21 5 V23 L5 18 Z" fill="currentColor" fillOpacity="0.25" />
      <path d="M5 10 L21 5 V23 L5 18 Z" />
      <path d="M21 8 C26 9 27 19 22 20" />
      <path d="M9 18.5 V26 H13 V19.5" />
    </>
  ),
  compass: (
    <>
      <circle cx="16" cy="16" r="12" fill="currentColor" fillOpacity="0.14" />
      <circle cx="16" cy="16" r="12" />
      <polygon points="21,11 18.5,18.5 11,21 13.5,13.5" fill="currentColor" stroke="none" />
    </>
  ),
  map: (
    <>
      <polygon points="4,8 11,5 21,8 28,5 28,24 21,27 11,24 4,27" fill="currentColor" fillOpacity="0.15" />
      <polygon points="4,8 11,5 21,8 28,5 28,24 21,27 11,24 4,27" />
      <path d="M11 5 V24 M21 8 V27" />
      <path d="M14 17 L17 14 M14 14 L17 17" strokeWidth="1.8" />
    </>
  ),
  // --- Guilds ---
  wheat: (
    <>
      <path d="M16 28 V6" strokeWidth="2" />
      <path d="M16 10 C11 10 10 5 11 4 C14 4 16 7 16 10 Z M16 10 C21 10 22 5 21 4 C18 4 16 7 16 10 Z" fill="currentColor" fillOpacity="0.25" />
      <path d="M16 17 C10 17 8 12 9 11 C13 11 16 14 16 17 Z M16 17 C22 17 24 12 23 11 C19 11 16 14 16 17 Z" fill="currentColor" fillOpacity="0.25" />
      <path d="M16 24 C10 24 7 19 8 18 C12 18 16 21 16 24 Z M16 24 C22 24 25 19 24 18 C20 18 16 21 16 24 Z" fill="currentColor" fillOpacity="0.25" />
      <path d="M16 10 C11 10 10 5 11 4 C14 4 16 7 16 10 Z M16 10 C21 10 22 5 21 4 C18 4 16 7 16 10 Z M16 17 C10 17 8 12 9 11 C13 11 16 14 16 17 Z M16 17 C22 17 24 12 23 11 C19 11 16 14 16 17 Z" />
    </>
  ),
  anvil: (
    <>
      <path d="M4 10 H28 L23 15 H19 V19 H23 V24 H9 V19 H13 V15 C8 15 5 13 4 10 Z" fill="currentColor" fillOpacity="0.25" />
      <path d="M4 10 H28 L23 15 H19 V19 H23 V24 H9 V19 H13 V15 C8 15 5 13 4 10 Z" />
      <path d="M10 27 H22" strokeWidth="2.6" />
      <path d="M20 5 L22 2 M25 6 L28 5" strokeWidth="1.8" />
    </>
  ),
  scales: (
    <>
      <path d="M16 4 V26 M9 27 H23 M6 9 H26" strokeWidth="2" />
      <path d="M6 9 L2.5 19 H9.5 Z M6 9 L9.5 19" fill="currentColor" fillOpacity="0.22" />
      <path d="M26 9 L22.5 19 H29.5 Z" fill="currentColor" fillOpacity="0.22" />
      <path d="M26 9 L22.5 19 H29.5 L26 9 Z" />
      <path d="M3 19 C4 22 8 22 9 19 M23 19 C24 22 28 22 29 19" />
    </>
  ),
  orb: (
    <>
      <circle cx="16" cy="17" r="9" fill="currentColor" fillOpacity="0.22" />
      <circle cx="16" cy="17" r="9" />
      <ellipse cx="16" cy="17" rx="13" ry="4" transform="rotate(-25 16 17)" strokeWidth="1.4" />
      <path d="M16 3 L17.3 7 L21.5 7.3 L18 9.8 L19 14 L16 11.5 L13 14 L14 9.8 L10.5 7.3 L14.7 7 Z" fill="currentColor" stroke="none" transform="scale(0.6) translate(10 0)" opacity="0" />
      <path d="M16 12 L17 15 L20 16 L17 17 L16 20 L15 17 L12 16 L15 15 Z" fill="currentColor" stroke="none" />
      <path d="M12 28 H20" strokeWidth="2.4" />
    </>
  ),
  // --- Buildings ---
  farm: (
    <>
      <path d="M5 28 V17 L13 10 L21 17 V28 Z" fill="currentColor" fillOpacity="0.2" />
      <path d="M5 28 V17 L13 10 L21 17 V28 H5 Z" />
      <path d="M10 28 V21 H16 V28 M10 21 L16 28 M16 21 L10 28" strokeWidth="1.4" />
      <path d="M25 27 V16 M25 20 C22 20 22 16 23 16 M25 20 C28 20 28 16 27 16" strokeWidth="1.6" />
    </>
  ),
  forge: (
    <>
      <path d="M3 13 H26 L21 18 H17 V21 H20 V25 H9 V21 H12 V18 C6 18 4 15 3 13 Z" fill="currentColor" fillOpacity="0.25" />
      <path d="M3 13 H26 L21 18 H17 V21 H20 V25 H9 V21 H12 V18 C6 18 4 15 3 13 Z" />
      <path d="M22 3 L28 9 M19 5 L24 10" strokeWidth="2.4" />
    </>
  ),
  market: (
    <>
      <path d="M5 15 H27 V28 H5 Z" fill="currentColor" fillOpacity="0.16" />
      <path d="M5 15 V28 H27 V15" />
      <path d="M3 15 L6 7 H26 L29 15 Z" fill="currentColor" fillOpacity="0.28" />
      <path d="M3 15 L6 7 H26 L29 15 Z" />
      <path d="M9 7 L8 15 M15 7 V15 M21 7 L22 15" strokeWidth="1.5" />
      <rect x="10" y="20" width="12" height="8" rx="1" fill="currentColor" fillOpacity="0.35" stroke="none" />
    </>
  ),
  granary: (
    <>
      <path d="M8 28 V13 C8 6 24 6 24 13 V28 Z" fill="currentColor" fillOpacity="0.2" />
      <path d="M8 28 V13 C8 6 24 6 24 13 V28 H8 Z" />
      <path d="M8 14 H24 M8 19 H24 M8 24 H24 M16 9 V28" strokeWidth="1.3" />
      <path d="M4 28 H28" strokeWidth="2.4" />
    </>
  ),
  scriptorium: (
    <>
      <path d="M7 28 V13 L16 5 L25 13 V28 Z" fill="currentColor" fillOpacity="0.18" />
      <path d="M7 28 V13 L16 5 L25 13 V28 H7 Z" />
      <path d="M16 5 V2" strokeWidth="2.4" />
      <circle cx="16" cy="14" r="3" fill="currentColor" fillOpacity="0.35" strokeWidth="1.4" />
      <path d="M12 28 V21 A4 4 0 0 1 20 21 V28" />
      <path d="M4 28 H28" strokeWidth="2.2" />
    </>
  ),
  mint: (
    <>
      <path d="M6 14 C6 5 26 5 26 14 Z" fill="currentColor" fillOpacity="0.25" />
      <path d="M6 14 C6 5 26 5 26 14 Z" />
      <path d="M4 14 H28 M5 26 H27 M6 26 V14 M26 26 V14 M11 14 V26 M21 14 V26" strokeWidth="2" />
      <circle cx="16" cy="19" r="3" fill="currentColor" stroke="none" />
      <path d="M16 3.5 V6" />
    </>
  ),
  foundry: (
    <>
      <path d="M4 27 V17 L11 13 V17 L18 13 V17 L25 13 V27 Z" fill="currentColor" fillOpacity="0.22" />
      <path d="M4 27 V17 L11 13 V17 L18 13 V17 L25 13 V27 H4 Z" />
      <path d="M21 14 V5 H25 V15 M21 5 H25" />
      <path d="M8 22 H10 M14 22 H16 M20 22 H22" strokeWidth="2.4" />
    </>
  ),
  observatory: (
    <>
      <path d="M8 27 V18 C8 9 24 9 24 18 V27 Z" fill="currentColor" fillOpacity="0.18" />
      <path d="M8 27 V18 C8 9 24 9 24 18 V27 H8 Z" />
      <path d="M14 13 L22 5 L25 8 L17 16" fill="currentColor" strokeWidth="2" />
      <path d="M5 27 H27" strokeWidth="2.4" />
    </>
  ),
  fleet: (
    <>
      <path d="M4 21 L7 26 H23 L28 21 Z" fill="currentColor" fillOpacity="0.25" />
      <path d="M4 21 L7 26 H23 L28 21 Z" />
      <path d="M15 3 V21 M15 4 C22 8 23 14 16 18 M14 6 C9 9 8 14 14 18" fill="currentColor" fillOpacity="0.2" />
      <path d="M15 3 V21 M15 4 C22 8 23 14 16 18 M14 6 C9 9 8 14 14 18" />
    </>
  ),
  exchange: (
    <>
      <path d="M5 16 C5 6 27 6 27 16 Z" fill="currentColor" fillOpacity="0.25" />
      <path d="M5 16 C5 6 27 6 27 16 H5 Z" />
      <path d="M3 16 H29 M4 27 H28 M7 16 V27 M12 16 V27 M20 16 V27 M25 16 V27" strokeWidth="1.8" />
      <path d="M16 27 V20 A2.5 2.5 0 0 1 21 20" strokeWidth="0" />
      <circle cx="16" cy="5" r="1.8" fill="currentColor" stroke="none" />
    </>
  ),
  sanctum: (
    <>
      <polygon points="16,2 23,12 20,26 12,26 9,12" fill="currentColor" fillOpacity="0.28" />
      <polygon points="16,2 23,12 20,26 12,26 9,12" />
      <path d="M16 2 V26 M9 12 H23" strokeWidth="1.3" />
      <ellipse cx="16" cy="28.5" rx="11" ry="2.5" strokeWidth="1.5" strokeDasharray="3 2" />
    </>
  ),
  crucible: (
    <>
      <path d="M6 19 H26 L22 28 H10 Z" fill="currentColor" fillOpacity="0.25" />
      <path d="M6 19 H26 L22 28 H10 Z" />
      <path d="M16 16 C11 15 10 10 13 6 C13 10 15 10 16 7 C17 4 20 4 20 3 C23 8 22 15 16 16 Z" fill="currentColor" fillOpacity="0.4" />
      <path d="M16 16 C11 15 10 10 13 6 C13 10 15 10 16 7 C17 4 20 4 20 3 C23 8 22 15 16 16 Z" />
    </>
  ),
  // Extra symbols for upgrades / achievements / events
  ring: (
    <>
      <circle cx="16" cy="19" r="9" fill="currentColor" fillOpacity="0.12" />
      <circle cx="16" cy="19" r="9" />
      <polygon points="16,2 22,7 16,12 10,7" fill="currentColor" fillOpacity="0.35" />
      <polygon points="16,2 22,7 16,12 10,7" />
    </>
  ),
  hammers: (
    <>
      <path d="M7 7 L25 25" strokeWidth="3" />
      <path d="M4 11 L11 4 L15 8 L8 15 Z" fill="currentColor" />
      <path d="M25 7 L7 25" strokeWidth="3" />
      <path d="M21 4 L28 11 L24 15 L17 8 Z" fill="currentColor" />
    </>
  ),
  magnify: (
    <>
      <circle cx="13" cy="13" r="8" fill="currentColor" fillOpacity="0.2" />
      <circle cx="13" cy="13" r="8" />
      <path d="M19 19 L27 27" strokeWidth="3" />
      <path d="M13 9 V17 M9 13 H17" strokeWidth="1.8" />
    </>
  ),
  bridge: (
    <>
      <path d="M3 15 H29 M3 23 H29" />
      <path d="M4 23 C8 13 12 13 16 23 C20 13 24 13 28 23" fill="currentColor" fillOpacity="0.18" />
      <path d="M4 23 C8 13 12 13 16 23 C20 13 24 13 28 23" />
      <path d="M7 10 V15 M12 10 V15 M16 10 V15 M20 10 V15 M25 10 V15" strokeWidth="1.6" />
    </>
  ),
  drop: (
    <>
      <path d="M16 3 C21 11 25 15 25 20 A9 9 0 0 1 7 20 C7 15 11 11 16 3 Z" fill="currentColor" fillOpacity="0.22" />
      <path d="M16 3 C21 11 25 15 25 20 A9 9 0 0 1 7 20 C7 15 11 11 16 3 Z" />
      <path d="M11.5 20 C11.5 23 13.5 24 15 24" strokeWidth="1.6" />
    </>
  ),
  flame: (
    <>
      <path d="M16 3 C21 10 25 14 25 20 A9 9 0 0 1 7 20 C7 14 11 10 13 7 C13 11 15 12 16 9 C17 7 16 5 16 3 Z" fill="currentColor" fillOpacity="0.3" />
      <path d="M16 3 C21 10 25 14 25 20 A9 9 0 0 1 7 20 C7 14 11 10 13 7 C13 11 15 12 16 9 C17 7 16 5 16 3 Z" />
    </>
  ),
  comet: (
    <>
      <circle cx="21" cy="21" r="6.5" fill="currentColor" fillOpacity="0.35" />
      <circle cx="21" cy="21" r="6.5" />
      <path d="M15 16 L4 5 M17 11 L10 4 M11 17 L4 10" strokeWidth="2.2" />
    </>
  ),
  dragon: (
    <>
      <path d="M6 25 C9 20 10 14 8 9 L13 11 L15 4 L20 9 L27 11 L23 15 L26 18 L18 19 C17 23 20 25 25 26 H6 Z" fill="currentColor" fillOpacity="0.25" />
      <path d="M6 25 C9 20 10 14 8 9 L13 11 L15 4 L20 9 L27 11 L23 15 L26 18 L18 19 C17 23 20 25 25 26 H6 Z" />
      <circle cx="19" cy="12" r="1.2" fill="currentColor" stroke="none" />
    </>
  ),
  dragonShield: (
    <>
      <path d="M16 3 L27 7 V16 C27 23 21 27 16 29 C11 27 5 23 5 16 V7 Z" fill="currentColor" fillOpacity="0.2" />
      <path d="M16 3 L27 7 V16 C27 23 21 27 16 29 C11 27 5 23 5 16 V7 Z" />
      <path d="M10 20 C12 16 12 13 11 11 L15 13 L17 9 L20 13 L23 14 L20 16 L18 18 L14 18 Z" fill="currentColor" stroke="none" />
    </>
  ),
};

export type IconName = keyof typeof ICON_NODES;

export interface IconProps {
  name: IconName;
  size?: number | string;
  className?: string;
  strokeWidth?: number;
}

export function Icon({
  name,
  size = 20,
  className = '',
  strokeWidth = 1.9,
}: IconProps) {
  return (
    <svg
      viewBox="0 0 32 32"
      width={size}
      height={size}
      className={`inline-block shrink-0 ${className}`}
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {ICON_NODES[name] ?? ICON_NODES.crown}
    </svg>
  );
}

/** Original heraldic crest used in the header and ceremonies. */
export function RoyalCrest({
  className = '',
  size = 48,
}: {
  className?: string;
  size?: number;
}) {
  return (
    <svg
      viewBox="0 0 80 88"
      width={size}
      height={size * 1.1}
      className={`inline-block shrink-0 ${className}`}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="crest-gold" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#f6d778" />
          <stop offset="55%" stopColor="#d9a632" />
          <stop offset="100%" stopColor="#9c6a15" />
        </linearGradient>
        <linearGradient id="crest-field" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#a52636" />
          <stop offset="100%" stopColor="#5e1424" />
        </linearGradient>
      </defs>
      <path
        d="M10 16 Q40 6 70 16 V46 C70 66 54 77 40 82 C26 77 10 66 10 46 Z"
        fill="url(#crest-gold)"
      />
      <path
        d="M14 19 Q40 10.5 66 19 V45 C66 62.5 52 72.5 40 77 C28 72.5 14 62.5 14 45 Z"
        fill="url(#crest-field)"
        stroke="#f7dc85"
        strokeWidth="1.4"
      />
      <path d="M40 14 V76 M15 40 H65" stroke="#f4cf63" strokeWidth="2.5" opacity="0.55" />
      <path
        d="M24 49 L21.5 32 L31.5 39 L40 27 L48.5 39 L58.5 32 L56 49 Z"
        fill="url(#crest-gold)"
        stroke="#4b2d05"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <rect x="24" y="50" width="32" height="5" rx="2" fill="#f6d778" stroke="#4b2d05" strokeWidth="1.2" />
      <circle cx="40" cy="44" r="3.2" fill="#b82639" stroke="#4b2d05" strokeWidth="1" />
      <path
        d="M18 8 L23 1 L28 8 L34 0 L40 7 L46 0 L52 8 L58 1 L63 8 Z"
        fill="url(#crest-gold)"
        stroke="#6b470c"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
    </svg>
  );
}
