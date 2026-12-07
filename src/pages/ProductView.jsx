import React from 'react'

const ProductView = () => {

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


    const singleData = product[1];
    console.log(singleData)


    return (
        <div>

            <h1 className='text-center text-3xl font-bold'>Product View</h1>
            <section className='flex justify-center mt-6'>
                <div>
                    <img src={singleData.image} alt={singleData.name} />
                </div>
                <div className='border border-gray-400 p-6 rounded'>
                    <h2 className='text-2xl font-bold'>{singleData.name}</h2>
                    <p>{singleData.description}</p>
                    <span className='font-bold'>{singleData.price}</span>
                </div>
            </section>


        </div>
    )
}

export default ProductView
