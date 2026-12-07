import React from 'react'

const Product = () => {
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
                    <article className='border border-gray-300 rounded-xl w-[300px] p-6'>
                        <img className='w-full' src="https://wptheme.co.in/organic-html/images/product/01.png" alt="product_name" />
                        <h2 className='font-bold text-xl'>Tomato</h2>
                        <del>$99.00</del><span className='font-bold text-xl'>$90.00</span>
                    </article>
                    <article className='border border-gray-300 rounded-xl w-[300px] p-6'>
                        <img className='w-full' src="https://wptheme.co.in/organic-html/images/product/01.png" alt="product_name" />
                        <h2 className='font-bold text-xl'>Tomato</h2>
                        <del>$99.00</del><span className='font-bold text-xl'>$90.00</span>
                    </article>
                    <article className='border border-gray-300 rounded-xl w-[300px] p-6'>
                        <img className='w-full' src="https://wptheme.co.in/organic-html/images/product/01.png" alt="product_name" />
                        <h2 className='font-bold text-xl'>Tomato</h2>
                        <del>$99.00</del><span className='font-bold text-xl'>$90.00</span>
                    </article>
                    <article className='border border-gray-300 rounded-xl w-[300px] p-6'>
                        <img className='w-full' src="https://wptheme.co.in/organic-html/images/product/01.png" alt="product_name" />
                        <h2 className='font-bold text-xl'>Tomato</h2>
                        <del>$99.00</del><span className='font-bold text-xl'>$90.00</span>
                    </article>
                    <article className='border border-gray-300 rounded-xl w-[300px] p-6'>
                        <img className='w-full' src="https://wptheme.co.in/organic-html/images/product/01.png" alt="product_name" />
                        <h2 className='font-bold text-xl'>Tomato</h2>
                        <del>$99.00</del><span className='font-bold text-xl'>$90.00</span>
                    </article>
                    <article className='border border-gray-300 rounded-xl w-[300px] p-6'>
                        <img className='w-full' src="https://wptheme.co.in/organic-html/images/product/01.png" alt="product_name" />
                        <h2 className='font-bold text-xl'>Tomato</h2>
                        <del>$99.00</del><span className='font-bold text-xl'>$90.00</span>
                    </article>
                    <article className='border border-gray-300 rounded-xl w-[300px] p-6'>
                        <img className='w-full' src="https://wptheme.co.in/organic-html/images/product/01.png" alt="product_name" />
                        <h2 className='font-bold text-xl'>Tomato</h2>
                        <del>$99.00</del><span className='font-bold text-xl'>$90.00</span>
                    </article>
                    <article className='border border-gray-300 rounded-xl w-[300px] p-6'>
                        <img className='w-full' src="https://wptheme.co.in/organic-html/images/product/01.png" alt="product_name" />
                        <h2 className='font-bold text-xl'>Tomato</h2>
                        <del>$99.00</del><span className='font-bold text-xl'>$90.00</span>
                    </article>
                    <article className='border border-gray-300 rounded-xl w-[300px] p-6'>
                        <img className='w-full' src="https://wptheme.co.in/organic-html/images/product/01.png" alt="product_name" />
                        <h2 className='font-bold text-xl'>Tomato</h2>
                        <del>$99.00</del><span className='font-bold text-xl'>$90.00</span>
                    </article>
                    <article className='border border-gray-300 rounded-xl w-[300px] p-6'>
                        <img className='w-full' src="https://wptheme.co.in/organic-html/images/product/01.png" alt="product_name" />
                        <h2 className='font-bold text-xl'>Tomato</h2>
                        <del>$99.00</del><span className='font-bold text-xl'>$90.00</span>
                    </article>
                    <article className='border border-gray-300 rounded-xl w-[300px] p-6'>
                        <img className='w-full' src="https://wptheme.co.in/organic-html/images/product/01.png" alt="product_name" />
                        <h2 className='font-bold text-xl'>Tomato</h2>
                        <del>$99.00</del><span className='font-bold text-xl'>$90.00</span>
                    </article>
                    <article className='border border-gray-300 rounded-xl w-[300px] p-6'>
                        <img className='w-full' src="https://wptheme.co.in/organic-html/images/product/01.png" alt="product_name" />
                        <h2 className='font-bold text-xl'>Tomato</h2>
                        <del>$99.00</del><span className='font-bold text-xl'>$90.00</span>
                    </article>


                </section>
            </main>


        </>
    )
}

export default Product
