const products  = [
    {id : 1, name : "iPhone"},
    {id : 2, name : "Laptop"}
]

export async function GET(){
    return Response.json(products)
}