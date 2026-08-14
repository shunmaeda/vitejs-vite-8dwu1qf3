// var vail1 = 'var変数';
// console.log(vail1);

// var vail1 = 'var変数を上書き';
// console.log(vail1);

// var vail1 = 'var変数を再宣言';
// console.log(vail1);

// let val2 = 'let変数';
// console.log(val2);

// val2 = 'let変数を上書き';
// console.log(val2);

// const val3 = 'const定数';
// console.log(val3);

// val3 = 'const定数を上書き'; constは再宣言不可

// const val4 = {
//   name: 'じゃんけん',
//   age: 31,
// };
// console.log(val4);
// val4.name = 'じゃじゃん拳';
// val4.address = 'アイランド';
// console.log(val4);

// const val5 = ['dog', 'cat'];
// val5[0] = 'bird';
// val5.push = 'monkey';
// console.log(val5);

// const name = 'じゃんけん';
// const age = '31';
// console.log(`私の名前は${name}です。${age}です。`);

// const arr1 = [1, 2];
// console.log(arr1);
// console.log(...arr1);

// const sumFunc = (num1, num2) => console.log(num1 + num2);
// sumFunc(arr1[0], arr1[1]);

// const arr2 = [1, 2, 3, 4, 5];
// const [num1, num2, ...arr3] = arr2;
// console.log(num1);
// console.log(num2);
// console.log(arr3);

// const arr4 = [10, 20];
// const arr5 = [30, 40];
// const arr6 = [...arr4];
// console.log(arr6);
// const arr7 = [...arr4, ...arr5];
// console.log(arr7);

// const nameArr = ['田中', '山田', 'じゃんけん'];
// nameArr.map((name) => {
//   console.log(name);
// });
// nameArr.forEach((name) => {
//   console.log(name);
// });
// const nameArr2 = nameArr.map((name) => {
//   return name;
// });
// console.log(nameArr2);
// const nameArr2 = nameArr.forEach((name) => {
//   return name;
// });
// console.log(nameArr2);

// const numArr = [1, 2, 3, 4, 5];
// const newArr = numArr.filter((num) => {
//   return num % 2 === 1;
// });
// console.log(newArr);

// const nameArr = ['田中', '山田', 'じゃんけん'];
// // nameArr.map((name, indextest) => console.log(`${indextest + 1}番目は${name}です`));
// newArr = nameArr.map((name) => {
//   // if ((name == nameArr.at(-1))) {
//   if (name === 'じゃんけん') {
//     return name;
//   } else {
//     return `${name}さん`;
//   }
// });
// console.log(newArr);

// const val1 = 1 > 0 ? 'trueです' : 'falseです';
// console.log(val1);

const num = 1300;
// console.log(num.toLocaleString());

const formattedNum =
  typeof num === 'number' ? num.toLocaleString() : '数値を入力してください';
console.log(formattedNum);
