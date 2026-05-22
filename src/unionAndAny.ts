//union type
let subs: number | string = '1M';
console.log(subs);
subs = 1000000;
console.log(subs);

let apiRequestStatus: 'pending' | 'success' | 'error' = 'pending';
console.log(apiRequestStatus);
apiRequestStatus = 'success';
console.log(apiRequestStatus);

let airlineSeat: 'window' | 'aisle' | 'middle' = 'window';
console.log(airlineSeat);
airlineSeat = 'aisle';
console.log(airlineSeat);
// Tips: union types allow us to specify that a variable can hold values of multiple types, which can be useful when we are not sure about the exact type of a value or when we want to allow for flexibility in our code. In this example, we have used union types to allow the subs variable to hold either a number or a string, and to restrict the apiRequestStatus and airlineSeat variables to specific string values.
// avoid any type for better type safety
const orders = ['10', '20', '28', '42'];
let currentOrder: string | undefined; //tips: if we are not sure about the type of currentOrder, we can use undefined as a possible type to indicate that it may not have a value assigned yet.

for(let order of orders){
    if(order === '28'){
        currentOrder = order
        break;
    }
}
console.log(currentOrder);