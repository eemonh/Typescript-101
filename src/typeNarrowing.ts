// 1.Tips: In this example, we have a function getTea that takes a parameter kind which can be either a string or a number. Inside the function, we use the typeof operator to check the type of kind and return different strings based on whether it is a string or a number. This is an example of type narrowing, where we narrow down the possible types of a variable based on certain conditions. By using type narrowing, we can write more specific and accurate code that takes advantage of TypeScript's type system.  

function getTea(kind: string | number) {
    if(typeof kind === 'string'){
        return `A cup of ${kind} tea`;
    }
    return `Tea order: ${kind}`;
}

console.log(getTea('green'));
console.log(getTea(42));
//2.type Narrowing can also be used with optional parameters, where we can check if a parameter is defined before using it. In this example, we have a function serveTea that takes an optional parameter msg. We check if msg is defined before using it to return a string. If msg is not defined, we return a default string. This is another example of type narrowing, where we narrow down the possible types of msg based on whether it is defined or not.
function serveTea(msg?: string){
    if(msg){
        return `Serving ${msg}`;
    }
    return `Serving default tea`;
}
console.log(serveTea('green'));
console.log(serveTea());
//3.exhaustive type checking is a technique where we check all possible cases of a union type to ensure that we have handled all scenarios. In this example, we have a function orderAnotherTea that takes a parameter size which can be either a string or a number. We use if statements to check for specific string values and return different strings based on the value of size. If size is not one of the specified string values, we return a default string that includes the size as a number. This is an example of exhaustive type checking, where we check all possible cases of the union type to ensure that we have handled all scenarios.
function orderAnotherTea(size: "small" | "Medium" | "large" | number){
    if(size === "small"){
        return `Ordering a small tea`;
    }
    if(size === "Medium" || size === "large"){
        return `Order extra tea`;
    }
    return `Ordering a tea of size #${size}`;
}
//4. sometimes we may have same methods in different classes, and we can use type narrowing to determine which class a variable belongs to. In this example, we have two classes aCupOfTea and aCupOfCoffee, both of which have a serve method. We can use type narrowing to determine which class a variable belongs to and call the appropriate serve method. This is an example of how type narrowing can help us write more specific and accurate code when working with multiple classes that have similar methods.
class aCupOfTea {
    serve (){
        return `Serving a cup of tea`;
    }
}
console.log(orderAnotherTea("small"));
console.log(orderAnotherTea("Medium"));
console.log(orderAnotherTea("large"));
console.log(orderAnotherTea(42));

class aCupOfCoffee {
    serve (){
        return `Serving a cup of coffee`;
    }
}
// checking which method to call based on the type of beverage using instanceof operator
function serve(beverage: aCupOfTea | aCupOfCoffee){
    if(beverage instanceof aCupOfTea){
        return beverage.serve();
    }
    return beverage.serve();
}

//5.creating custom type guards is another way to perform type narrowing. A custom type guard is a function that checks if a variable is of a specific type and returns a boolean value. In this example, we have a function isTea that takes a parameter beverage and checks if it is an instance of the aCupOfTea class. If it is, the function returns true, indicating that the beverage is a cup of tea. We can then use this custom type guard in our serve function to determine which serve method to call based on the type of beverage.
// This is an example of how custom type guards can help us write more specific and accurate code when working with multiple classes that have similar methods.
//We also use this for API response handling, where we can create custom type guards to check if the response is of a specific type before processing it further.
type glassOrder = {
    type: string;
    sugar: number;
}
// custom type guard to check if an object is of type glassOrder
function isGlassOrder(obj: any): obj is glassOrder {
    return(
        typeof obj === 'object' &&
        obj !== null &&
        typeof obj.type === 'string' &&
        typeof obj.sugar === 'number'
    );
}
//how to use the custom type guard in a function that serves an order
function serveOrder(item: glassOrder | string){
    if(isGlassOrder(item)){
        return `Serving a ${item.type} with ${item.sugar} spoons of sugar`;
    }
    return `Serving custom order: ${item}`;
}
console.log(serveOrder({type: 'tea', sugar: 2}));
console.log(serveOrder('a special order'));

//6. type narrowing can also be used with discriminated unions, which are union types that have a common property that can be used to determine the specific type of the variable. In this example, we have three types of tea: blackTea, greenTea, and chocolateTea. Each type has a common property type that can be used to determine the specific type of tea. We can use a switch statement to check the value of the type property and return different strings based on the specific type of tea. This is an example of how discriminated unions can help us write more specific and accurate code when working with multiple types that share a common property.
type blackTea = {
    type: 'black';
    strength: 'light' | 'medium' | 'strong' | 'bold';
};
type greenTea = {
    type: 'green';
    flavor: string;
};
type chocolateTea = {
    type: 'chocolate';
    sweetness: number;
};
type tea = blackTea | greenTea | chocolateTea;
function describeTea(order: tea){
    switch (order.type){
        case "black":
            return `A ${order.strength} black tea`;
        case "green":
            return `A green tea with ${order.flavor} flavor`;
        case "chocolate":
            return `A chocolate tea with sweetness level ${order.sweetness}`;
    }
}
console.log(describeTea({type: 'black', strength: 'medium'}));
console.log(describeTea({type: 'green', flavor: 'mint'}));
console.log(describeTea({type: 'chocolate', sweetness: 5}));

//7.unknown is more preferred over any because it forces us to perform type checks before using the variable, which can help prevent runtime errors. In this example, we have a function isStringArray that takes a parameter arr of type unknown. We check if arr is an array and if every item in the array is a string. If both conditions are true, we return true, indicating that arr is an array of strings. We can then use this custom type guard in another function processStringArray to process the array of strings if it is valid, or throw an error if it is not. This is an example of how using unknown can help us write safer and more robust code by forcing us to perform type checks before using variables.
function isStringArray (arr: unknown): arr is string[] {
    return Array.isArray(arr) && arr.every(item => typeof item === 'string');
}
console.log(isStringArray(['a', 'b', 'c'])); // true
console.log(isStringArray(['a', 1, 'c'])); // false
console.log(isStringArray('not an array')); // false
function processStringArray(arr: unknown){
    if(isStringArray(arr)){
        return arr.map(str => str.toUpperCase());
    }
    throw new Error('Input is not an array of strings');
}
console.log(processStringArray(['a', 'b', 'c'])); // ['A', 'B', 'C']
// console.log(processStringArray(['a', 1, 'c'])); // Error: Input is not an array of strings
// console.log(processStringArray('not an array')); // Error: Input is not an array of strings