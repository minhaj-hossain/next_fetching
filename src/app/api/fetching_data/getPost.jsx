
const getPost = async () => {
    try {
        const res = await fetch('https://jsonplaceholder.typicode.com/albums')
        return res.json();
    } catch (err) {
        throw new err('something went wrong')
    }
};

export default getPost;