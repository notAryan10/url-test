function isValid(url) {
    try{
        new URL(url)
    } catch (err) {
        console.error(err)
    }
}

export default isValid;