const sum = require('../sum')

// Checking on Function or Modules

test("add" , () => {
    expect(sum(1,2)).toBe(3)
})


// Checking on Strings

test("There is no I in team" ,() => {
    expect("team").not.toMatch(/I/)
})


test("There is stop in crihstoph" , () => {
    expect('crihstoph').toMatch(/stop/)
})


const shopping_items = ['Bags', 'Clothes' , 'Shoes', 'Watches']


test("The shopping list has Bags ", () => {
    expect(shopping_items).toContain('Bags')
    expect(new Set(shopping_items)).toContain('Bags')
})
