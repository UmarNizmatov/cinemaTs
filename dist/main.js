// interface student {
//   name: string;
//   age: number;
//   isStudent: boolean;
// }
// let stu1: student = {
//   name: "Abduvoris",
//   age: 14,
//   isStudent: true,
// };
// console.log(stu1);
// type students = {
//   name: string;
//   age: number;
//   isStudent: boolean;
// };
// let stu2: students = {
//   name: "Umar",
//   age: 15,
//   isStudent: false,
// };
// console.log(stu2);
// class Students implements student {
//   constructor(
//     public name: string,
//     public age: number,
//     public isStudent: boolean,
//   ) {}
// }
// interface avtoType {
//   model: string;
//   year: number;
// }
// class avtomobil implements avtoType {
//   private owner: string;
//   protected probeg: number;
//   constructor(
//     public model: string,
//     public year: number,
//     owner: string,
//     probeg: number,
//   ) {
//     this.owner = owner;
//     this.probeg = probeg;
//   }
// }
// class velik extends avtomobil {
//   constructor(model: string, year: number, probeg: number, owner: string) {
//     super(model, year, owner, probeg);
//   }
// }
// const vel1 = new velik("adf", 99, 99999, "Shay");
// console.log(vel1);
// function getValue<T, K extends keyof T>(obj: T, key: K): T[K] {
//   return obj[key];
// }
// console.log(getValue(vel1, "year"));
// function responseFunc<T>(status: "succes" | "fail", data: T, message: string) {
//   return {
//     status,
//     data,
//     message,
//   };
// }
// type data = {
//   name: string;
//   age: number;
// };
// console.log(responseFunc<string[]>("succes", ["s"], "dsds"));
// console.log(
//   responseFunc<data>("succes", { name: "mironshoh", age: 28 }, "dsds"),
// );
// console.log(responseFunc<number>("succes", 23, "dsds"));
// console.log(responseFunc<string>("succes", "Hello Wolrd", "dsds"));
// // const map = new Map();
// // map.set("a", 1);
// // console.log(responseFunc<Map<string, number>>("succes", map, "dsds"));
// type userObj = {
//   name: string;
// };
// interface objName {
//   name: string;
// }
// function filterByName<T extends objName>(users: T[], name: string): T[] {
//   return users.filter((u) => u.name === name);
// }
// console.log(filterByName([{ name: "Kamoliddin" }], "Kamoliddin"));
// interface TeacheType extends objName {
//   age: number;
//   salary: number;
//   isEdult: true;
// }
// let techaer: TeacheType = {
//   name: "lolo",
//   age: 34,
//   salary: 345,
//   isEdult: true,
// };
// function getFirst<T>(arr: T[]): T | undefined {
//   return arr[0];
// }
// console.log(getFirst(["j"]));
// class Storage<T> {
//   private data: T[];
//   constructor(datas: T[]) {
//     this.data = datas;
//   }
//   add(item: T): void {
//     this.data.push(item);
//   }
//   getAll(): T[] {
//     return this.data;
//   }
// }
// const storage1 = new Storage<string>(["olma"]);
// storage1.add("banan");
// console.log(storage1.getAll());
// function merge<T, K>(a: T, b: K): T & K {
//   return { ...a, ...b };
// }
// console.log(merge("23232", [34, 454, 45]));
// function getKeys<T extends Object>(obj: T): string[] {
//   return Object.keys(obj);
// }
// console.log(getKeys({ name: "Abduvoris", age: 34 }));
// function map<T>(items: T[], fn: (val: T) => T): T[] {
//   return items.map(fn);
// }
// let data = map([2, 3, 354, 45], (val) => val * 2);
// console.log(data);
