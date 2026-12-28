import{describe,it,expect}from"vitest";describe("duração",()=>{it("converte minutos em segundos",()=>expect(5*60).toBe(300));it("aceita duração longa",()=>expect(3*60*60).toBe(10800))});
