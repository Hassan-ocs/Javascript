//Function(array,key)

//Output

//Group by City

// {
//     "Karachi" : [{id:3,name:"Hafsa", city:"Karachi"},{id:5,name:"Saqib", city:"Karachi"}],
//     "Lahore" : [
// {id:1,name:"Bilal", city:"Lahore"},
// {id:1,name:"Bilal",city:"Lahore"},{id:4,name:"Rehan", city:"Lahore"}]
//     "Islamabad" : [{id:6,name:"Farhan", city:"Islamabad"}]
// }

const array= [
{id:1,name:"Bilal", city:"Lahore"},
{id:1,name:"Bilal", city:"Lahore"},
{id:3,name:"Hafsa", city:"Karachi"},
{id:4,name:"Rehan", city:"Lahore"},
{id:5,name:"Saqib", city:"Karachi"},
{id:6,name:"Farhan", city:"Islamabad"}
]


function groupBy(array,key){

    return array.reduce((acc,item)=>{

        const k = item[key] ;
        if(!acc[k]){
            acc[k] = []  ;
        }
        acc[k].push(item)
        return acc;

    },{});
}

const groupedbycity = groupBy(array, 'city');
console.log(groupedbycity);



