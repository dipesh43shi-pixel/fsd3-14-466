///FUNCTION MUST RETUN SINGLE ELEMENT 
//<></> : fragments can be used to group multiple elements 
// component - any js function returns html directly 
// component can be called as html tag 
// the tag must be closed 
// component first character must be capital 
function Hello(args){
  return(
    <>
    <h1>{args.name}</h1>
    <img src={args.imageurl} 
    alt={args.name}
     style={{height:"100px", width:"75px"}}/>
    <h2>Rs.{args.price} </h2>
    <h3>Author {args.author} </h3>
    <h4> Rating : {args.rating}</h4>
    </>
  )
}



export default function App() {
  const books=[
  {
    "name": "Atomic Habits",
    "author": "James Clear",
    "price": 16.99,
    "rating": 4.8,
    "imageurl": "https://images-na.ssl-images-amazon.com/images/I/81wgcld4wxL.jpg"
  },
  {
    "name": "The Midnight Library",
    "author": "Matt Haig",
    "price": 14.50,
    "rating": 4.3,
    "imageurl": "https://images-na.ssl-images-amazon.com/images/I/81tCtHFtOgL.jpg"
  },
  {
    "name": "Project Hail Mary",
    "author": "Andy Weir",
    "price": 18.00,
    "rating": 4.9,
    "imageurl": "https://images-na.ssl-images-amazon.com/images/I/91vS2L5YfEL.jpg"
  },
  {
    "name": "Dune",
    "author": "Frank Herbert",
    "price": 15.99,
    "rating": 4.7,
    "imageurl": "https://images-na.ssl-images-amazon.com/images/I/81ym3QUd3KL.jpg"
  },
  {
    "name": "The Psychology of Money",
    "author": "Morgan Housel",
    "price": 17.49,
    "rating": 4.7,
    "imageurl": "https://images-na.ssl-images-amazon.com/images/I/71g2ednj0JL.jpg"
  },
  {
    "name": "1984",
    "author": "George Orwell",
    "price": 11.99,
    "rating": 4.6,
    "imageurl": "https://images-na.ssl-images-amazon.com/images/I/71kxa1-0mfL.jpg"
  },
  {
    "name": "The Alchemist",
    "author": "Paulo Coelho",
    "price": 13.99,
    "rating": 4.7,
    "imageurl": "https://images-na.ssl-images-amazon.com/images/I/71aFt4+OTOL.jpg"
  },
  {
    "name": "Sapiens: A Brief History of Humankind",
    "author": "Yuval Noah Harari",
    "price": 19.99,
    "rating": 4.6,
    "imageurl": "https://images-na.ssl-images-amazon.com/images/I/713jIoMO3UL.jpg"
  },
  {
    "name": "The Silent Patient",
    "author": "Alex Michaelides",
    "price": 14.99,
    "rating": 4.5,
    "imageurl": "https://images-na.ssl-images-amazon.com/images/I/91lslnZ-btL.jpg"
  },
  {
    "name": "Thinking, Fast and Slow",
    "author": "Daniel Kahneman",
    "price": 18.50,
    "rating": 4.6,
    "imageurl": "https://images-na.ssl-images-amazon.com/images/I/71f6DceqZAL.jpg"
  }
]
  return (
    <>
   <h1> Hello React</h1>
   <Hello name ="Let us c" price="355"author ="Yashwant kumar "/>
   <Hello name = "React fundamental " price ="765" author="not yet decidedd "/> 
    <Hello {...books[0]}/>
    {
      books.map((item)=><Hello {...item}/>)
    }
  
   </>
  );
}