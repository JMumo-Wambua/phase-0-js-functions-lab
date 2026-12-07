
console.log("Hello, World!");

function calculateTax(amount) {
    let tax = amount * 0.1
    console.log(tax);
    return tax;
}
calculateTax(100);



function convertToUpperCase(text) {
    let newstr = text.toUpperCase();
    console.log(newstr);
    return newstr;
}

convertToUpperCase("hello");

function findMaximum(NUM1, NUM2) {
    if (NUM1 > NUM2) {
        console.log(NUM1);
        return NUM1;
    }
    else {
        console.log(NUM2);
        return NUM2;
    }
}

findMaximum(10, 20);

function isPalindrome(word) {
    if (word === word.split('').reverse().join('')) {
        console.log(true);
        return true;
    }
    else {
        console.log(false);
        return false;
    }
}

isPalindrome("racecar");
isPalindrome("hello");

function calculateDiscountedPrice(originalprice, discount_percentage) {
    let NewPrice = originalprice - (originalprice * discount_percentage / 100);
    console.log(NewPrice);
    return NewPrice;
}   

calculateDiscountedPrice(100, 20);