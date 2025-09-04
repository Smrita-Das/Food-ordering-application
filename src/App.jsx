import React from 'react'
import Card from './components/Card'


  const foodItems = [
    {
      title: "Burger",
      desc: "Juicy grilled burger with cheese and fresh veggies.",
      price: 199,
      type: "non-veg",
      rating: 4.5,
      image: "https://images.unsplash.com/photo-1572802419224-296b0aeee0d9?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8YnVyZ2VyfGVufDB8MHwwfHx8Mg%3D%3D"
    },
    {
      title: "Margherita Pizza",
      desc: "Classic cheese pizza with fresh mozzarella and basil.",
      price: 299,
      type: "veg",
      rating: 4.2,
      image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8cGl6emF8ZW58MHwwfDB8fHwy"
    },
    {
      title: "Chicken Biryani",
      desc: "Aromatic basmati rice cooked with tender chicken and spices.",
      price: 349,
      type: "non-veg",
      rating: 4.8,
      image: "https://images.unsplash.com/photo-1631515243349-e0cb75fb8d3a?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8YmlyeWFuaXxlbnwwfDB8MHx8fDI%3D"
    },
    {
      title: "Paneer Tikka",
      desc: "Char-grilled paneer cubes marinated with Indian spices.",
      price: 249,
      type: "veg",
      rating: 4.4,
      image: "https://images.unsplash.com/photo-1666001120694-3ebe8fd207be?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8cGFuZWVyJTIwdGlra2F8ZW58MHwwfDB8fHwy"
    },
    {
      title: "Fish Curry",
      desc: "Fresh fish cooked in tangy coconut curry sauce.",
      price: 399,
      type: "non-veg",
      rating: 4.6,
      image: "https://images.unsplash.com/photo-1626508035297-0cd27c397d67?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
    },
    {
      title: "Veg Momos",
      desc: "Steamed dumplings filled with spiced vegetables.",
      price: 149,
      type: "veg",
      rating: 4.3,
      image: "https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8bW9tb3xlbnwwfDB8MHx8fDI%3D"
    }
  ];





function App() {
  return (
    <div className='flex flex-wrap gap-4 mt-12 justify-center mb-16'>
        {
          foodItems.map(item=> <Card desc={item.desc} rating={item.rating} title={item.title} type={item.type} img={item.image} price={item.price} />)
        }
      
    </div>
  )
}

export default App
