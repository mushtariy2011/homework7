 let day = prompt ('nechinchi oy?');
 switch (Number(day)) {
   case 1:
   console.log('qish');
    break;
   case 2 :
    console.log ('qish')
  break;


   case 3:
   console.log('Bahor');
    break;
   case 4 :
    console.log ('Bahor')
  break;

     case 5:
    console.log ('Bahor')
  break;


     case 6:
    console.log ('yoz')
  break;

     case 7:
    console.log ('yoz')
  break;

     case 8 :
    console.log ('yoz')
  break;


     case 9:
    console.log ('kuz')
  break;

     case 10 :
    console.log ('kuz')
  break;

     case 11 :
    console.log ('kuz')
  break;

     case 12 :
    console.log ('qish')
  break;

      default: 
    console.log('Siz manimcha marsda yashaysiz!')
}

// 11
let day = prompt('Haftaning kun raqami?');
switch (Number (day)) {
    case 1: 
        console.log('Dushanba');
        break;

    case 2: 
        console.log('Seshanba');
        break; 

    case 3: 
        console.log('Chorshanba');
        break;

    case 4: 
        console.log('Payshanba');
        break;

    case 5: 
        console.log('Juma');
        break;

    case 6: 
        console.log('Shanba');
        break;

    case 7:
        console.log(' Vanihoyat yakshanba');
        break;

    default: 
    console.log('Siz manimcha marsda yashaysiz!')
}


// 12
let miqdor = prompt ("Mahsulot sonini kiriting:");
let narx;
switch (true) {
    case (miqdor < 10):
        narx = 500;
        break;
        default:
        narx = 450;
}
let jami = miqdor * narx;
console.log("Mahsulot narxi: " + narx + " so'm");
console.log("Jami summa: " + jami + " so'm");


// 13
let fasl = prompt("Faslni kiriting (qish, bahor, yoz, kuz):");
switch (fasl) {
    case "qish":
        console.log("Qish: 'Sovuq, issiq kiyining.'");
        break;
        case "bahor":
        console.log("Bahor: 'Ob-havo o'zgaruvchan, ehtiyot bo'ling.'");
        break;
        case "yoz":
        console.log("Yoz: 'Issiq, suyuqlik ko'proq iching.'");
        break;
        case "kuz":
        console.log("Kuz: 'Sovuq kunlarga tayyor turing.'");
        break;
        default:
        console.log("Bunday fasl mavjud emas. Iltimos, ro'yxatdagilardan birini kiriting.");
}


// 14
let ball = prompt ("O'yin ballini kiriting:");
switch (true) {
        case (ball > 100):
        console.log("20 bonus ball qo'shilsin.");
        break;
        case (ball >= 50 && ball <= 100):
        console.log("10 bonus ball qo'shilsin.");
        break;
        default:
        console.log("Hech qanday bonus yo'q.");
}



// 15

let tezlik = prompt ("Avtomobil tezligini kiriting:");
switch (true) {
        case (tezlik < 60):
        console.log("Tezlik me’yorida");
        break;
        case (tezlik >= 60 && tezlik <= 80):
        console.log("Ogohlantirish");
        break;
        case (tezlik > 80):
        console.log("Jarima");
        break;
        default:
        console.log("Noto'g'ri qiymat kiritildi");
}






