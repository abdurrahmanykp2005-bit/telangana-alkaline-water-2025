const sharp = require('sharp');
const fs = require('fs');

const svgText = `
  <svg width="1024" height="1024">
    <!-- 20L Bottle -->
    <rect x="360" y="580" width="160" height="40" fill="#e6f2f5" rx="5"/>
    <text x="440" y="598" font-family="Arial" font-size="14" font-weight="bold" fill="#004080" text-anchor="middle">TELANGANA</text>
    <text x="440" y="612" font-family="Arial" font-size="10" font-weight="normal" fill="#00a3cc" text-anchor="middle">ALKALINE WATER</text>

    <!-- 10L Bottle -->
    <rect x="525" y="625" width="110" height="30" fill="#e6f2f5" rx="4"/>
    <text x="580" y="638" font-family="Arial" font-size="10" font-weight="bold" fill="#004080" text-anchor="middle">TELANGANA</text>
    <text x="580" y="650" font-family="Arial" font-size="7" font-weight="normal" fill="#00a3cc" text-anchor="middle">ALKALINE WATER</text>

    <!-- 5L Bottle -->
    <rect x="660" y="635" width="90" height="25" fill="#e6f2f5" rx="3"/>
    <text x="705" y="646" font-family="Arial" font-size="8" font-weight="bold" fill="#004080" text-anchor="middle">TELANGANA</text>
    <text x="705" y="656" font-family="Arial" font-size="6" font-weight="normal" fill="#00a3cc" text-anchor="middle">ALKALINE WATER</text>

    <!-- 1L Bottle -->
    <rect x="790" y="590" width="25" height="110" fill="#e6f2f5" rx="2"/>
    <text x="803" y="645" font-family="Arial" font-size="8" font-weight="bold" fill="#004080" text-anchor="middle" transform="rotate(-90 803 645)">TELANGANA</text>
    <text x="795" y="645" font-family="Arial" font-size="6" font-weight="normal" fill="#00a3cc" text-anchor="middle" transform="rotate(-90 795 645)">ALKALINE WATER</text>
  </svg>
`;

sharp('public/gallery-products.png')
  .composite([{ input: Buffer.from(svgText), top: 0, left: 0 }])
  .toFile('public/gallery-products-edited.png')
  .then(() => {
    fs.copyFileSync('public/gallery-products-edited.png', 'public/gallery-products.png');
    console.log('Image edited successfully');
  })
  .catch(err => console.error(err));
