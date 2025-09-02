/*
Delay Problem:
 Print the resolved value of each promise sequentially, with a delay after each one.
 Finally, return the resolved value of last promise
const promise1 = () => new Promise(resolve => setTimeout(() => resolve(1), 1000));
const promise2 = () => new Promise(resolve => setTimeout(() => resolve(2), 500));
const promise3 = () => new Promise(resolve => setTimeout(() => resolve(3), 800));
const promise4 = () => new Promise(resolve => setTimeout(() => resolve(4), 300));
const promiseFunctions = [promise1, promise2, promise3, promise4];
const delay = 1000;
Solution:
delayedPromiseChain(promiseFunctions, delay)    // TODO


function delayedPromiseChain(promiseFunctions, delay) 

*/

const promise1 = () => new Promise(resolve => setTimeout(() => resolve(1), 1000));
const promise2 = () => new Promise(resolve => setTimeout(() => resolve(2), 500));
const promise3 = () => new Promise(resolve => setTimeout(() => resolve(3), 800));
const promise4 = () => new Promise(resolve => setTimeout(() => resolve(4), 300));
const promiseFunctions = [promise1, promise2, promise3, promise4];
const delay = 1000;

async function delayedPromiseChain(promiseFunctions, delay) {
    let lastresolved;

    for (let i = 0; i < promiseFunctions.length; i++) {
        let res = await promiseFunctions[i]();
        console.log(res);
        lastresolved = res;

        if (i < promiseFunctions.length - 1) {
            let promise = () => new Promise(resolve => setTimeout(() => resolve(1), delay));
            await promise();
        }
    }

    return lastresolved;
}

// let last = delayedPromiseChain(promiseFunctions, delay);
// console.log("The last value is ", last)




(async () => {
    const last = await delayedPromiseChain(promiseFunctions, delay);
    console.log("The last value is", last); 
})();


//


