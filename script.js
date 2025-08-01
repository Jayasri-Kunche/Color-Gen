const conEle = document.getElementById('con');
const spanEle = document.getElementById('text');
const btnEle = document.getElementById('btn')

//hex colors

//hexcode
//#RRGGBB
//Do you how many colors are there in color picker, gen we think 20 or 30 ... 100
//now you are going to calculate it.

//hex values = [0 , 1 , 2 , 3, 4 , 5 , 6, 7, 8, 9, 'a' , 'b' , 'c' , 'd' , 'e' , 'f']


const arr = [0 , 1 , 2 , 3, 4 , 5 , 6, 7, 8, 9, 'a' , 'b' , 'c' , 'd' , 'e' , 'f']
btnEle.addEventListener('click', () => {
    let hexcode = '#';
for(let i = 0; i < 6; i ++){
    const random_index  = Math.floor(Math.random() * 16) ;
    // console.log(random_index)
    hexcode = hexcode + arr[random_index];
    // console.log(hexcode)
    spanEle.innerHTML = hexcode;
    conEle.style.backgroundColor = hexcode;

}
})

