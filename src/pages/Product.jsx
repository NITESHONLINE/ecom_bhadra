import React from 'react'
import { Link } from 'react-router'

const Product = () => {

    const product = [
        {
            name: "Mouse M043",
            description: "Best gaming mouse",
            price: 1200,
            image: "https://img.drz.lazcdn.com/static/np/p/d9f8a0c192be0de005fcc956f5619149.jpg_200x200q80.avif"
        },
        {
            name: "Laptop",
            description: "Best gaming laptop",
            price: 154000,
            image: "https://img.drz.lazcdn.com/static/np/p/41d82a74729e3821fb2e381898af5f39.jpg_200x200q80.avif"
        },
        {
            name: "Keyboard",
            description: "Best gaming keyboard",
            price: 20000,
            image: "data:image/jpeg;base64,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0RYsfog2sXh6R+Ffih5XlNOUtLhm0IBFbAgEGiQSDYBXn3NdH8pzN+qdx7FVdinD0ubZ5Vse/ZMNhnPcN3OJoAC9+TRzQWUZN9G9P1culeAvh46YtlnaWx7hh0c/3+q3tuf8914A+HOXLPiWgu3bHuG9CfrO/IfmusQQhooBQQ4DAsiaGtaGgCgAKAWWiICIiAiIgIiICIiAiIgIiICIiAiIgLW8b4LDio/LmYHjkdnNPVruR/srZIg+e/HPw9lwhMjP5sN6PA26B4+ie+x7bLxGGxL4Hhw3abFiy37juF9byRggggEEUQdQQeRHNcs8c/DAOubBto7mH/4yf/A/dWyDjWJxzpXucDme4kuedrO57lTYTA2crWmRzr5W52lnQdrVmLwj4nEUWkEggittwQdWkfisvh3GHsa9jHeWXCncnVzAcNwf7pUYLc0Wrbc0a/ab3BVJsdmJykucdS43oTqSb3KpLiC7Rmg+t17N/dbfw54elxUmSJvP1OPys9+p7IMHhPC5JniONpke43X6k8gu5eA/ALMMBJJT5SNTyb2aOQ77n8ltvB3g6LCMpot5+Z5+Zx7/ALL1jRSgoxgAoK5EQEREBERAREQEREBERAREQEREBERAREQEREBUIVUQeR8ZeCIca0u0imrSQDR3QSD6Q77j8lwTxT4ckwknlzMyncc2uHVjvpD8xzX1QQsfF8PilGWWNkou6e0OF9acEHzn4M8GS4whwBZDzfW/Zn77LvPh3w7FhYwyNgaB/dk8z3W4iha0U1oaBsAKCkQAEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQf//Z"
        },
        {
            name: "Laptop",
            description: "Best gaming laptop",
            price: 154000,
            image: "https://img.drz.lazcdn.com/static/np/p/41d82a74729e3821fb2e381898af5f39.jpg_200x200q80.avif"
        },


    ]


    console.log(product[0])


    return (
        <>

            <main className='flex gap-4 justify-center flex-wrap'>
                <aside className='p-4 w-[300px] border border-gray-400 p-10 rounded-xl'>
                    <h1 className='text-2xl font-bold'>HIGHLIGHTS</h1>
                    <ul className='list-disc'>
                        <li>Deals of the days</li>
                        <li>Free Shipping</li>
                        <li>Best Sellers</li>
                        <li>Feature Products</li>
                    </ul>
                    <h1 className='text-2xl font-bold mt-4'>CATEGORY</h1>
                    <ul className='list-disc'>
                        <li>Vegetables</li>
                        <li>Fruites</li>
                        <li>Meats</li>
                        <li>Dried Foods</li>
                        <li>Organic Juices</li>
                    </ul>
                </aside>

                {/* <section className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4'> */}
                <section className='flex flex-wrap gap-4 w-[936px]'>
                    {product.map((data, i) => (
                        <article className='border border-gray-300 rounded-xl w-[300px] p-6'>
                            <Link to={`/product/${i}`}> <img className='w-full' src={data.image}  alt="product_name" /></Link>
                            <h2 className='font-bold text-xl'>{data.name}</h2>
                            <p>{data.description}</p>
                            <h2 className='font-bold text-xl'>${data.price}</h2>
                        </article>
                    ))}
                </section>
            </main>


        </>
    )
}

export default Product
