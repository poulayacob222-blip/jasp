const fs = require('fs');

function checkFile(file) {
    const content = fs.readFileSync(file, 'utf-8');
    const cards = content.split('<div class="medicine-card">').slice(1);
    
    cards.forEach(card => {
        const srcMatch = card.match(/<img src="([^"]+)"/);
        const cartMatch = card.match(/addToCartDirect\('[^']+', '([^']+)'/);
        const wishlistMatch = card.match(/toggleWishlist\('[^']+', '([^']+)'/);
        
        if (srcMatch && cartMatch) {
            if (srcMatch[1] !== cartMatch[1]) {
                console.log(`Mismatch in ${file} (Cart):`);
                console.log(`  IMG SRC: ${srcMatch[1]}`);
                console.log(`  CART   : ${cartMatch[1]}`);
            }
        }
        if (srcMatch && wishlistMatch) {
            if (srcMatch[1] !== wishlistMatch[1]) {
                console.log(`Mismatch in ${file} (Wishlist):`);
                console.log(`  IMG SRC: ${srcMatch[1]}`);
                console.log(`  WISH   : ${wishlistMatch[1]}`);
            }
        }
    });
}

checkFile('medicine.html');
checkFile('skincera.html');
