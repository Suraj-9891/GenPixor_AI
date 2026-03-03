const extractJson=async (text) => {
    if(!text){
        return
    }
    const cleaned=text.
    replace(/```json/gi, "")
    .replace(/```/g, "")
    .trim();

    const fisrtBrace = cleaned.indexOf('{')
    const closeBrace = cleaned.lastIndexOf('}')
    if(fisrtBrace===-1 || closeBrace===-1) return 
    const jsonString=cleaned.slice(fisrtBrace, closeBrace+1)
    return JSON.parse(jsonString)


}
export default extractJson