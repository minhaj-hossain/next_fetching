import React from 'react';
import PostCard from '../PostCard';
// import getPost from '@/app/api/fetching_data/getPost';


// const fetchData = async () => {
//     const res = await fetch('https://jsonplaceholder.typicode.com/albums')
//     return res.json();
// }

const fetchData = async () => {
    const res = await fetch('http://localhost:5000/Products', {
        next: { revalidate: 10 }
    })

    if (!res.ok) {
        throw new Error('Something Went Wrong')
    }
    return res.json();
}

const Banner = async () => {

    // const data = await getPost();
    // console.log(data)


    const data = await fetchData()

    console.log(data)

    return (
        <div className='container mx-auto'>

            <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4 gap-4'>
                {
                    data.map(item => <PostCard key={item.id} item={item} />)
                }

            </div>
        </div>
    );
};

export default Banner;