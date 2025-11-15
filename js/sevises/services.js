async function getResource(URL) {
    try {
        const response = await fetch(URL)
        return await response.json()
    } catch (e) {
        console.log("Error: ", e)
    } finally{
        console.log('Final.!')
    }
}

export default getResource