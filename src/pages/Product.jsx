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
            name: "Laptop",
            description: "Best gaming laptop",
            price: 154000,
            image: "https://img.drz.lazcdn.com/static/np/p/41d82a74729e3821fb2e381898af5f39.jpg_200x200q80.avif"
        },
        {
            name: "Laptop",
            description: "Best gaming laptop",
            price: 154000,
            image: "https://img.drz.lazcdn.com/static/np/p/41d82a74729e3821fb2e381898af5f39.jpg_200x200q80.avif"
        },


    ]


    console.log(product[1])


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
                    {product.map((data) => (
                        <article className='border border-gray-300 rounded-xl w-[300px] p-6'>
                            <Link to={`/product-view/`}> <img className='w-full' src={data.image}  alt="product_name" /></Link>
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
