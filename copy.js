const fs = require('fs');

try {
  fs.copyFileSync(
    'C:\\Users\\Tonde\\.gemini\\antigravity\\brain\\3cc2cc04-b982-4b75-b9c4-9f2be041aad3\\ceo_portrait_1774292075059.png',
    'C:\\Users\\Tonde\\Downloads\\websites\\portfolios\\deen\\public\\ceo_portrait.png'
  );
  console.log('CEO Portrait copied successfully.');

  fs.copyFileSync(
    'C:\\Users\\Tonde\\.gemini\\antigravity\\brain\\3cc2cc04-b982-4b75-b9c4-9f2be041aad3\\education_tech_1774292094432.png',
    'C:\\Users\\Tonde\\Downloads\\websites\\portfolios\\deen\\public\\education_tech.png'
  );
  console.log('Education Tech copied successfully.');
} catch (err) {
  console.error('Error copying files:', err);
}
