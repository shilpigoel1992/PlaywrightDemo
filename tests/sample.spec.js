const{test,expect} =require('@playwright/test')


test('My first script',async function({page}){
        expect(12).toBe(12)
})

test('My second script',async function({page}){
expect(101).toBe(12)
})

test('My third script',async function({page}){
expect(2.0).toBe(2.0)
})


test('My fifth script',async function({page}){
    expect("Shilpi Goel".includes("Goel")).toBeFalsy()
})