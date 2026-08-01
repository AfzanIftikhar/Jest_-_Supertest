const request = require("supertest")
const app = require("../app")


describe("GET /users", () => {
    test("This Api should retun all users", async () => {
        let result = await request(app).get('/users')
        
        console.log(result.body)
        
        expect(result.statusCode).toBe(200)
        expect(result.body.length).toBeGreaterThanOrEqual(0)
    }) 
}) 


describe("POST /create-user",()=>{
    test("This Api should create a new user" , async()=>{
        let result = await request(app).post('/create-user').send({
            name:"Afzan",
            password:'1234'
        })
        expect(result.body).toEqual({
            name:"Afzan",
            password:'1234'
        })
        expect(result.statusCode).toBe(200)
    })
})