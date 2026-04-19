import ProductDetails from '@/components/main/banner/ProductDetails';
import React from 'react';


export async function generateStaticParams() {
    const res = await fetch('http://localhost:5000/Products');
    const datas = await res.json();

    return datas.slice(0, 4).map(data => ({ id: data.id }))
}


const page = async ({ params }) => {

    const { id } = await params;

    const res = await fetch(`http://localhost:5000/Products/${id}`)
    const data = await res.json();

    return (
        <div className='container mx-auto'>

            <ProductDetails product={data} />

        </div>
    );
};

export default page;