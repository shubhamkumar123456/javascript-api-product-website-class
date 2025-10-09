let arr = [
    {name:"one",price:100 },
    {name:"two",price:100 },
    {name:"three",price:100 },
    {name:"four",price:120 },
    {name:"five",price:130 },
    {name:"six",price:180 },
    {name:"seven",price:200 },
    {name:"eight",price:100 },
    {name:"nine",price:100 },
]

let text = 'e'  //[]
let price = 120;

for(let i=0; i<arr.length; i++){
    // console.log(arr[i].name)
    if(arr[i].name.includes(text) || arr[i].price == price){
        console.log(arr[i]);
    }
}






